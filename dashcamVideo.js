// GazeDrive Real Dashcam Video Player & Live AI Detection Engine
// Plays real photographic dashcam .mp4 footage by default, with live COCO-SSD
// object detection, MediaPipe gaze cross-attention, and eye-pause sync.

import { gaze } from './config.js';
import { visionMamba } from './visionMamba.js';
import { getSharedCocoModel } from './aiDetection.js';
import {
  initVideoTestEngine,
  setTestClip,
  tickVideoTest,
  notifyBrakeAction,
  isQuizModalOpen,
} from './videoTestEngine.js';
export { setLicenseTestEnabled, isLicenseTestEnabled, triggerChallenge } from './videoTestEngine.js';

// Tiny offscreen canvas makes COCO-SSD inference 5–10x faster with zero video decoder lag
const DETECT_W = 320;
const DETECT_H = 180;
const detectCanvas = document.createElement('canvas');
detectCanvas.width = DETECT_W;
detectCanvas.height = DETECT_H;
const detectCtx = detectCanvas.getContext('2d', { willReadFrequently: false });

let lastAppliedTransform = '';
let lastAppliedRate = 1.0;
let isVideoBuffering = false;

export const BUILTIN_DASHCAM_CLIPS = [
  { id: 'city_dashcam_long', label: 'City Long', url: '/videos/city_dashcam_long.webm' },
  { id: 'highway', label: 'Highway 50s', url: '/videos/highway_day.mp4' },
  { id: 'mountain_pass', label: 'Mountain 48s', url: '/videos/mountain_pass.mp4' },
  { id: 'city', label: 'City Hwy 27s', url: '/videos/city_highway.mp4' },
  { id: 'city_bridge', label: 'Junction 19s', url: '/videos/city_bridge.webm' },
  { id: 'shaded_road', label: 'Shaded 16s', url: '/videos/shaded_road.mp4' },
  { id: 'pothole_road', label: 'Potholes 15s', url: '/videos/pothole_road.mp4' },
  { id: 'traffic_lights', label: 'Lights 10s', url: '/videos/traffic_lights.mp4' },
];

let carsPassedCount = 0;
let lastVehicleDetectCount = 0;
let lastCarsPassedIncTime = 0;

export function getCarsPassedCount() {
  return carsPassedCount;
}

export function resetCarsPassedCount() {
  carsPassedCount = 0;
  lastVehicleDetectCount = 0;
}

let videoEl = null;
let overlayCanvas = null;
let overlayCtx = null;
let activeMode = 'SIM'; // Default to Interactive 3D Sim with real .glb cars (full free steering & turns!)
let activeClipIdx = 0;
let cocoDetector = null;
let isDetecting = false;
let lastDetectTime = 0;
let lastDetections = [];
let objectUrl = null;
let rafId = null;
let onModeChange = null;
let onDetectionsUpdate = null;
let videoSpeedKmh = 0;
let isUserPaused = false;
let isEyePaused = false;
let virtualLaneOffset = 0; // -1.0 (far left) .. 0.0 (center) .. +1.0 (far right)
let currentSteerAngle = 0;
let currentBrakeGlow = 0;
let currentThrottleSurge = 0;
let lastLaneWarnTime = 0;
let onLaneDeparture = null;

const RELEVANT_CLASSES = new Set([
  'person', 'car', 'truck', 'bus', 'bicycle', 'motorcycle',
  'traffic light', 'stop sign', 'dog', 'cow',
]);

let transitionTimer = null;

/**
 * Displays a clean spoiler-free "SCENARIO X OF N" card directly over the video box.
 */
export function showScenarioIntro(scenarioNum, totalScenarios, onDone = null) {
  const el = document.getElementById('scenario-intro-overlay');
  const titleEl = document.getElementById('sio-title');
  const subEl = document.getElementById('sio-sub');
  if (!el) {
    if (onDone) onDone();
    return;
  }
  if (transitionTimer) clearTimeout(transitionTimer);
  if (titleEl) titleEl.textContent = `Scenario ${scenarioNum} of ${totalScenarios}`;
  if (subEl) subEl.textContent = 'Observe the road ahead and respond naturally. Hold [W / ↑] to drive.';
  el.style.display = 'flex';
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');

  transitionTimer = setTimeout(() => {
    el.style.display = 'none';
    if (onDone) onDone();
  }, 2000);
}

