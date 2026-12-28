// GazeDrive CARLA / Unreal Engine Live Stream & Control Client
// Connects GazeDrive browser UI to server.py's WebSocket relay (/ws/carla/client)
// Receives photorealistic JPEG frames + real telemetry, sends live W/A/S/D driving controls.

import { gaze } from './config.js';
import { visionMamba } from './visionMamba.js';
import { getSharedCocoModel } from './aiDetection.js';

const carlaDetectCanvas = document.createElement('canvas');
carlaDetectCanvas.width = 320;
carlaDetectCanvas.height = 180;
const carlaDetectCtx = carlaDetectCanvas.getContext('2d', { willReadFrequently: false });

const WS_URL = 'ws://localhost:8000/ws/carla/client';

let ws = null;
let streamCanvas = null;
let streamCtx = null;
let overlayCanvas = null;
let overlayCtx = null;
let isActive = false;
let isBridgeConnected = false;
let isWsOpen = false;
let reconnectTimer = null;
let latestTelemetry = {};
let lastSentControlTime = 0;
let currentAutopilot = false;
let currentCamera = 'dashcam';
let cocoDetector = null;
let isDetecting = false;
let lastDetectTime = 0;
let lastDetections = [];
let onTelemetry = null;
let onEvent = null;
let onStatusChange = null;
let frameCount = 0;
let lastFpsTick = performance.now();
let streamFps = 0;

const RELEVANT_CLASSES = new Set([
  'person', 'car', 'truck', 'bus', 'bicycle', 'motorcycle',
  'traffic light', 'stop sign',
]);

export function initCarlaClient(callbacks = {}) {
  onTelemetry = callbacks.onTelemetry || null;
  onEvent = callbacks.onEvent || null;
  onStatusChange = callbacks.onStatusChange || null;
  streamCanvas = document.getElementById('carla-stream-canvas');
  if (streamCanvas) streamCtx = streamCanvas.getContext('2d');
  overlayCanvas = document.getElementById('road-ai-overlay-canvas');
  if (overlayCanvas) overlayCtx = overlayCanvas.getContext('2d');
}

export function setCarlaModeActive(active) {
  isActive = Boolean(active);
  const panel = document.getElementById('carla-connect-overlay');
  const bar = document.getElementById('carla-controls-bar');
  if (streamCanvas) streamCanvas.style.display = isActive ? 'block' : 'none';
  if (bar) bar.style.display = isActive ? 'flex' : 'none';

  if (isActive) {
    if (panel) panel.style.display = isBridgeConnected ? 'none' : 'flex';
    ensureCocoLoaded();
    connect();
  } else {
    if (panel) panel.style.display = 'none';
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
  }
}

export function isCarlaActive() {
  return isActive;
}

export function isCarlaConnected() {
  return isActive && isBridgeConnected;
}

export function getCarlaTelemetry() {
  return latestTelemetry;
}

async function ensureCocoLoaded() {
  if (cocoDetector) return cocoDetector;
  cocoDetector = await getSharedCocoModel();
  return cocoDetector;
}

export function connect() {
  if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
    return;
  }
  updateStatusUI('connecting');

  try {
    ws = new WebSocket(WS_URL);
    ws.binaryType = 'blob';

    ws.onopen = () => {
      isWsOpen = true;
      updateStatusUI(isBridgeConnected ? 'connected' : 'waiting_bridge');
    };

    ws.onmessage = async (event) => {
      if (event.data instanceof Blob) {
        if (!isActive) return;
        await renderFrameBlob(event.data);
        return;
      }

      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'status' || msg.type === 'info') {
          isBridgeConnected = Boolean(msg.connected);
          updateStatusUI(isBridgeConnected ? 'connected' : 'waiting_bridge', msg);
        } else if (msg.type === 'telemetry') {
          isBridgeConnected = true;
          latestTelemetry = msg;
          currentAutopilot = Boolean(msg.autopilot);
          currentCamera = msg.cameraMode || currentCamera;
          updateStatusUI('connected', msg);
          if (onTelemetry) onTelemetry(msg);
        } else if (msg.type === 'event') {
          if (onEvent) onEvent(msg);
        }
      } catch (e) {
        // Ignore malformed message
      }
    };

    ws.onclose = () => {
      isWsOpen = false;
      isBridgeConnected = false;
      updateStatusUI('disconnected');
      if (isActive) {
        if (reconnectTimer) clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(connect, 2500);
      }
    };

    ws.onerror = () => {
      isWsOpen = false;
      updateStatusUI('disconnected');
    };
  } catch (e) {
    updateStatusUI('disconnected');
  }
}

