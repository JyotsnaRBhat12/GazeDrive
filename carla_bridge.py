"""
GazeDrive <-> CARLA (Unreal Engine) Live Video & Control Bridge
----------------------------------------------------------------
Connects a running CARLA Simulator (0.9.13–0.9.15+) to the GazeDrive AI
browser dashboard through server.py's WebSocket relay (/ws/carla/bridge).

Features:
  - Real photorealistic RGB dashcam / chase camera JPEG streaming
  - Full live steering, throttle, brake, handbrake, reverse & autopilot control
  - Automatic emergency brake when GazeDrive detects driver eyes closed
  - Live collision & lane-invasion sensors forwarded straight to GazeDrive UI
  - Live weather preset switching (ClearNoon, CloudySunset, WetCloudySunset, HardRainNoon)
  - Supports running CARLA on a separate GPU PC over LAN via --carla-host / --bridge-url

Usage:
  1. Start CARLA:      CarlaUE4.exe -quality-level=Low   (or Epic on RTX GPU)
  2. Start GazeDrive:  python server.py   (and npm run dev)
  3. Start Bridge:     python carla_bridge.py
"""

import argparse
import asyncio
import json
import math
import queue
import sys
import time
from io import BytesIO

# Optional imports checked cleanly with helpful errors
try:
    import websockets
except ImportError:
    print("[CARLA Bridge] Missing dependency: websockets")
    print("  Install with: pip install websockets")
    sys.exit(1)

try:
    import numpy as np
except ImportError:
    print("[CARLA Bridge] Missing dependency: numpy")
    print("  Install with: pip install numpy")
    sys.exit(1)

JPEG_ENCODER = None
try:
    import cv2
    JPEG_ENCODER = "cv2"
except ImportError:
    try:
        from PIL import Image
        JPEG_ENCODER = "pil"
    except ImportError:
        print("[CARLA Bridge] Missing JPEG encoder (install opencv-python OR pillow):")
        print("  pip install opencv-python")
        sys.exit(1)

try:
    import carla
except ImportError:
    print("[CARLA Bridge] The 'carla' Python package is not installed yet.")
    print("  See CARLA_SETUP.md for Windows installation steps, e.g.:")
    print("    pip install <CARLA_DIR>\\PythonAPI\\carla\\dist\\carla-0.9.15-cp311-cp311-win_amd64.whl")
    sys.exit(1)


WEATHER_PRESETS = {
    "ClearNoon": lambda: carla.WeatherParameters.ClearNoon,
    "CloudySunset": lambda: carla.WeatherParameters.CloudySunset,
    "WetCloudySunset": lambda: carla.WeatherParameters.WetCloudySunset,
    "HardRainNoon": lambda: carla.WeatherParameters.HardRainNoon,
    "ClearSunset": lambda: carla.WeatherParameters.ClearSunset,
    "MidRainyNoon": lambda: carla.WeatherParameters.MidRainyNoon,
}


def encode_bgra_to_jpeg(raw_bytes, width: int, height: int, quality: int) -> bytes:
    """Encodes raw CARLA BGRA camera bytes into a compact JPEG frame."""
    arr = np.frombuffer(raw_bytes, dtype=np.uint8).reshape((height, width, 4))
    if JPEG_ENCODER == "cv2":
        bgr = arr[:, :, :3]
        ok, buf = cv2.imencode(".jpg", bgr, [int(cv2.IMWRITE_JPEG_QUALITY), int(quality)])
        return buf.tobytes() if ok else b""
    else:
        rgb = arr[:, :, [2, 1, 0]]
        img = Image.fromarray(rgb, mode="RGB")
        out = BytesIO()
        img.save(out, format="JPEG", quality=int(quality))
        return out.getvalue()