export function getTotalBuiltinClips() {
  return BUILTIN_DASHCAM_CLIPS.length;
}

export function initDashcamVideo(callbacks = {}) {
  onModeChange = callbacks.onModeChange || null;
  onDetectionsUpdate = callbacks.onDetectionsUpdate || null;
  onLaneDeparture = callbacks.onLaneDeparture || null;
  videoEl = document.getElementById('real-dashcam-video');
  overlayCanvas = document.getElementById('road-ai-overlay-canvas');
  if (overlayCanvas) overlayCtx = overlayCanvas.getContext('2d');

  // Enable drag-and-drop custom dashcam video directly onto the Road View stage
  const stage = document.querySelector('.road-view-stage');
  if (stage) {
    stage.addEventListener('dragover', (e) => {
      e.preventDefault();
      stage.classList.add('drag-over');
    });
    stage.addEventListener('dragleave', () => stage.classList.remove('drag-over'));
    stage.addEventListener('drop', (e) => {
      e.preventDefault();
      stage.classList.remove('drag-over');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file && file.type.startsWith('video/')) {
        loadVideoFile(file);
      }
    });
  }

  // Initialize License Reaction Test & Contextual Auto-Quiz Engine
  initVideoTestEngine({
    onPauseVideo: () => {
      if (videoEl && !videoEl.paused) videoEl.pause();
    },
    onResumeVideo: () => {
      if (videoEl && activeMode === 'VIDEO' && !isUserPaused && !isEyePaused && videoSpeedKmh >= 1.5) {
        videoEl.play().catch(() => {});
      }
    },
    onScoreEvent: callbacks.onQuizScoreEvent || null,
    onHazardMissedPenalty: callbacks.onHazardMissedPenalty || null,
    onAdvanceScenario: () => {
      if (activeMode !== 'VIDEO') return;
      const nextIdx = activeClipIdx + 1;
      const total = BUILTIN_DASHCAM_CLIPS.length;
      if (nextIdx >= total) {
        // All scenarios completed -> open official Eligibility Scorecard!
        if (callbacks.onAllScenariosCompleted) callbacks.onAllScenariosCompleted();
        return;
      }
      if (callbacks.onBeforeNextScenario) callbacks.onBeforeNextScenario();
      loadBuiltinClip(nextIdx);
      showScenarioIntro(nextIdx + 1, total);
    },
  });

  // Start in Interactive 3D Sim (real .glb vehicles + full steering/turning control)
  // Preload COCO-SSD so switching to Real Video or CARLA is instant
  setRoadMode('SIM');
  ensureCocoLoaded();
}

export function loadBuiltinClip(index = 0) {
  if (!videoEl) return;
  activeClipIdx = ((index % BUILTIN_DASHCAM_CLIPS.length) + BUILTIN_DASHCAM_CLIPS.length) % BUILTIN_DASHCAM_CLIPS.length;
  const clip = BUILTIN_DASHCAM_CLIPS[activeClipIdx];

  if (objectUrl) {
    URL.revokeObjectURL(objectUrl);
    objectUrl = null;
  }

  isUserPaused = false;
  isVideoBuffering = true;
  lastDetections = [];
  lastAppliedTransform = '';
  lastAppliedRate = 1.0;
  videoEl.pause();
  videoEl.preload = 'auto';
  videoEl.src = clip.url;
  videoEl.loop = true;
  videoEl.muted = true;
  videoEl.playsInline = true;
  videoEl.playbackRate = 1.0;
  videoEl.oncanplay = () => {
    isVideoBuffering = false;
    // Stay paused at 0 km/h until the driver actually presses W / ↑ (strict manual control!)
    if (!isUserPaused && !isEyePaused && activeMode === 'VIDEO' && videoSpeedKmh >= 1.5) {
      videoEl.play().catch(() => {});
    }
  };
  videoEl.onwaiting = () => { isVideoBuffering = true; };
  videoEl.onplaying = () => { isVideoBuffering = false; };
  videoEl.load();

  // Update neutral scenario counter (NO spoiler clip names exposed!)
  const counterEl = document.getElementById('dc-clip-counter');
  if (counterEl) counterEl.textContent = `Scenario ${activeClipIdx + 1} of ${BUILTIN_DASHCAM_CLIPS.length}`;

  setTestClip(clip.id, clip.label);
  setRoadMode('VIDEO', `Scenario ${activeClipIdx + 1}`);
}