async function renderFrameBlob(blob) {
  if (!streamCanvas || !streamCtx) return;

  const rect = streamCanvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  if (streamCanvas.width !== w || streamCanvas.height !== h) {
    streamCanvas.width = w;
    streamCanvas.height = h;
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(blob);
  } catch (e) {
    return;
  }

  // Aspect-fill (cover) drawing
  const scale = Math.max(w / bitmap.width, h / bitmap.height);
  const dw = bitmap.width * scale;
  const dh = bitmap.height * scale;
  const ox = (w - dw) / 2;
  const oy = (h - dh) / 2;
  streamCtx.drawImage(bitmap, ox, oy, dw, dh);
  bitmap.close();

  // Compute live display FPS
  frameCount++;
  const now = performance.now();
  if (now - lastFpsTick >= 1000) {
    streamFps = frameCount;
    frameCount = 0;
    lastFpsTick = now;
    const fpsEl = document.getElementById('carla-fps-pill');
    if (fpsEl) fpsEl.textContent = `${streamFps} FPS`;
  }

  // Throttled live COCO-SSD object detection on downscaled 320×180 canvas (~3 Hz)
  if (cocoDetector && !isDetecting && now - lastDetectTime > 340) {
    isDetecting = true;
    lastDetectTime = now;
    try {
      carlaDetectCtx.drawImage(streamCanvas, 0, 0, 320, 180);
      const raw = await cocoDetector.detect(carlaDetectCanvas, 8, 0.42);
      const sx = w / 320;
      const sy = h / 180;
      lastDetections = raw
        .filter((d) => RELEVANT_CLASSES.has(d.class))
        .map((d) => ({ ...d, bbox: [d.bbox[0] * sx, d.bbox[1] * sy, d.bbox[2] * sx, d.bbox[3] * sy] }));
      if (lastDetections.length > 0) {
        const d0 = lastDetections[0];
        visionMamba.computeMambaCrossFusion(
          d0.bbox[0] + d0.bbox[2] / 2,
          d0.bbox[1] + d0.bbox[3] / 2,
          gaze.valid ? gaze.x : w * 0.5,
          gaze.valid ? gaze.y : h * 0.5,
          w,
          h
        );
      }
    } catch (e) {
      // Ignore single-frame detection errors
    } finally {
      isDetecting = false;
    }
  }

  drawCarlaOverlay(w, h);
}