class CarlaSession:
    def __init__(self, args):
        self.args = args
        self.client = None
        self.world = None
        self.vehicle = None
        self.camera = None
        self.collision_sensor = None
        self.lane_sensor = None
        self.spawn_points = []
        self.spawn_idx = 0
        self.camera_mode = "dashcam"  # "dashcam" | "chase"
        self.autopilot = False
        self.weather_name = args.weather
        self.control_state = {
            "throttle": 0.0,
            "steer": 0.0,
            "brake": 0.0,
            "handbrake": False,
            "reverse": False,
            "eyePaused": False,
        }
        self.frame_queue: "queue.Queue[bytes]" = queue.Queue(maxsize=2)
        self.event_queue: "queue.Queue[dict]" = queue.Queue(maxsize=32)
        self.collision_count = 0
        self.lane_invasion_count = 0
        self.last_frame_count = 0
        self.fps_window_start = time.time()
        self.current_fps = 0

    def connect(self):
        print(f"[CARLA Bridge] Connecting to CARLA at {self.args.carla_host}:{self.args.carla_port} ...")
        self.client = carla.Client(self.args.carla_host, self.args.carla_port)
        self.client.set_timeout(12.0)
        self.world = self.client.get_world()
        self.spawn_points = self.world.get_map().get_spawn_points()
        if not self.spawn_points:
            raise RuntimeError("CARLA map has no spawn points.")

        self.set_weather(self.weather_name)
        self._spawn_ego_vehicle()
        self._attach_camera()
        self._attach_safety_sensors()
        print(f"[CARLA Bridge] Ready! Map={self.world.get_map().name}, Vehicle={self.vehicle.type_id}")

    def _spawn_ego_vehicle(self):
        bp_lib = self.world.get_blueprint_library()
        matches = bp_lib.filter(self.args.vehicle)
        vehicle_bp = matches[0] if matches else bp_lib.filter("vehicle.tesla.model3")[0]
        vehicle_bp.set_attribute("role_name", "gazedrive_ego")

        spawn_tf = self.spawn_points[self.spawn_idx % len(self.spawn_points)]
        self.vehicle = self.world.try_spawn_actor(vehicle_bp, spawn_tf)
        if self.vehicle is None:
            for sp in self.spawn_points:
                self.vehicle = self.world.try_spawn_actor(vehicle_bp, sp)
                if self.vehicle is not None:
                    break
        if self.vehicle is None:
            raise RuntimeError("Failed to spawn ego vehicle in CARLA.")

    def _camera_transform(self):
        if self.camera_mode == "chase":
            return carla.Transform(carla.Location(x=-6.2, z=2.7), carla.Rotation(pitch=-12.0))
        # Front windshield dashcam mount
        return carla.Transform(carla.Location(x=0.85, z=1.35), carla.Rotation(pitch=-2.0))

    def _attach_camera(self):
        if self.camera is not None:
            try:
                self.camera.stop()
                self.camera.destroy()
            except Exception:
                pass
            self.camera = None

        bp_lib = self.world.get_blueprint_library()
        cam_bp = bp_lib.find("sensor.camera.rgb")
        cam_bp.set_attribute("image_size_x", str(self.args.width))
        cam_bp.set_attribute("image_size_y", str(self.args.height))
        cam_bp.set_attribute("fov", "92" if self.camera_mode == "dashcam" else "78")
        cam_bp.set_attribute("sensor_tick", str(1.0 / max(5, self.args.fps)))

        self.camera = self.world.spawn_actor(cam_bp, self._camera_transform(), attach_to=self.vehicle)
        self.camera.listen(self._on_camera_frame)

    def _attach_safety_sensors(self):
        bp_lib = self.world.get_blueprint_library()

        # Collision sensor
        col_bp = bp_lib.find("sensor.other.collision")
        self.collision_sensor = self.world.spawn_actor(col_bp, carla.Transform(), attach_to=self.vehicle)
        self.collision_sensor.listen(self._on_collision)

        # Lane invasion sensor
        lane_bp = bp_lib.find("sensor.other.lane_invasion")
        self.lane_sensor = self.world.spawn_actor(lane_bp, carla.Transform(), attach_to=self.vehicle)
        self.lane_sensor.listen(self._on_lane_invasion)

    def _on_camera_frame(self, image):
        jpeg = encode_bgra_to_jpeg(image.raw_data, image.width, image.height, self.args.jpeg_quality)
        if not jpeg:
            return
        self.last_frame_count += 1
        now = time.time()
        elapsed = now - self.fps_window_start
        if elapsed >= 1.0:
            self.current_fps = round(self.last_frame_count / elapsed, 1)
            self.last_frame_count = 0
            self.fps_window_start = now

        if self.frame_queue.full():
            try:
                self.frame_queue.get_nowait()
            except queue.Empty:
                pass
        try:
            self.frame_queue.put_nowait(jpeg)
        except queue.Full:
            pass

    def _on_collision(self, event):
        self.collision_count += 1
        imp = event.normal_impulse
        intensity = round(math.sqrt(imp.x * imp.x + imp.y * imp.y + imp.z * imp.z), 1)
        other_name = event.other_actor.type_id if event.other_actor else "object"
        try:
            self.event_queue.put_nowait({
                "type": "event",
                "eventType": "COLLISION",
                "title": f"Collision ({other_name})",
                "penaltyPoints": 25,
                "intensity": intensity,
            })
        except queue.Full:
            pass

    def _on_lane_invasion(self, event):
        self.lane_invasion_count += 1
        marks = [str(x.type) for x in event.crossed_lane_markings]
        try:
            self.event_queue.put_nowait({
                "type": "event",
                "eventType": "LANE_INVASION",
                "title": f"Lane Crossing ({', '.join(marks[:2]) or 'marking'})",
                "penaltyPoints": 5,
            })
        except queue.Full:
            pass

    def set_weather(self, name: str):
        factory = WEATHER_PRESETS.get(name)
        if factory and self.world is not None:
            self.world.set_weather(factory())
            self.weather_name = name

    def set_camera_mode(self, mode: str):
        if mode in ("dashcam", "chase") and mode != self.camera_mode:
            self.camera_mode = mode
            self._attach_camera()

    def set_autopilot(self, enabled: bool):
        self.autopilot = bool(enabled)
        if self.vehicle is not None:
            self.vehicle.set_autopilot(self.autopilot)

    def reset_vehicle(self):
        if self.vehicle is None:
            return
        self.spawn_idx = (self.spawn_idx + 1) % len(self.spawn_points)
        tf = self.spawn_points[self.spawn_idx]
        self.vehicle.set_transform(tf)
        self.vehicle.set_target_velocity(carla.Vector3D(0, 0, 0))
        self.vehicle.set_target_angular_velocity(carla.Vector3D(0, 0, 0))
        self.collision_count = 0
        self.lane_invasion_count = 0

    def apply_control(self, cmd: dict):
        self.control_state["throttle"] = max(0.0, min(1.0, float(cmd.get("throttle", 0.0))))
        self.control_state["steer"] = max(-1.0, min(1.0, float(cmd.get("steer", 0.0))))
        self.control_state["brake"] = max(0.0, min(1.0, float(cmd.get("brake", 0.0))))
        self.control_state["handbrake"] = bool(cmd.get("handbrake", False))
        self.control_state["reverse"] = bool(cmd.get("reverse", False))
        self.control_state["eyePaused"] = bool(cmd.get("eyePaused", False))

        if self.vehicle is None:
            return

        if self.control_state["eyePaused"]:
            # Safety emergency stop when driver eyes are closed or hidden
            if self.autopilot:
                self.vehicle.set_autopilot(False)
            self.vehicle.apply_control(carla.VehicleControl(throttle=0.0, brake=1.0, hand_brake=True, steer=0.0))
            return

        if self.autopilot:
            self.vehicle.set_autopilot(True)
            return

        self.vehicle.apply_control(carla.VehicleControl(
            throttle=self.control_state["throttle"],
            steer=self.control_state["steer"],
            brake=self.control_state["brake"],
            hand_brake=self.control_state["handbrake"],
            reverse=self.control_state["reverse"],
        ))

    def get_telemetry(self) -> dict:
        if self.vehicle is None:
            return {}
        vel = self.vehicle.get_velocity()
        speed_ms = math.sqrt(vel.x * vel.x + vel.y * vel.y + vel.z * vel.z)
        speed_kmh = round(speed_ms * 3.6, 1)
        tf = self.vehicle.get_transform()
        ctrl = self.vehicle.get_control()
        gear = "R" if ctrl.reverse else ("N" if speed_kmh < 0.5 and ctrl.throttle < 0.05 else str(max(1, min(5, ctrl.gear or 1))))
        rpm = round(900 + min(5200, speed_kmh * 52 + ctrl.throttle * 1200))

        # Distance to nearest ahead vehicle (real CARLA ground truth!)
        nearest_dist = None
        for other in self.world.get_actors().filter("vehicle.*"):
            if other.id == self.vehicle.id:
                continue
            d = tf.location.distance(other.get_location())
            if d < 120 and (nearest_dist is None or d < nearest_dist):
                nearest_dist = round(d, 1)

        return {
            "type": "telemetry",
            "connected": True,
            "map": self.world.get_map().name,
            "weather": self.weather_name,
            "vehicle": self.vehicle.type_id,
            "cameraMode": self.camera_mode,
            "autopilot": self.autopilot,
            "fps": self.current_fps,
            "speedKmh": speed_kmh,
            "gear": gear,
            "rpm": rpm,
            "steer": round(ctrl.steer, 3),
            "throttle": round(ctrl.throttle, 3),
            "brake": round(ctrl.brake, 3),
            "heading": round(tf.rotation.yaw, 1),
            "location": {
                "x": round(tf.location.x, 2),
                "y": round(tf.location.y, 2),
                "z": round(tf.location.z, 2),
            },
            "nearestVehicleDistM": nearest_dist,
            "collisions": self.collision_count,
            "laneInvasions": self.lane_invasion_count,
        }

    def cleanup(self):
        for actor in (self.camera, self.collision_sensor, self.lane_sensor, self.vehicle):
            if actor is not None:
                try:
                    if hasattr(actor, "stop"):
                        actor.stop()
                    actor.destroy()
                except Exception:
                    pass
        print("[CARLA Bridge] Cleaned up CARLA actors.")


