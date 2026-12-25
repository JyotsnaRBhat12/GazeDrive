# Connecting GazeDrive AI to CARLA (Unreal Engine)

GazeDrive AI includes a full WebSocket bridge ([carla_bridge.py](carla_bridge.py)) and frontend stream client ([carlaClient.js](carlaClient.js)) so you can drive in a **photorealistic Unreal Engine world** with **100% real steering, turning, braking, weather, traffic, and physics** while GazeDrive handles eye tracking, hazard perception, and scoring.

---

## Architecture

```
CARLA Simulator (Unreal Engine, port 2000)
        │  RGB dashcam frames + collision / lane sensors + vehicle physics
        ▼
carla_bridge.py (Python)
        │  WebSocket ws://<SERVER_IP>:8000/ws/carla/bridge
        ▼
server.py (FastAPI WebSocket Relay, port 8000)
        │  WebSocket ws://localhost:8000/ws/carla/client
        ▼
GazeDrive Browser UI (http://localhost:5173)
        └─ Renders live feed + COCO-SSD boxes + MediaPipe gaze + W/A/S/D controls
```

---

## 1. Hardware Requirements
- **OS:** Windows 10 / 11 (64-bit)
- **GPU:** NVIDIA GTX 1660 / RTX 2060 or better (6 GB+ VRAM recommended)
- **RAM:** 16 GB+ recommended
- **Disk:** ~25 GB free for CARLA package

> Tip: If your laptop has no dedicated GPU, you can run CARLA on a college lab / desktop GPU PC and keep GazeDrive running on your laptop over Wi-Fi/LAN.

---

## 2. Install CARLA on Windows
1. Download **CARLA 0.9.15** for Windows from the official releases page:
   https://github.com/carla-simulator/carla/releases/tag/0.9.15
   (Download `CARLA_0.9.15.zip` and extract to e.g. `C:\CARLA_0.9.15`.)
2. Install Python dependencies (Python 3.10 or 3.11 recommended):
   ```powershell
   pip install websockets numpy opencv-python
   ```
3. Install the matching CARLA Python wheel from inside your extracted CARLA folder:
   ```powershell
   pip install C:\CARLA_0.9.15\PythonAPI\carla\dist\carla-0.9.15-cp311-cp311-win_amd64.whl
   ```
   *(If you use Python 3.10, use the `cp310` wheel instead.)*

---

## 3. Run Everything (3 Terminals)

**Terminal 1 — Start CARLA Simulator:**
```powershell
cd C:\CARLA_0.9.15
.\CarlaUE4.exe -quality-level=Low
```
*(Use `-quality-level=Epic` on RTX 3060+ GPUs for photorealistic lighting and reflections. Add `-windowed -ResX=1280 -ResY=720` to keep it compact.)*

**Terminal 2 — Start GazeDrive Backend + Frontend:**
```powershell
cd d:\main_project
python server.py
```
And in a separate terminal:
```powershell
cd d:\main_project
npm run dev
```

**Terminal 3 — Start the CARLA Bridge:**
```powershell
cd d:\main_project
python carla_bridge.py
```
Optional flags:
```powershell
python carla_bridge.py --width 1280 --height 720 --fps 24 --weather CloudySunset --vehicle vehicle.tesla.model3
```

---

## 4. Open GazeDrive & Drive
1. Open **http://localhost:5173/** in Chrome or Edge.
2. Click **`🏎️ CARLA`** in the Road View header.
3. Once connected, you can:
   - Drive freely with **`W` / `A` / `S` / `D`** or Arrow keys (`Space` handbrake, `E`/`Q` shift gears)
   - Toggle **Autopilot** (`🤖 Auto`)
   - Switch camera between **Dashcam** and **Chase** (`🎥 Chase`)
   - Switch weather live (**Noon**, **Sunset**, **Wet**, **Rain**)
   - Close your eyes to trigger automatic **emergency braking** in CARLA
   - Receive real CARLA **collision** & **lane-invasion** events directly in GazeDrive's toast & scorecard

---

## 5. Running CARLA on a Separate GPU PC (LAN)
If CARLA runs on PC-A (`192.168.1.50`) and GazeDrive runs on Laptop-B (`192.168.1.20`):
1. Run `python server.py` on Laptop-B.
2. Run on PC-A:
   ```powershell
   python carla_bridge.py --carla-host 127.0.0.1 --bridge-url ws://192.168.1.20:8000/ws/carla/bridge
   ```
3. Ensure port `8000` is allowed through Windows Firewall on Laptop-B.

---

## 6. Troubleshooting
- **Status shows `Relay online — waiting for python carla_bridge.py`:** `server.py` is running correctly, you just need to start CARLA and run `python carla_bridge.py`.
- **`Connection refused` on port `2000`:** Wait until the CARLA 3D window finishes loading before running `carla_bridge.py`.
- **Low FPS on laptop:** Run CARLA with `-quality-level=Low` and bridge with `--width 960 --height 540 --fps 18 --jpeg-quality 65`.
- **Status endpoint check:** Open `http://localhost:8000/api/carla/status` in your browser to inspect live connection & telemetry JSON.