export function nextBuiltinClip() {
  loadBuiltinClip(activeClipIdx + 1);
}

export function prevBuiltinClip() {
  loadBuiltinClip(activeClipIdx - 1);
}

export function getActiveClipIndex() {
  return activeClipIdx;
}

export async function ensureCocoLoaded() {
  if (cocoDetector) return cocoDetector;
  const shared = await getSharedCocoModel();
  if (shared) {
    cocoDetector = shared;
    return cocoDetector;
  }
  return null;
}

export function loadVideoFile(file) {
  if (!videoEl || !file) return;
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = URL.createObjectURL(file);
  isUserPaused = false;
  isVideoBuffering = true;
  lastDetections = [];
  lastAppliedTransform = '';
  lastAppliedRate = 1.0;
  videoEl.pause();
  videoEl.preload = 'auto';
  videoEl.src = objectUrl;
  videoEl.loop = true;
  videoEl.muted = true;
  videoEl.playsInline = true;
  videoEl.oncanplay = () => {
    isVideoBuffering = false;
    if (!isUserPaused && !isEyePaused && activeMode === 'VIDEO') {
      videoEl.play().catch(() => {});
    }
  };
  videoEl.load();
  videoEl.play().catch((err) => console.warn('[DashcamVideo] Play blocked:', err));

  document.querySelectorAll('.dc-clip-btn').forEach((btn) => btn.classList.remove('active'));
  setTestClip('custom', file.name.replace(/\.[^.]+$/, ''));
  setRoadMode('VIDEO', file.name);
  ensureCocoLoaded();
}

export function setRoadMode(mode, label = '') {
  activeMode = mode;
  const canvasContainer = document.getElementById('canvas-container');
  const dashcamBar = document.getElementById('dashcam-video-controls');
  const modeBtn = document.getElementById('btn-toggle-dashcam-mode');
  const simFrame = document.querySelector('.dashcam-optics-layer');
  const fileLabel = document.getElementById('dashcam-file-name');

  if (mode === 'VIDEO') {
    if (videoEl) videoEl.style.display = 'block';
    if (canvasContainer) canvasContainer.style.visibility = 'hidden';
    if (dashcamBar) dashcamBar.style.display = 'flex';
    if (simFrame) simFrame.classList.add('video-mode');
    if (fileLabel && label) fileLabel.textContent = label.length > 22 ? `${label.slice(0, 20)}…` : label;
    if (modeBtn) {
      modeBtn.textContent = '3D Sim';
      modeBtn.classList.add('active');
    }
    if (videoEl && !isUserPaused && !isEyePaused && videoSpeedKmh >= 1.5) {
      videoEl.play().catch(() => {});
    }
    startVideoLoop();
  } else if (mode === 'CARLA') {
    if (videoEl) {
      videoEl.pause();
      videoEl.style.display = 'none';
      videoEl.style.transform = '';
    }
    if (canvasContainer) canvasContainer.style.visibility = 'hidden';
    if (dashcamBar) dashcamBar.style.display = 'none';
    if (simFrame) simFrame.classList.add('video-mode');
    if (modeBtn) {
      modeBtn.textContent = 'Real Video';
      modeBtn.classList.remove('active');
    }
    stopVideoLoop();
  } else {
    if (videoEl) {
      videoEl.pause();
      videoEl.style.display = 'none';
      videoEl.style.transform = '';
    }
    if (canvasContainer) canvasContainer.style.visibility = 'visible';
    if (dashcamBar) dashcamBar.style.display = 'none';
    if (simFrame) simFrame.classList.remove('video-mode');
    if (modeBtn) {
      modeBtn.textContent = 'Real Video';
      modeBtn.classList.remove('active');
    }
    stopVideoLoop();
  }

  if (onModeChange) onModeChange(activeMode);
}