async def run_bridge(args):
    session = CarlaSession(args)
    session.connect()

    try:
        async with websockets.connect(args.bridge_url, max_size=8 * 1024 * 1024) as ws:
            print(f"[CARLA Bridge] Connected to GazeDrive relay at {args.bridge_url}")
            await ws.send(json.dumps({
                "type": "info",
                "connected": True,
                "map": session.world.get_map().name,
                "weather": session.weather_name,
                "vehicle": session.vehicle.type_id,
            }))

            async def send_loop():
                last_tel = 0.0
                while True:
                    # Send latest JPEG frame if ready
                    try:
                        jpeg = session.frame_queue.get_nowait()
                        await ws.send(jpeg)
                    except queue.Empty:
                        pass

                    # Forward real CARLA collision / lane-invasion events immediately
                    while not session.event_queue.empty():
                        evt = session.event_queue.get_nowait()
                        await ws.send(json.dumps(evt))

                    # Send telemetry @ ~15 Hz
                    now = time.time()
                    if now - last_tel >= 0.066:
                        last_tel = now
                        await ws.send(json.dumps(session.get_telemetry()))

                    await asyncio.sleep(0.01)

            async def recv_loop():
                async for raw in ws:
                    try:
                        cmd = json.loads(raw)
                    except json.JSONDecodeError:
                        continue
                    action = cmd.get("type")
                    if action == "control":
                        session.apply_control(cmd)
                    elif action == "set_weather":
                        session.set_weather(cmd.get("weather", "ClearNoon"))
                    elif action == "set_camera":
                        session.set_camera_mode(cmd.get("mode", "dashcam"))
                    elif action == "set_autopilot":
                        session.set_autopilot(bool(cmd.get("enabled", False)))
                    elif action == "reset":
                        session.reset_vehicle()

            await asyncio.gather(send_loop(), recv_loop())
    finally:
        session.cleanup()


def parse_args():
    p = argparse.ArgumentParser(description="GazeDrive <-> CARLA Unreal Engine Bridge")
    p.add_argument("--carla-host", default="127.0.0.1", help="CARLA simulator host IP")
    p.add_argument("--carla-port", type=int, default=2000, help="CARLA simulator TCP port")
    p.add_argument("--bridge-url", default="ws://127.0.0.1:8000/ws/carla/bridge", help="GazeDrive relay WebSocket URL")
    p.add_argument("--width", type=int, default=1280, help="Camera stream width")
    p.add_argument("--height", type=int, default=720, help="Camera stream height")
    p.add_argument("--fps", type=int, default=24, help="Camera capture FPS")
    p.add_argument("--jpeg-quality", type=int, default=72, help="JPEG compression quality (40-92)")
    p.add_argument("--vehicle", default="vehicle.tesla.model3", help="CARLA vehicle blueprint filter")
    p.add_argument("--weather", default="ClearNoon", choices=list(WEATHER_PRESETS.keys()))
    return p.parse_args()


if __name__ == "__main__":
    try:
        asyncio.run(run_bridge(parse_args()))
    except KeyboardInterrupt:
        print("\n[CARLA Bridge] Stopped by user.")