function drawCarlaOverlay(w, h) {
  if (!overlayCanvas || !overlayCtx) return;
  if (overlayCanvas.width !== w || overlayCanvas.height !== h) {
    overlayCanvas.width = w;
    overlayCanvas.height = h;
  }
  overlayCtx.clearRect(0, 0, w, h);

  // Subtle corner pill
  overlayCtx.save();
  overlayCtx.fillStyle = 'rgba(7, 11, 18, 0.72)';
  overlayCtx.strokeStyle = isBridgeConnected ? 'rgba(0, 210, 180, 0.45)' : 'rgba(245, 158, 11, 0.45)';
  overlayCtx.lineWidth = 1;
  overlayCtx.beginPath();
  overlayCtx.roundRect(10, 10, 168, 22, 11);
  overlayCtx.fill();
  overlayCtx.stroke();
  overlayCtx.fillStyle = isBridgeConnected ? '#00d2b4' : '#fbbf24';
  overlayCtx.font = '600 9.5px Inter, sans-serif';
  overlayCtx.textAlign = 'left';
  overlayCtx.textBaseline = 'middle';
  overlayCtx.fillText(isBridgeConnected ? `CARLA Live · ${latestTelemetry.map || 'Town'}` : 'CARLA Standby', 20, 21);
  overlayCtx.restore();

  // Draw crisp detection corner brackets
  for (const d of lastDetections) {
    const [x, y, rw, rh] = d.bbox;
    const estDist = Math.max(4, Math.min(95, Math.round(9.5 / Math.max(0.06, rh / h))));
    const color = estDist < 16 ? '#ef4444' : (d.class === 'person' ? '#f59e0b' : '#00e5a3');
    const cLen = Math.min(14, rw * 0.28, rh * 0.28);

    overlayCtx.save();
    overlayCtx.strokeStyle = color;
    overlayCtx.lineWidth = 2;
    overlayCtx.beginPath();
    overlayCtx.moveTo(x, y + cLen); overlayCtx.lineTo(x, y); overlayCtx.lineTo(x + cLen, y);
    overlayCtx.moveTo(x + rw - cLen, y); overlayCtx.lineTo(x + rw, y); overlayCtx.lineTo(x + rw, y + cLen);
    overlayCtx.moveTo(x, y + rh - cLen); overlayCtx.lineTo(x, y + rh); overlayCtx.lineTo(x + cLen, y + rh);
    overlayCtx.moveTo(x + rw - cLen, y + rh); overlayCtx.lineTo(x + rw, y + rh); overlayCtx.lineTo(x + rw, y + rh - cLen);
    overlayCtx.stroke();

    const tag = `${d.class.toUpperCase()} · ${estDist}m`;
    overlayCtx.font = '700 9.5px Inter, sans-serif';
    const tw = overlayCtx.measureText(tag).width + 10;
    const ty = Math.max(4, y - 18);
    overlayCtx.fillStyle = 'rgba(6, 10, 18, 0.8)';
    overlayCtx.beginPath();
    overlayCtx.roundRect(x, ty, tw, 15, 3);
    overlayCtx.fill();
    overlayCtx.fillStyle = color;
    overlayCtx.textBaseline = 'middle';
    overlayCtx.fillText(tag, x + 5, ty + 7.5);
    overlayCtx.restore();
  }

  // Gaze reticle
  if (gaze.valid) {
    overlayCtx.save();
    overlayCtx.strokeStyle = 'rgba(0, 229, 163, 0.85)';
    overlayCtx.lineWidth = 1.5;
    overlayCtx.beginPath();
    overlayCtx.arc(gaze.x, gaze.y, 7, 0, Math.PI * 2);
    overlayCtx.stroke();
    overlayCtx.fillStyle = 'rgba(0, 229, 163, 0.28)';
    overlayCtx.fill();
    overlayCtx.restore();
  }
}

export function sendCarlaControl(input, eyePaused = false, reverse = false) {
  if (!isActive || !isWsOpen || !ws || ws.readyState !== WebSocket.OPEN) return;
  const now = performance.now();
  if (now - lastSentControlTime < 33) return; // ~30 Hz smooth control rate
  lastSentControlTime = now;

  ws.send(JSON.stringify({
    type: 'control',
    throttle: Number((input.throttle || 0).toFixed(3)),
    steer: Number((input.steer || 0).toFixed(3)),
    brake: Number((input.brake || 0).toFixed(3)),
    handbrake: (input.handbrake || 0) > 0.1,
    reverse: Boolean(reverse),
    eyePaused: Boolean(eyePaused),
  }));
}

export function sendCarlaWeather(weather) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: 'set_weather', weather }));
  }
}

export function sendCarlaCamera(mode) {
  currentCamera = mode;
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: 'set_camera', mode }));
  }
}

export function getCarlaCamera() {
  return currentCamera;
}

export function sendCarlaAutopilot(enabled) {
  currentAutopilot = Boolean(enabled);
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: 'set_autopilot', enabled: currentAutopilot }));
  }
}

export function getCarlaAutopilot() {
  return currentAutopilot;
}

export function sendCarlaReset() {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({ type: 'reset' }));
  }
}

function updateStatusUI(state, info = {}) {
  const overlay = document.getElementById('carla-connect-overlay');
  const dot = document.getElementById('carla-status-dot');
  const text = document.getElementById('carla-status-text');
  const meta = document.getElementById('carla-meta-label');

  if (overlay && isActive) {
    overlay.style.display = state === 'connected' ? 'none' : 'flex';
  }
  if (dot) {
    dot.className = `carla-dot ${state}`;
  }
  if (text) {
    const map = {
      connecting: 'Connecting to GazeDrive relay (ws://localhost:8000)…',
      waiting_bridge: 'Relay online — waiting for python carla_bridge.py',
      connected: `Connected to CARLA (${info.map || 'Town'})`,
      disconnected: 'Backend offline — start python server.py',
    };
    text.textContent = map[state] || state;
  }
  if (meta && state === 'connected') {
    meta.textContent = `${info.vehicle || 'tesla.model3'} · ${info.weather || 'ClearNoon'}`;
  }
  if (onStatusChange) onStatusChange(state, info);
}