export function getRoadMode() {
  return activeMode;
}

export function toggleVideoPlayPause() {
  if (!videoEl) return false;
  if (videoEl.paused) {
    isUserPaused = false;
    videoEl.play().catch(() => {});
    return true;
  }
  isUserPaused = true;
  videoEl.pause();
  return false;
}

export function setVideoPlaybackRate(rate) {
  if (videoEl) videoEl.playbackRate = Math.max(0.25, Math.min(2.5, rate));
}

/**
 * Syncs simulated driving controls (throttle, brake, steer, speed) & eye-pause directly with the real video.
 */
export function syncVideoWithDriving(speedKmh, eyePaused, steerInput = 0, throttleInput = 0, brakeInput = 0) {
  if (activeMode !== 'VIDEO' || !videoEl) return;

  videoSpeedKmh = speedKmh;
  isEyePaused = Boolean(eyePaused);
  currentSteerAngle = steerInput;
  currentBrakeGlow = currentBrakeGlow * 0.8 + brakeInput * 0.2;
  currentThrottleSurge = currentThrottleSurge * 0.85 + throttleInput * 0.15;

  // Update interactive lateral lane offset from A/D steering input (scales with speed)
  const steerActive = Math.abs(steerInput) > 0.04;
  const speedFactor = Math.max(0.25, Math.min(1.4, speedKmh / 45));
  if (steerActive && !isEyePaused && !isUserPaused) {
    virtualLaneOffset += steerInput * 0.022 * speedFactor;
    virtualLaneOffset = Math.max(-1.0, Math.min(1.0, virtualLaneOffset));
  } else {
    // Gentle self-centering feel only very lightly so user keeps control of their lane position
    virtualLaneOffset *= 0.996;
  }

  // Trigger lane departure callback if drifting too far left or right
  const now = performance.now();
  if (Math.abs(virtualLaneOffset) > 0.78 && speedKmh > 10 && now - lastLaneWarnTime > 4500) {
    lastLaneWarnTime = now;
    if (onLaneDeparture) {
      onLaneDeparture(virtualLaneOffset < 0 ? 'LEFT' : 'RIGHT', speedKmh);
    }
  }

  // Apply physical camera pan, roll & throttle/brake pitch zoom (ONLY write DOM when changed!)
  const panPct = -virtualLaneOffset * 6.8;
  const rollDeg = -steerInput * 1.45;
  const scaleAmt = 1.17 + currentThrottleSurge * 0.025 - currentBrakeGlow * 0.02;
  const nextTransform = `scale(${scaleAmt.toFixed(2)}) translateX(${panPct.toFixed(1)}%) rotate(${rollDeg.toFixed(1)}deg)`;
  if (nextTransform !== lastAppliedTransform) {
    lastAppliedTransform = nextTransform;
    videoEl.style.transform = nextTransform;
  }

  if (brakeInput > 0.25) {
    notifyBrakeAction();
  }

  if (isEyePaused || isUserPaused || isQuizModalOpen() || speedKmh < 1.0) {
    if (!videoEl.paused) videoEl.pause();
    return;
  }

  if (videoEl.paused && videoEl.readyState >= 2) {
    videoEl.play().catch(() => {});
  }

  // Smoothly map driving speed (0–120 km/h) to dashcam playback rate — only update on >=0.12 delta
  const targetRate = Math.max(0.25, Math.min(2.0, speedKmh / 55));
  if (Math.abs(lastAppliedRate - targetRate) >= 0.12) {
    lastAppliedRate = targetRate;
    videoEl.playbackRate = targetRate;
  }
}

export function resetVideoDrivingState() {
  virtualLaneOffset = 0;
  currentSteerAngle = 0;
  if (videoEl) videoEl.style.transform = 'scale(1.17)';
}

export function getVideoSpeedKmh() {
  return videoSpeedKmh;
}

export function isVideoPaused() {
  return !videoEl || videoEl.paused;
}

function startVideoLoop() {
  if (rafId) cancelAnimationFrame(rafId);

  const tick = async () => {
    if (activeMode !== 'VIDEO') return;
    rafId = requestAnimationFrame(tick);

    if (!videoEl || !overlayCanvas || !overlayCtx) return;
    const rect = overlayCanvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (overlayCanvas.width !== w || overlayCanvas.height !== h) {
      overlayCanvas.width = w;
      overlayCanvas.height = h;
    }

    // Run lightweight COCO-SSD detection on downscaled 320×180 canvas (~3 Hz) so video stays silky 60 FPS!
    const now = performance.now();
    if (cocoDetector && !isDetecting && !isVideoBuffering && videoEl.readyState >= 2 && now - lastDetectTime > 320) {
      isDetecting = true;
      lastDetectTime = now;
      try {
        detectCtx.drawImage(videoEl, 0, 0, DETECT_W, DETECT_H);
        const raw = await cocoDetector.detect(detectCanvas, 8, 0.4);
        const sx = (videoEl.videoWidth || w) / DETECT_W;
        const sy = (videoEl.videoHeight || h) / DETECT_H;
        // Scale bboxes back to native video coordinates
        lastDetections = raw
          .filter((d) => RELEVANT_CLASSES.has(d.class))
          .map((d) => ({
            ...d,
            bbox: [d.bbox[0] * sx, d.bbox[1] * sy, d.bbox[2] * sx, d.bbox[3] * sy],
          }));

        const vw = videoEl.videoWidth || w;
        const vh = videoEl.videoHeight || h;
        const mapped = lastDetections.map((d, idx) => {
          const [bx, by, bw, bh] = d.bbox;
          const normH = bh / vh;
          const estDist = Math.max(4, Math.min(95, Math.round(9.5 / Math.max(0.06, normH))));
          const isPed = d.class === 'person' || d.class === 'bicycle' || d.class === 'dog';
          return {
            id: `vid_${idx}_${d.class}`,
            type: isPed ? 'PEDESTRIAN' : 'VEHICLE',
            name: d.class.toUpperCase(),
            score: d.score,
            distanceM: estDist,
            screenX: ((bx + bw / 2) / vw) * w,
            screenY: ((by + bh / 2) / vh) * h,
            minX: (bx / vw) * w,
            minY: (by / vh) * h,
            boxW: (bw / vw) * w,
            boxH: (bh / vh) * h,
            spotted: false,
          };
        }).sort((a, b) => a.distanceM - b.distanceM);

  // Track vehicles passing the front dashcam (count rises cleanly as detected vehicles clear frame)
        const vehNow = mapped.filter((m) => m.type === 'VEHICLE').length;
        const nowPass = performance.now();
        if (vehNow < lastVehicleDetectCount && lastVehicleDetectCount > 0 && nowPass - lastCarsPassedIncTime > 1200) {
          carsPassedCount += Math.max(1, lastVehicleDetectCount - vehNow);
          lastCarsPassedIncTime = nowPass;
        }
        lastVehicleDetectCount = vehNow;

        if (mapped.length > 0) {
          visionMamba.computeMambaCrossFusion(
            mapped[0].screenX,
            mapped[0].screenY,
            gaze.valid ? gaze.x : w * 0.5,
            gaze.valid ? gaze.y : h * 0.52,
            w,
            h
          );
        }

        if (onDetectionsUpdate) {
          onDetectionsUpdate(mapped);
        }
      } catch (e) {
        // Ignore transient decode frame errors
      } finally {
        isDetecting = false;
      }
    }

    // Drive License Reaction Test checkpoints & live AI auto-quiz triggers
    const vwTick = videoEl.videoWidth || w;
    const vhTick = videoEl.videoHeight || h;
    const mappedForTest = lastDetections.map((d) => ({
      name: d.class.toUpperCase(),
      distanceM: Math.max(4, Math.min(95, Math.round(9.5 / Math.max(0.06, d.bbox[3] / vhTick)))),
    })).sort((a, b) => a.distanceM - b.distanceM);

    tickVideoTest({
      videoTimeSec: videoEl.currentTime || 0,
      detections: mappedForTest,
      brakePressed: currentBrakeGlow > 0.22,
      isVideoPaused: videoEl.paused,
    });

    drawVideoAdasOverlay(w, h);
  };

  tick();
}

function stopVideoLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function drawVideoAdasOverlay(w, h) {
  if (!overlayCtx || !videoEl) return;
  overlayCtx.clearRect(0, 0, w, h);

  // Clean subtle corner status pill (shows clear manual prompt when stopped at 0 km/h)
  overlayCtx.save();
  const isStoppedHint = !isVideoBuffering && videoSpeedKmh < 1.5;
  const pillText = isVideoBuffering
    ? 'Loading clip…'
    : (isStoppedHint ? 'Stopped · Hold [W / ↑] to drive' : (cocoDetector ? 'ADAS · COCO-SSD Active' : 'Initializing detector…'));
  overlayCtx.font = '600 9.5px Inter, sans-serif';
  const pw = Math.max(152, overlayCtx.measureText(pillText).width + 20);
  overlayCtx.fillStyle = 'rgba(7, 11, 18, 0.72)';
  overlayCtx.strokeStyle = isStoppedHint ? 'rgba(20, 184, 166, 0.5)' : 'rgba(0, 210, 180, 0.35)';
  overlayCtx.lineWidth = 1;
  overlayCtx.beginPath();
  overlayCtx.roundRect(10, 10, pw, 22, 11);
  overlayCtx.fill();
  overlayCtx.stroke();
  overlayCtx.fillStyle = '#2dd4bf';
  overlayCtx.textAlign = 'left';
  overlayCtx.textBaseline = 'middle';
  overlayCtx.fillText(pillText, 20, 21);
  overlayCtx.restore();

  // Object-fit: cover mapping from native video dims to stage dims
  const vw = videoEl.videoWidth || w;
  const vh = videoEl.videoHeight || h;
  const scale = Math.max(w / vw, h / vh);
  const drawW = vw * scale;
  const drawH = vh * scale;
  const offsetX = (w - drawW) / 2;
  const offsetY = (h - drawH) / 2;

  for (const d of lastDetections) {
    const [bx, by, bw, bh] = d.bbox;
    const x = offsetX + bx * scale;
    const y = offsetY + by * scale;
    const rw = bw * scale;
    const rh = bh * scale;
    const estDist = Math.max(4, Math.min(95, Math.round(9.5 / Math.max(0.06, bh / vh))));
    const isPed = d.class === 'person' || d.class === 'bicycle';
    const color = estDist < 16 ? '#ef4444' : (isPed ? '#f59e0b' : '#00e5a3');

    overlayCtx.save();
    // Clean minimal Tesla/Mobileye corner-bracket bounding box
    const cLen = Math.min(14, rw * 0.28, rh * 0.28);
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
    overlayCtx.fillStyle = 'rgba(6, 10, 18, 0.78)';
    overlayCtx.beginPath();
    overlayCtx.roundRect(x, ty, tw, 15, 3);
    overlayCtx.fill();
    overlayCtx.fillStyle = color;
    overlayCtx.textBaseline = 'middle';
    overlayCtx.fillText(tag, x + 5, ty + 7.5);
    overlayCtx.restore();
  }

  // Subtle Gaze Reticle
  if (gaze.valid) {
    const gx = Math.max(12, Math.min(w - 12, gaze.x));
    const gy = Math.max(12, Math.min(h - 12, gaze.y));
    overlayCtx.save();
    overlayCtx.strokeStyle = 'rgba(0, 229, 163, 0.85)';
    overlayCtx.lineWidth = 1.5;
    overlayCtx.beginPath();
    overlayCtx.arc(gx, gy, 7, 0, Math.PI * 2);
    overlayCtx.stroke();
    overlayCtx.fillStyle = 'rgba(0, 229, 163, 0.28)';
    overlayCtx.fill();
    overlayCtx.restore();
  }

  // Interactive Steering & Lane-Offset Bar (gives direct visual feedback for A/D/W/S control)
  const barW = 190;
  const barH = 26;
  const bx = Math.round(w - barW - 12);
  const by = 10;
  const absOff = Math.abs(virtualLaneOffset);
  const laneColor = absOff > 0.78 ? '#ef4444' : (absOff > 0.5 ? '#f59e0b' : '#00d2b4');

  overlayCtx.save();
  overlayCtx.fillStyle = 'rgba(7, 11, 18, 0.74)';
  overlayCtx.strokeStyle = absOff > 0.78 ? 'rgba(239,68,68,0.75)' : 'rgba(255,255,255,0.14)';
  overlayCtx.lineWidth = 1;
  overlayCtx.beginPath();
  overlayCtx.roundRect(bx, by, barW, barH, 13);
  overlayCtx.fill();
  overlayCtx.stroke();

  // Mini rotating steering wheel icon
  const wx = bx + 16;
  const wy = by + barH / 2;
  overlayCtx.save();
  overlayCtx.translate(wx, wy);
  overlayCtx.rotate(currentSteerAngle * 1.35);
  overlayCtx.strokeStyle = laneColor;
  overlayCtx.lineWidth = 1.8;
  overlayCtx.beginPath();
  overlayCtx.arc(0, 0, 7, 0, Math.PI * 2);
  overlayCtx.moveTo(-7, 0); overlayCtx.lineTo(7, 0);
  overlayCtx.moveTo(0, 0); overlayCtx.lineTo(0, 7);
  overlayCtx.stroke();
  overlayCtx.restore();

  // Lane track bar with left/right lines & live ego car position marker
  const tx = bx + 32;
  const tw = 96;
  const ty = wy;
  overlayCtx.strokeStyle = 'rgba(255,255,255,0.28)';
  overlayCtx.lineWidth = 2;
  overlayCtx.beginPath();
  overlayCtx.moveTo(tx, ty - 5); overlayCtx.lineTo(tx, ty + 5);
  overlayCtx.moveTo(tx + tw, ty - 5); overlayCtx.lineTo(tx + tw, ty + 5);
  overlayCtx.stroke();

  overlayCtx.strokeStyle = 'rgba(255,255,255,0.15)';
  overlayCtx.lineWidth = 1.5;
  overlayCtx.beginPath();
  overlayCtx.moveTo(tx, ty); overlayCtx.lineTo(tx + tw, ty);
  overlayCtx.stroke();

  const carDotX = tx + tw / 2 + virtualLaneOffset * (tw / 2);
  overlayCtx.fillStyle = laneColor;
  overlayCtx.beginPath();
  overlayCtx.roundRect(carDotX - 5, ty - 4, 10, 8, 2);
  overlayCtx.fill();

  // Status label
  overlayCtx.fillStyle = laneColor;
  overlayCtx.font = '700 8.5px Inter, sans-serif';
  overlayCtx.textAlign = 'right';
  overlayCtx.textBaseline = 'middle';
  const lbl = absOff > 0.78 ? 'DRIFT!' : (videoSpeedKmh < 1 ? 'STOPPED' : `${Math.round(videoSpeedKmh)} km/h`);
  overlayCtx.fillText(lbl, bx + barW - 10, wy + 0.5);

  // Subtle red brake flash bar at bottom of video frame when braking
  if (currentBrakeGlow > 0.12) {
    overlayCtx.fillStyle = `rgba(239, 68, 68, ${(currentBrakeGlow * 0.45).toFixed(2)})`;
    overlayCtx.fillRect(0, h - 4, w, 4);
  }
  overlayCtx.restore();
}
