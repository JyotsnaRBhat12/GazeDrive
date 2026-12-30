// GazeDrive AI Dashboard Controller (1:1 Reference Match)
// Integrates MediaPipe Iris tracking, Road Hazard AI, Vehicle Dynamics, and Real-Time Evaluation

import { CONFIG, gaze } from './config.js';
import { setVirtualThrottle, setVirtualBrake, setVirtualSteer, triggerCameraToggle } from './controls.js';
import { exportSession, logEvent } from './telemetry.js';
import * as ruleEngine from './ruleEngine.js';
import * as car from './car.js';
import {
  initAIDetection,
  evaluateGazeVsHazards,
  drawGazeSparkline,
  toggleCabinWebcam,
  isEyesCurrentlyPaused,
  getEyePauseReason,
  toggleSimulatedEyesState,
  getSimulatedEyesState,
  cycleSimulatedPose,
  getSimulatedPose,
  getEmaGazeDeltas,
  toggleObstacleBoxes,
  isObstacleBoxesVisible,
  forceResumeEyes,
} from './aiDetection.js';
import { visionMamba } from './visionMamba.js';
import {
  initDashcamVideo,
  loadVideoFile,
  loadBuiltinClip,
  nextBuiltinClip,
  prevBuiltinClip,
  setRoadMode,
  getRoadMode,
  toggleVideoPlayPause,
  setVideoPlaybackRate,
  syncVideoWithDriving,
  resetVideoDrivingState,
  getCarsPassedCount,
  resetCarsPassedCount,
  showScenarioIntro,
  getTotalBuiltinClips,
} from './dashcamVideo.js';
import {
  setLicenseTestEnabled,
  isLicenseTestEnabled,
  triggerChallenge,
  getVideoTestSummary,
  resetVideoTestHistory,
  CONTEXTUAL_QUIZ_BANK,
} from './videoTestEngine.js';
import {
  initCarlaClient,
  setCarlaModeActive,
  connect as connectCarla,
  sendCarlaWeather,
  sendCarlaCamera,
  getCarlaCamera,
  sendCarlaAutopilot,
  getCarlaAutopilot,
  sendCarlaReset,
  isCarlaActive,
  isCarlaConnected,
} from './carlaClient.js';
import { gazeCalibration } from './gazeCalibration.js';
import { esp32Haptics } from './esp32Haptics.js';
import { geminiViva } from './geminiViva.js';
import { scenarioEngine } from './scenarioEngine.js';
import { setSimHazardCallbacks, clearCollidedHazard, resetHazards } from './hazards.js';
import * as road from './road.js';
import * as trafficLight from './trafficLight.js';
import * as trafficSigns from './trafficSigns.js';
import { voiceNavigator } from './voiceNavigator.js';
import { indianTrafficRules } from './indianTrafficRules.js';

let isPlaying = true;
let isManualControlActive = true;
let testStartTime = performance.now();
let eyePauseStartTime = 0;
let totalPausedDurationMs = 0;
const DRIVING_TEST_DURATION_SEC = 90;
let activeTestElapsedMs = 0;
let lastUpdatePerfMs = 0;
let hasAutoLaunchedViva = false;
let currentSessionId = `GD-${Date.now().toString(36).toUpperCase()}`;
let lastSavedResultKey = '';
let lastKnownSpeedKmh = 0;
let lastKnownDistanceM = 0;
let lastKnownScore = 76;
let recentEventsLog = [];
let detectedHazardsCache = [];
let activeScorecardTab = 'FINAL';

// Unified 3D + Eye Tracking Assessment Session Log (Powers Live Score & Scorecard)
let simDriveLog = createEmptySimDriveLog();

function createEmptySimDriveLog() {
  return {
    encounters: [],      // { label, type, category, passed, reactionMs, penaltyPoints, note, timestamp }
    signsObeyed: 0,
    signsViolated: 0,
    hazardsAvoided: 0,
    hazardsMissed: 0,
    collisions: 0,
    reactionTimesMs: [],
    fixationTimesMs: [], // Eye first-fixation latency (ms)
    eyeSamples: 0,
    onRoadSamples: 0,
    eyesOpenSum: 0,
    perclosSum: 0,
    dwellStartMs: 0,
    dwellDurationsMs: [],
  };
}

function resetSimDriveLog() {
  simDriveLog = createEmptySimDriveLog();
}

function flushActiveDwell() {
  if (simDriveLog.dwellStartMs > 0) {
    const dur = performance.now() - simDriveLog.dwellStartMs;
    if (dur >= 120 && dur <= 30000) {
      simDriveLog.dwellDurationsMs.push(dur);
      if (simDriveLog.dwellDurationsMs.length > 60) simDriveLog.dwellDurationsMs.shift();
    }
    simDriveLog.dwellStartMs = 0;
  }
}

function averageOf(arr) {
  if (!arr || arr.length === 0) return null;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

/**
 * Single source of truth for Driving Score, Eye Focus Metrics, Viva Score,
 * Final Combined Score, and Pass / Borderline / Fail Thresholds.
 */
function computeAssessmentSnapshot() {
  const vivaSummary = indianTrafficRules.getScoreSummary();
  const videoSummary = getVideoTestSummary();
  const videoHistory = videoSummary.history || [];
  const allViolations = ruleEngine.getViolations ? ruleEngine.getViolations() : [];

  const redLightJumps = allViolations.filter((v) => v.type === 'RED_LIGHT_JUMP').length;
  const stopLineOverruns = allViolations.filter((v) => v.type === 'STOP_LINE_VIOLATION').length;
  const stopSignsIgnored = allViolations.filter((v) => v.type === 'STOP_SIGN_IGNORED').length;
  const giveWayIgnored = allViolations.filter((v) => v.type === 'GIVE_WAY_IGNORED').length;
  const speedingZoneCount = allViolations.filter((v) => v.type === 'SPEEDING_IN_ZONE' || v.type === 'SPEEDING').length;
  const zebraFailed = allViolations.filter((v) => v.type === 'ZEBRA_YIELD_FAILED').length;
  const wrongSideCount = allViolations.filter((v) => v.type === 'WRONG_SIDE_DRIVING').length;
  const seatbeltCount = allViolations.filter((v) => v.type === 'SEATBELT_VIOLATION').length;
  const gearCount = allViolations.filter((v) => v.type === 'GEAR_STALL_VIOLATION' || v.type === 'GEAR_OVERREV_VIOLATION').length;
  const collisionCount = Math.max(simDriveLog.collisions, allViolations.filter((v) => v.type === 'COLLISION').length);
  const hazardMissedCount = simDriveLog.hazardsMissed + videoHistory.filter((h) => !h.reactedInTime).length;
  const hazardHandledCount = simDriveLog.hazardsAvoided + videoHistory.filter((h) => h.reactedInTime).length;
  const totalHazardsFaced = hazardHandledCount + hazardMissedCount + collisionCount;

  // 1. PILLAR: Obeying Traffic Lights & Signs (25%)
  const signalPenalty = redLightJumps * 30 + stopLineOverruns * 15 + stopSignsIgnored * 22 + giveWayIgnored * 12;
  const signalScore = Math.max(0, Math.min(100, 100 - signalPenalty));

  // 2. PILLAR: Keeping Safe Speed (20%)
  const speedPenalty = speedingZoneCount * 15 + zebraFailed * 15;
  const speedScore = Math.max(0, Math.min(100, 100 - speedPenalty));

  // 3. PILLAR: Reacting to Road Hazards (25%)
  let hazardScore = 100;
  if (totalHazardsFaced > 0) {
    const safePct = (hazardHandledCount / totalHazardsFaced) * 100;
    const crashExtra = collisionCount * 18;
    const missExtra = hazardMissedCount * 8;
    hazardScore = Math.max(0, Math.min(100, Math.round(safePct * 0.65 + Math.max(0, 100 - crashExtra - missExtra) * 0.35)));
  }

  // 4. PILLAR: Eye Focus, Look Time & Alertness (20%)
  const onRoadPct = simDriveLog.eyeSamples > 0
    ? Math.round((simDriveLog.onRoadSamples / simDriveLog.eyeSamples) * 100)
    : 100;
  const avgEyesOpen = simDriveLog.eyeSamples > 0
    ? Math.round(simDriveLog.eyesOpenSum / simDriveLog.eyeSamples)
    : 100;
  const avgPerclos = simDriveLog.eyeSamples > 0
    ? Math.round(simDriveLog.perclosSum / simDriveLog.eyeSamples)
    : 0;
  const alertnessPct = Math.max(0, Math.min(100, Math.round(100 - avgPerclos * 1.6)));
  const avgFixationMs = averageOf(simDriveLog.fixationTimesMs);
  const avgDwellMs = averageOf(simDriveLog.dwellDurationsMs);

  // Convert fixation latency & dwell time to layman-friendly 0–100 scores
  // Ideal quick look/spot: <= 1.2s (1200ms). Ideal steady hold/dwell: >= 0.4s (400ms).
  const fixationScore = avgFixationMs === null
    ? onRoadPct
    : Math.max(30, Math.min(100, avgFixationMs <= 1200 ? 100 : Math.round(100 - (avgFixationMs - 1200) / 20)));
  const dwellScore = avgDwellMs === null
    ? onRoadPct
    : Math.max(35, Math.min(100, avgDwellMs >= 450 ? 100 : Math.round((avgDwellMs / 450) * 100)));
  const eyeScore = Math.max(0, Math.min(100, Math.round(
    onRoadPct * 0.45 + alertnessPct * 0.25 + fixationScore * 0.15 + dwellScore * 0.15
  )));

  // 5. PILLAR: Staying in Lane & Car Discipline (10%)
  const lanePenalty = wrongSideCount * 20 + seatbeltCount * 20 + gearCount * 10;
  const laneScore = Math.max(0, Math.min(100, 100 - lanePenalty));

  // Weighted Driving & Eye Score (0–100)
  const drivingScore = Math.round(
    signalScore * 0.25 +
    speedScore * 0.20 +
    hazardScore * 0.25 +
    eyeScore * 0.20 +
    laneScore * 0.10
  );

  // Combine all real reaction times (3D Sim + Video Mode)
  const videoReacts = videoHistory.filter((h) => h.reactedInTime && h.reactionMs).map((h) => h.reactionMs);
  const allReacts = [...simDriveLog.reactionTimesMs, ...videoReacts];
  const avgReactSec = allReacts.length > 0 ? (averageOf(allReacts) / 1000).toFixed(2) : null;

  // Build unified encounters list (3D Sim + Video Mode)
  const unifiedEncounters = [
    ...simDriveLog.encounters,
    ...videoHistory.map((h) => ({
      label: h.label,
      type: h.type || 'VEHICLE',
      category: 'VIDEO',
      passed: Boolean(h.reactedInTime),
      reactionMs: h.reactionMs || null,
      penaltyPoints: h.reactedInTime ? (h.quizCorrect ? 0 : 5) : 15,
      note: h.reactedInTime
        ? `Braked in ${(h.reactionMs / 1000).toFixed(2)}s · ${h.quizCorrect ? 'Good reason' : 'Wrong reason (-5 pts)'}`
        : 'Did not brake in time (-15 pts)',
    })),
  ];

  const totalSituations = unifiedEncounters.length;
  const totalHandled = unifiedEncounters.filter((e) => e.passed).length;
  const totalMissedOrHit = unifiedEncounters.filter((e) => !e.passed).length;

  const hasDriveData = totalSituations > 0 || allViolations.length > 0 || simDriveLog.signsObeyed > 0 || simDriveLog.hazardsAvoided > 0;
  const hasMinViva = vivaSummary.answered >= 5;
  const vivaPct = vivaSummary.answered > 0 ? vivaSummary.scorePct : 0;
  const allComplete = hasDriveData && hasMinViva;

  const finalScore = allComplete
    ? Math.round(drivingScore * 0.70 + vivaPct * 0.30)
    : (hasDriveData ? drivingScore : (vivaSummary.answered > 0 ? vivaPct : 0));

  // Clear Pass / Borderline / Fail Thresholds
  // PASS: Final >= 70, Driving >= 65, Viva >= 60% (min 5 Qs), 0 red-light jumps, <= 1 collision
  const drivePass = hasDriveData && drivingScore >= 65 && redLightJumps === 0 && collisionCount <= 1;
  const vivaPass = hasMinViva && vivaPct >= 60;
  const isEligible = allComplete && finalScore >= 70 && drivePass && vivaPass;
  const isBorderline = allComplete && !isEligible && finalScore >= 55 && redLightJumps === 0 && collisionCount <= 1;

  const pillars = [
    {
      name: 'Obeying Traffic Lights & Signs',
      weight: '25%',
      score: signalScore,
      desc: redLightJumps + stopLineOverruns + stopSignsIgnored + giveWayIgnored === 0
        ? `Great job — ${simDriveLog.signsObeyed > 0 ? `followed ${simDriveLog.signsObeyed} sign${simDriveLog.signsObeyed === 1 ? '' : 's'} properly` : 'no red light or sign mistakes yet'}.`
        : `${redLightJumps} red light skipped · ${stopLineOverruns} stop-line overrun · ${stopSignsIgnored} STOP ignored · ${giveWayIgnored} Give Way ignored.`,
    },
    {
      name: 'Keeping Safe Speed',
      weight: '20%',
      score: speedScore,
      desc: speedingZoneCount + zebraFailed === 0
        ? 'Kept safe speed across School Zone, Go Slow, and Zebra crossings.'
        : `${speedingZoneCount} speeding warning${speedingZoneCount === 1 ? '' : 's'} · ${zebraFailed} fast Zebra crossing pass${zebraFailed === 1 ? '' : 'es'}.`,
    },
    {
      name: 'Reacting to Road Hazards',
      weight: '25%',
      score: hazardScore,
      desc: totalHazardsFaced === 0
        ? 'Keep driving through hazards to measure your brake and steer reactions.'
        : `Handled ${hazardHandledCount} of ${totalHazardsFaced} hazard${totalHazardsFaced === 1 ? '' : 's'} safely · ${hazardMissedCount} missed · ${collisionCount} crash${collisionCount === 1 ? '' : 'es'}${avgReactSec ? ` · Avg response ${avgReactSec}s` : ''}.`,
    },
    {
      name: 'Eye Focus, Look Time & Alertness',
      weight: '20%',
      score: eyeScore,
      desc: `Eyes on road: ${onRoadPct}% · Alertness: ${alertnessPct}% · ${avgFixationMs !== null ? `Quick spot: ${(avgFixationMs / 1000).toFixed(2)}s` : 'Quick spot: ready'} · ${avgDwellMs !== null ? `Focus hold: ${(avgDwellMs / 1000).toFixed(2)}s` : 'Focus hold: steady'}.`,
    },
    {
      name: 'Staying in Lane & Seatbelt',
      weight: '10%',
      score: laneScore,
      desc: wrongSideCount + seatbeltCount + gearCount === 0
        ? 'Stayed safely in the left lane with seatbelt fastened and smooth control.'
        : `${wrongSideCount} wrong-side · ${seatbeltCount} seatbelt off · ${gearCount} gear stall/over-rev.`,
    },
  ];

  return {
    vivaSummary,
    vivaPct,
    hasMinViva,
    hasDriveData,
    allComplete,
    drivingScore,
    finalScore,
    drivePass,
    vivaPass,
    isEligible,
    isBorderline,
    redLightJumps,
    collisionCount,
    hazardMissedCount,
    hazardHandledCount,
    totalSituations,
    totalHandled,
    totalMissedOrHit,
    avgReactSec,
    onRoadPct,
    avgEyesOpen,
    alertnessPct,
    avgFixationMs,
    avgDwellMs,
    pillars,
    unifiedEncounters,
    allViolations,
  };
}

/**
 * Initializes the GazeDrive AI UI layout matching the reference image.
 */
export function init() {
  const body = document.body;

  body.innerHTML = `
    <!-- 1. OPENING COVER / HERO WELCOME PAGE (Only this is visible on entry) -->
    <div id="cover-page" class="cover-page">
      <div class="cover-bg-grid" aria-hidden="true"></div>
      <div class="cover-shell">
        <header class="cover-topbar">
          <div class="cover-brand">
            <div class="welcome-mark">
              <svg viewBox="0 0 32 32" width="22" height="22">
                <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
                <circle cx="16" cy="16" r="4.5" fill="#14b8a6"/>
                <circle cx="16" cy="16" r="2" fill="#090b0f"/>
              </svg>
            </div>
            <span class="cover-brand-name">GazeDrive AI</span>
          </div>
          <span class="cover-standard-tag">IRC:67 · MVA 2019 · Left-Hand Traffic</span>
        </header>

        <main class="cover-hero">
          <div class="cover-kicker">
            <span class="cover-kicker-dot"></span>
            Automated Driving License Assessment
          </div>
          <h1 class="cover-headline">Prove your readiness<br />for the road.</h1>
          <p class="cover-desc">
            A calm, focused licensing exam combining front-dashcam hazard perception,
            live iris gaze tracking, and RTO-standard traffic rules evaluation.
          </p>

          <div class="cover-cta-row">
            <button id="btn-cover-start" class="cover-start-btn" type="button">Get Started →</button>
            <span class="cover-meta-hint">Approx. 6–8 min · Webcam recommended</span>
          </div>
        </main>
      </div>
    </div>

    <!-- 2. INSTRUCTIONS & KEYBOARD SHORTCUTS PAGE -->
    <div id="landing-page" class="landing-page" style="display: none;">
      <div class="landing-container">
        <div class="landing-brand">
          <div class="welcome-mark">
            <svg viewBox="0 0 32 32" width="24" height="24">
              <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
              <circle cx="16" cy="16" r="4.5" fill="#14b8a6"/>
              <circle cx="16" cy="16" r="2" fill="#090b0f"/>
            </svg>
          </div>
          <div>
            <h1 class="landing-title">GazeDrive AI</h1>
            <p class="landing-subtitle">Driving License Hazard Perception &amp; Eye-Tracking Assessment</p>
          </div>
        </div>

        <div class="landing-grid">
          <section class="landing-panel">
            <h2 class="landing-section-title">Instructions</h2>
            <ol class="landing-steps">
              <li><strong>Keep your face visible:</strong> Allow webcam access so MediaPipe Iris can monitor eye openness, drowsiness, and road gaze. Closing or hiding your eyes automatically pauses the test.</li>
              <li><strong>Stay focused on the front dashcam road view:</strong> Watch carefully for traffic lights, road signs, potholes, pedestrians, zebra crossings, and braking vehicles.</li>
              <li><strong>React to hazards immediately:</strong> Press <kbd>Space</kbd> or <kbd>S</kbd> when a hazard warning banner appears. The video pauses and asks <em>why</em> you stopped (IRC:67 / MVA 2019).</li>
              <li><strong>Complete the test &amp; Viva:</strong> Answer the contextual quiz questions and Traffic Rules Viva. A score of <strong>75% or above</strong> qualifies.</li>
            </ol>
            <div class="landing-note">
              Tip: You can also upload any custom front-dashcam clip (<code>.mp4</code> / <code>.webm</code>) for school zone boards or zebra crossings directly on the test page.
            </div>
          </section>

          <section class="landing-panel">
            <h2 class="landing-section-title">Keyboard Shortcuts</h2>
            <div class="landing-keys">
              <div class="lk-row"><span><kbd>W</kbd> <kbd>↑</kbd></span><span>Accelerate</span></div>
              <div class="lk-row"><span><kbd>S</kbd> <kbd>↓</kbd></span><span>Brake / Slow down</span></div>
              <div class="lk-row"><span><kbd>Space</kbd></span><span>Emergency stop / React</span></div>
              <div class="lk-row"><span><kbd>A</kbd> <kbd>←</kbd> / <kbd>D</kbd> <kbd>→</kbd></span><span>Steer left / right</span></div>
              <div class="lk-row"><span><kbd>E</kbd> / <kbd>Q</kbd></span><span>Upshift / Downshift</span></div>
              <div class="lk-row"><span><kbd>B</kbd></span><span>Toggle seatbelt</span></div>
              <div class="lk-row"><span><kbd>V</kbd></span><span>Cockpit / Chase camera</span></div>
              <div class="lk-row"><span><kbd>M</kbd></span><span>Voice alerts on / off</span></div>
              <div class="lk-row"><span><kbd>C</kbd></span><span>Resume after eye pause</span></div>
              <div class="lk-row"><span><kbd>R</kbd></span><span>Reset vehicle</span></div>
              <div class="lk-row"><span><kbd>X</kbd></span><span>Export CSV / JSON</span></div>
            </div>
          </section>
        </div>

        <div class="landing-actions">
          <div class="landing-actions-left">
            <button id="btn-landing-back" class="landing-back-btn" type="button">← Back</button>
            <span class="landing-badge">Left-Hand Traffic · IRC:67 / MVA 2019</span>
          </div>
          <button id="btn-landing-proceed" class="landing-proceed-btn">Yes, I understand and proceed →</button>
        </div>
      </div>
    </div>

    <div id="gazedrive-app" class="gazedrive-theme clean-exam-mode" style="display: none;">
      <!-- =========================================================================
           TOP MASTER HEADER
           ========================================================================= -->
      <header class="app-header">
        <div class="header-brand">
          <div class="brand-eye-icon">
            <svg viewBox="0 0 32 32" class="eye-svg">
              <ellipse cx="16" cy="16" rx="14" ry="9" fill="none" stroke="#00d2b4" stroke-width="2.4"/>
              <circle cx="16" cy="16" r="5" fill="#00d2b4"/>
              <circle cx="16" cy="16" r="2.2" fill="#0b0f19"/>
            </svg>
          </div>
          <div class="brand-titles">
            <h1 class="brand-title">GazeDrive AI</h1>
            <span class="brand-subtitle">Safer Drivers · Smarter Roads</span>
          </div>
        </div>

        <!-- TOP STAT METRIC CARDS -->
        <div class="header-metrics-group">
          <!-- 1. SPEED -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12 L16 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">SPEED</span>
              <div class="metric-stat-row">
                <span id="hdr-speed-val" class="metric-big-num">0</span>
                <span class="metric-unit">km/h</span>
              </div>
            </div>
          </div>

          <!-- 2. GEAR -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">GEAR</span>
              <div class="metric-stat-row">
                <span id="hdr-gear-val" class="metric-big-num">D</span>
                <span id="hdr-gear-label" class="metric-unit">Drive</span>
              </div>
            </div>
          </div>

          <!-- 3. DISTANCE TO HAZARD -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><path d="M4 20 L9 4 M20 20 L15 4 M12 7 L12 9 M12 13 L12 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">DISTANCE TO HAZARD</span>
              <div class="metric-stat-row">
                <span id="hdr-dist-hazard" class="metric-big-num">28</span>
                <span class="metric-unit">m</span>
              </div>
            </div>
          </div>

          <!-- 4. DRIVING TIME -->
          <div class="top-metric-card">
            <div class="metric-icon-wrap">
              <svg viewBox="0 0 24 24" class="hdr-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="12 7 12 12 15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">DRIVING TIME</span>
              <div class="metric-stat-row">
                <span id="hdr-driving-time" class="metric-big-num">02:34</span>
              </div>
            </div>
          </div>

          <!-- 5. ACTIVE SPEED ZONE & REGULATION -->
          <div class="top-metric-card" id="hdr-zone-card" title="Active Road Regulation & Speed Zone">
            <div class="metric-details">
              <span class="metric-heading" id="hdr-zone-title">LIMIT</span>
              <div class="metric-stat-row">
                <span id="hdr-zone-icon" style="display:none;"></span>
                <span id="hdr-zone-limit-val" class="metric-big-num">50</span>
                <span class="metric-unit">km/h</span>
              </div>
            </div>
            <div id="hdr-zone-badge" class="score-verdict-badge good">Urban</div>
          </div>

          <!-- 6. TEST SCORE RING -->
          <div class="top-metric-card score-card" id="btn-open-scorecard" title="Click to open Full RTO / DMV Scorecard">
            <div class="score-ring-wrap">
              <svg class="score-ring-svg" viewBox="0 0 44 44">
                <circle class="ring-bg" cx="22" cy="22" r="18" />
                <circle id="score-ring-progress" class="ring-fg" cx="22" cy="22" r="18" stroke-dasharray="113.1" stroke-dashoffset="27.1" />
              </svg>
            </div>
            <div class="metric-details">
              <span class="metric-heading">TEST SCORE</span>
              <div class="metric-stat-row">
                <span id="hdr-score-num" class="metric-big-num">76</span>
                <span class="metric-unit">/ 100</span>
              </div>
            </div>
            <div class="score-verdict-badge good" id="hdr-score-verdict">Good</div>
          </div>
        </div>

        <!-- HEADER RIGHT PROFILE & STATUS -->
        <div class="header-right-meta">
          <div id="hdr-system-status-pill" class="status-pill-green">
            <span class="pulse-dot"></span>
            <span id="hdr-system-status-text">System Active</span>
          </div>
          <div id="hdr-live-clock" class="hdr-datetime">Apr 26, 2026 04:32 PM</div>
          <button id="btn-hdr-guide" class="hdr-guide-btn" title="Open User Manual & Controls">Guide</button>
          <button id="btn-hdr-settings" class="hdr-icon-btn" title="Simulation Settings">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>
          </button>
          <div class="hdr-user-avatar" title="Driver Profile: Active Candidate #402">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Avatar"/>
          </div>
        </div>
      </header>

      <!-- =========================================================================
           APP BODY: LEFT NAV + CENTER VIEWS + RIGHT SIDEBAR
           ========================================================================= -->
      <div class="app-body-layout">
        <!-- 1. LEFT NAVIGATION SIDEBAR -->
        <aside class="app-left-nav">
          <div class="nav-section-label">Workspace</div>
          <nav class="nav-menu">
            <button class="nav-btn active" data-tab="dashboard"><span class="nav-glyph">▪</span> Overview</button>
            <button class="nav-btn" data-tab="mamba"><span class="nav-glyph">◦</span> Vision Mamba</button>
            <button class="nav-btn" data-tab="guide"><span class="nav-glyph">◦</span> User Manual</button>
            <button class="nav-btn" data-tab="settings"><span class="nav-glyph">◦</span> Settings</button>
          </nav>

          <div class="nav-scorecard-divider"></div>
          <button class="nav-scorecard-cta" data-tab="analytics" id="nav-scorecard-cta" title="View Final License Scorecard &amp; Eligibility">
            <div class="nsc-top">
              <span class="nsc-label">Final Scorecard</span>
              <span id="nav-scorecard-badge" class="nsc-badge locked">Locked</span>
            </div>
            <span class="nsc-sub">Eligibility &amp; full report</span>
          </button>

          <div class="left-status-footer">
            <div class="status-indicator-row">
              <span class="status-dot green"></span>
              <span id="lbl-camera-connected">Camera Connected</span>
            </div>
            <div class="status-indicator-row">
              <span class="status-dot cyan"></span>
              <span id="lbl-processing-state">Pipeline Ready</span>
            </div>
          </div>
        </aside>

        <!-- 2. CENTER CONTENT WORKSPACE -->
        <main class="app-center-workspace">
          <!-- TOP: ROAD VIEW (FRONT CAMERA) -->
          <section class="card-road-view" id="panel-road-view">
            <div class="card-view-header">
              <div class="view-title-tag">
                <span id="road-view-title">Road View</span>
              </div>
              <div class="view-header-actions">
                <input type="file" id="dashcam-file-input" accept="video/*" style="display: none;" />
                <div class="header-seg-group">
                  <button id="btn-toggle-carla-mode" class="cam-toggle-btn carla-mode-btn" title="Connect to live CARLA / Unreal Engine simulator">CARLA</button>
                  <button id="btn-toggle-dashcam-mode" class="cam-toggle-btn dashcam-upload-btn" title="Switch between Real Dashcam Video and Interactive 3D Sim">Real Video</button>
                </div>
                <button id="btn-toggle-voice" class="cam-toggle-btn" title="Toggle spoken navigation alerts [M]">Voice On</button>
                <button id="btn-toggle-boxes" class="cam-toggle-btn" title="Toggle obstacle bounding boxes">Boxes Off</button>
                <button id="btn-toggle-camera-view" class="cam-toggle-btn" title="Toggle Cockpit / Chase Camera [V]">Cockpit [V]</button>
                <div class="view-live-badge"><span class="live-dot"></span> LIVE</div>
              </div>
            </div>

            <div class="road-view-stage">
              <!-- Three.js 3D Simulation Canvas Container (Graded to dashcam look) -->
              <div id="canvas-container" class="dashcam-graded"></div>

              <!-- Real Dashcam Video Player Layer (Hidden until user loads video) -->
              <video id="real-dashcam-video" playsinline muted loop style="display: none;"></video>

              <!-- Live CARLA / Unreal Engine Video Stream Canvas -->
              <canvas id="carla-stream-canvas" style="display: none;"></canvas>

              <!-- CARLA Connection Standby Overlay -->
              <div id="carla-connect-overlay" class="carla-connect-overlay" style="display: none;">
                <div class="carla-panel">
                  <div class="carla-panel-title">CARLA / Unreal Engine Stream</div>
                  <div class="carla-status-line">
                    <span id="carla-status-dot" class="carla-dot connecting"></span>
                    <span id="carla-status-text">Waiting for CARLA bridge…</span>
                  </div>
                  <div class="carla-steps">
                    <div class="carla-step"><span>1</span> Start CARLA on GPU PC: <code>CarlaUE4.exe -quality-level=Low</code></div>
                    <div class="carla-step"><span>2</span> Start Bridge in terminal: <code>python carla_bridge.py</code></div>
                    <div class="carla-step"><span>3</span> Drive with <strong>W / A / S / D</strong> — real physics, real turns &amp; photorealism!</div>
                  </div>
                  <div class="carla-panel-actions">
                    <button id="btn-carla-reconnect" class="action-btn-teal">↻ Reconnect</button>
                    <button id="btn-carla-fallback-3d" class="fc-btn">🛣️ Interactive 3D Sim</button>
                    <button id="btn-carla-fallback-vid" class="fc-btn">🎬 Real Video</button>
                  </div>
                  <div class="carla-note">Full Windows setup guide saved in <strong>CARLA_SETUP.md</strong></div>
                </div>
              </div>

              <!-- CARLA Live Control Bar (visible when CARLA mode active) -->
              <div id="carla-controls-bar" class="dashcam-video-controls carla-controls-bar" style="display: none;">
                <span id="carla-fps-pill" class="carla-fps-pill">0 FPS</span>
                <span id="carla-meta-label" class="dc-file-name">CARLA Standby</span>
                <div class="dc-speed-group">
                  <button class="carla-weather-btn active" data-weather="ClearNoon">Noon</button>
                  <button class="carla-weather-btn" data-weather="CloudySunset">Sunset</button>
                  <button class="carla-weather-btn" data-weather="WetCloudySunset">Wet</button>
                  <button class="carla-weather-btn" data-weather="HardRainNoon">Rain</button>
                </div>
                <button id="btn-carla-autopilot" class="dc-ctrl-btn">🤖 Auto</button>
                <button id="btn-carla-cam" class="dc-ctrl-btn">🎥 Chase</button>
                <button id="btn-carla-reset" class="dc-ctrl-btn">↺ Reset</button>
              </div>

              <!-- Subtle Optical Dashcam Vignette + Realistic Hood / Windshield Trim + REC Telemetry Stamp -->
              <div class="dashcam-optics-layer">
                <div class="sim-windshield-trim" aria-hidden="true">
                  <div class="sim-pillar sim-pillar-left"></div>
                  <div class="sim-pillar sim-pillar-right"></div>
                  <div class="sim-dash-lip"></div>
                </div>
                <div class="dashcam-stamp-row">
                  <span class="dc-rec"><span class="dc-rec-dot"></span> REC</span>
                  <span id="dc-res-label">1080P · 60FPS</span>
                  <span class="dc-sep">|</span>
                  <span id="dc-timestamp">2026-12-25 12:00:00</span>
                  <span class="dc-sep">|</span>
                  <span id="dc-speed-stamp">0 KM/H</span>
                  <span class="dc-sep">|</span>
                  <span>BLR 12.97°N 77.59°E</span>
                </div>
                <div class="dashcam-drop-hint">Drop any real .mp4 / .webm dashcam video here</div>
              </div>

              <!-- Inline 9-Point Gaze Calibration Overlay (matches EXACT video box dimensions!) -->
              <div id="inline-calib-overlay" class="inline-calib-overlay" style="display: none;">
                <div class="inline-calib-top">
                  <div>
                    <div class="inline-calib-title">9-Point Gaze Calibration</div>
                    <div class="inline-calib-sub">Look directly at the glowing dot, then click it or press <kbd>Space</kbd></div>
                  </div>
                  <div class="inline-calib-right">
                    <span id="inline-calib-step" class="inline-calib-step">Point 1 / 9</span>
                    <button id="btn-inline-calib-skip" class="inline-calib-skip">Skip</button>
                  </div>
                </div>
                <div id="inline-calib-stage" class="inline-calib-stage"></div>
                <div class="inline-calib-bottom">
                  <span id="inline-calib-hint">Keep your head steady and face the webcam</span>
                </div>
              </div>

              <!-- Spoiler-Free Scenario Transition Card ("Scenario 2 of 8") -->
              <div id="scenario-intro-overlay" class="scenario-intro-overlay" style="display: none;">
                <div class="sio-card">
                  <div class="sio-kicker">DRIVING ASSESSMENT</div>
                  <div id="sio-title" class="sio-title">Scenario 1 of 8</div>
                  <div id="sio-sub" class="sio-sub">Observe the road ahead and respond naturally. Hold [W / ↑] to drive.</div>
                </div>
              </div>

              <!-- Real Dashcam Video Reaction Window Banner (observation only, no answer hint) -->
              <div id="video-reaction-banner" class="video-reaction-banner" style="display: none;">
                <div class="vr-banner-top">
                  <span class="vr-dot"></span>
                  <span id="vr-banner-text">Road hazard ahead</span>
                </div>
                <div class="vr-banner-track"><div id="vr-banner-bar" class="vr-banner-bar"></div></div>
              </div>

              <!-- Clean Spoiler-Free Exam Bar (NO hazard/clip names shown!) -->
              <div id="dashcam-video-controls" class="dashcam-video-controls dashcam-playlist-bar" style="display: none;">
                <span id="dc-clip-counter" class="dc-clip-counter">Scenario 1 of 8</span>
                <button id="btn-vid-playpause" class="dc-ctrl-btn" title="Pause / Resume">⏸</button>
                <span id="dashcam-file-name" class="dc-file-name" style="display:none;">Scenario 1</span>
                <button id="btn-vid-test-toggle" class="dc-ctrl-btn dc-test-active" title="Toggle auto stop-and-quiz license test">Test ON</button>
                <button id="btn-vid-trigger-quiz" class="dc-ctrl-btn" title="Trigger scenario check">Check</button>
                <span id="dc-test-stats" class="dc-test-stats">Test 0/0</span>
                <button id="btn-vid-change" class="dc-ctrl-btn" title="Upload custom dashcam clip">Upload</button>
              </div>

              <!-- Live AI Hazard Detection Overlay Canvas (MediaPipe / COCO-SSD / ADAS) -->
              <canvas id="road-ai-overlay-canvas"></canvas>

              <!-- Dynamic Hazard Alert Banner at Bottom -->
              <div id="road-hazard-alert-banner" class="road-hazard-banner" style="display: none;">
                <span class="alert-icon">⚠️</span> HAZARD DETECTED
              </div>

              <!-- Live Violation Toast (legacy hidden slot) -->
              <div id="live-violation-toast" class="live-violation-toast" style="display: none;"></div>

              <!-- Subtle Game-Style Score Deduction & Reaction Feedback Stack -->
              <div id="game-score-feed" class="game-score-feed" aria-live="polite"></div>

              <!-- Dynamic Eye Visibility / Closure Pause Alert Overlay -->
              <div id="eye-pause-overlay" class="eye-pause-overlay" style="display: none;">
                <div class="eye-pause-card">
                  <div class="eye-pause-icon-ring">
                    <span class="eye-pause-icon">👁️🚫</span>
                  </div>
                  <h2 id="eye-pause-title" class="eye-pause-title">EYES NOT VISIBLE · SIMULATION PAUSED</h2>
                  <p id="eye-pause-desc" class="eye-pause-desc">
                    Safety system requires continuous driver eye contact. Face the camera and keep eyes open to resume driving.
                  </p>
                  <div class="eye-pause-badges">
                    <div class="eye-pause-pill danger" id="eye-pause-state-pill">
                      <span class="pulse-dot red"></span>
                      <span id="eye-pause-state-text">Driver Eyes Obscured / Closed</span>
                    </div>
                    <div class="eye-pause-pill" id="eye-pause-timer-pill">
                      Paused: <span id="eye-pause-timer-val">0.0s</span>
                    </div>
                  </div>
                  <div class="eye-pause-helper-row">
                    <span class="helper-sub">💡 Press <strong>[C]</strong> to open eyes or look at camera</span>
                    <button id="btn-quick-resume-eyes" class="quick-resume-btn">Open Eyes & Resume ➔</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- BOTTOM: CABIN VIEW (DRIVER CAMERA) + GAZE & ATTENTION -->
          <div class="center-bottom-row">
            <!-- CABIN VIEW (DRIVER CAMERA) -->
            <section class="card-cabin-view">
              <div class="card-view-header">
                <div class="view-title-tag">
                  <span>Driver Camera</span>
                </div>
                <div class="view-live-badge"><span class="live-dot"></span> LIVE</div>
              </div>

              <div class="cabin-view-stage">
                <img id="cabin-driver-fallback-img" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80" alt="Driver Camera" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%;" />
                <video id="cabin-webcam-video" autoplay playsinline muted style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); display: none;"></video>
                <canvas id="cabin-mesh-overlay-canvas" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5;"></canvas>

                <div class="cabin-controls-bar">
                  <button id="btn-cabin-toggle-camera" class="cam-toggle-btn" title="Toggle Live Webcam / Demo Feed">
                    <span id="lbl-webcam-toggle">Webcam</span>
                  </button>
                  <button id="btn-cabin-cycle-pose" class="cam-toggle-btn pose-cycle-btn" title="Cycle Driver Attention Pose">
                    <span id="lbl-current-pose">Road Ahead</span>
                  </button>
                  <button id="btn-cabin-calibrate-gaze" class="cam-toggle-btn calib-btn" title="Run 9-Point Screen Gaze Calibration">
                    <span id="lbl-calibration-status">Calibrate</span>
                  </button>
                  <button id="btn-cabin-simulate-eyes" class="cam-toggle-btn eye-test-btn" title="Test Eyes Closed or Hidden">
                    <span id="lbl-simulate-eyes">Eyes: Open</span>
                  </button>
                </div>
              </div>
            </section>

            <!-- GAZE & ATTENTION -->
            <section class="card-gaze-attention">
              <div class="card-view-header">
                <div class="view-title-tag">
                  <span>Attention Telemetry</span>
                </div>
                <span class="header-meta-sub">MediaPipe Iris</span>
              </div>

              <div class="gaze-attention-body">
                <!-- Big Hero Focus Indicator -->
                <div class="gaze-focus-hero">
                  <div class="gaze-focus-eye-circle">
                    <svg viewBox="0 0 36 36" class="hero-eye-svg">
                      <ellipse cx="18" cy="18" rx="14" ry="9" fill="none" stroke="#00d2b4" stroke-width="2.5"/>
                      <circle id="hero-eye-pupil" cx="18" cy="18" r="5" fill="#00d2b4"/>
                    </svg>
                  </div>
                  <div class="gaze-focus-labels">
                    <span class="gaze-focus-sub">Gaze Focus Zone</span>
                    <span id="lbl-gaze-focus-target" class="gaze-focus-main">Road Ahead</span>
                    <span id="badge-gaze-status" class="status-pill-small good">Good</span>
                  </div>
                </div>

                <!-- Attention Checklist -->
                <div class="attention-metrics-list">
                  <div class="attn-row">
                    <span class="attn-label">Eyes Open</span>
                    <span id="val-eyes-open" class="attn-value green">100% · EAR 0.32</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Head Pose</span>
                    <span id="val-head-pose" class="attn-value cyan">Center (0°, 0°)</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Drowsiness</span>
                    <span id="val-drowsiness" class="attn-value green">Low (PERCLOS 0%)</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Distraction</span>
                    <span id="val-distraction" class="attn-value green">Low</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Iris Vector</span>
                    <span id="val-iris-vector" class="attn-value cyan">dx: 0.00, dy: 0.00</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Blink Rate</span>
                    <span id="val-blink-rate" class="attn-value green">16 BPM</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">Vim-SS2D</span>
                    <span id="val-mamba-align" class="attn-value cyan">91.4%</span>
                  </div>
                  <div class="attn-row">
                    <span class="attn-label">SSM Norm</span>
                    <span id="val-mamba-norm" class="attn-value green">1.84</span>
                  </div>
                </div>

                <!-- Vision Mamba Neural Inspector Trigger -->
                <button id="btn-open-mamba-modal" class="mamba-launch-btn" title="Inspect Vision Mamba State-Space Neural Network">
                  Inspect Vision Mamba (SS2D) →
                </button>

                <!-- Gaze Tracking Sparkline Chart -->
                <div class="gaze-chart-wrap">
                  <div class="gaze-chart-title-row">
                    <span>Gaze Tracking</span>
                    <span class="chart-sub">(Last 10s)</span>
                  </div>
                  <canvas id="gaze-history-sparkline" width="320" height="48"></canvas>
                  <div class="chart-time-ticks">
                    <span>-10s</span>
                    <span>-8s</span>
                    <span>-6s</span>
                    <span>-4s</span>
                    <span>-2s</span>
                    <span>0s</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        <!-- 3. RIGHT SIDEBAR: LIVE EYES + COMPACT STATS (clean exam mode) -->
        <aside class="app-right-sidebar">
          <!-- CLEAN EXAM SLOT: Live Eyes Camera + Compact Stats right below -->
          <section class="exam-eyes-panel" id="exam-eyes-panel">
            <div class="card-view-header">
              <div class="view-title-tag"><span>Live Eyes</span></div>
              <div class="view-live-badge"><span class="live-dot"></span> LIVE</div>
            </div>
            <div id="exam-eyes-mount" class="exam-eyes-mount"></div>
          </section>

          <section class="exam-stats-panel" id="exam-stats-panel">
            <div class="card-view-header">
              <div class="view-title-tag"><span>Live Stats</span></div>
              <span id="stat-time" class="header-meta-sub">00:00</span>
            </div>
            <div class="exam-stats-grid">
              <div class="es-tile">
                <span class="es-label">Speed</span>
                <span class="es-val"><strong id="stat-speed">0</strong> <small>km/h</small></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Gear</span>
                <span class="es-val"><strong id="stat-gear">1</strong></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Cars Passed</span>
                <span class="es-val"><strong id="stat-cars-passed">0</strong></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Hits / Errors</span>
                <span class="es-val danger"><strong id="stat-hits">0</strong></span>
              </div>
              <div class="es-tile es-tile-score" id="es-tile-score">
                <span class="es-label">Score</span>
                <span class="es-val accent"><strong id="stat-score">100</strong> <small>/100</small></span>
                <span id="stat-score-delta" class="score-delta-pop"></span>
              </div>
              <div class="es-tile">
                <span class="es-label">Eyes Open</span>
                <span class="es-val"><strong id="stat-eyes-pct">100%</strong></span>
              </div>
              <div class="es-tile wide">
                <span class="es-label">Gaze Focus</span>
                <span class="es-val" id="stat-gaze">Road Ahead</span>
              </div>
            </div>
          </section>

          <!-- 1. HAZARD DETECTION -->
          <section class="side-card hazard-detection-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>Active Hazards</span>
              </div>
              <button class="card-link-btn" id="btn-view-all-hazards">View All →</button>
            </div>

            <div id="hazard-list-container" class="hazard-items-list">
              <div class="hazard-list-item">
                <span class="item-icon car">🚗</span>
                <div class="item-info">
                  <span class="item-name">Vehicle Detected (front)</span>
                </div>
                <span class="item-dist danger">22 m</span>
                <span class="item-time">Now</span>
              </div>
              <div class="hazard-list-item">
                <span class="item-icon ped">🚶</span>
                <div class="item-info">
                  <span class="item-name">Pedestrian Detected (right)</span>
                </div>
                <span class="item-dist warning">36 m</span>
                <span class="item-time">2s ago</span>
              </div>
              <div class="hazard-list-item">
                <span class="item-icon lane">🛣️</span>
                <div class="item-info">
                  <span class="item-name">Lane Deviation</span>
                </div>
                <span class="item-dist muted">-</span>
                <span class="item-time">5s ago</span>
              </div>
              <div class="hazard-list-item">
                <span class="item-icon speed">🛑</span>
                <div class="item-info">
                  <span class="item-name">Speed Limit Exceeded</span>
                </div>
                <span class="item-dist danger">52 / 40 km/h</span>
                <span class="item-time">7s ago</span>
              </div>
            </div>
          </section>

          <!-- 2. VEHICLE DYNAMICS & CONTROLS -->
          <section class="side-card dynamics-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>Vehicle Dynamics</span>
              </div>
            </div>

            <!-- 3 Circular Gauges: Speed, RPM, Acceleration -->
            <div class="circular-gauges-row">
              <!-- Speed Gauge -->
              <div class="mini-arc-gauge">
                <svg viewBox="0 0 80 50" class="arc-svg">
                  <path d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" stroke-linecap="round"/>
                  <path id="gauge-arc-speed" d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="#00d2b4" stroke-width="6" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="40"/>
                </svg>
                <div class="arc-stat-center">
                  <span id="arc-speed-val" class="arc-val">52</span>
                  <span class="arc-unit">km/h</span>
                </div>
                <span class="arc-label">Speed</span>
              </div>

              <!-- RPM Gauge -->
              <div class="mini-arc-gauge">
                <svg viewBox="0 0 80 50" class="arc-svg">
                  <path d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" stroke-linecap="round"/>
                  <path id="gauge-arc-rpm" d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="#00d2b4" stroke-width="6" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="35"/>
                </svg>
                <div class="arc-stat-center">
                  <span id="arc-rpm-val" class="arc-val">2200</span>
                  <span class="arc-unit">RPM</span>
                </div>
                <span class="arc-label">Engine RPM</span>
              </div>

              <!-- Acceleration Gauge -->
              <div class="mini-arc-gauge">
                <svg viewBox="0 0 80 50" class="arc-svg">
                  <path d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6" stroke-linecap="round"/>
                  <path id="gauge-arc-accel" d="M 12 45 A 30 30 0 0 1 68 45" fill="none" stroke="#00d2b4" stroke-width="6" stroke-linecap="round" stroke-dasharray="88" stroke-dashoffset="50"/>
                </svg>
                <div class="arc-stat-center">
                  <span id="arc-accel-val" class="arc-val">14</span>
                  <span class="arc-unit">m/s²</span>
                </div>
                <span class="arc-label">Acceleration</span>
              </div>
            </div>

            <!-- Manual Control & D-Pad Row -->
            <div class="manual-controls-subpanel">
              <div class="manual-toggle-row">
                <span>Controls</span>
                <button id="btn-seatbelt-toggle" class="seatbelt-pill fastened" title="Toggle Seatbelt [B]">Belt ON [B]</button>
                <label class="switch" title="Manual Control">
                  <input type="checkbox" id="chk-manual-control" checked>
                  <span class="slider round"></span>
                </label>
              </div>

              <div class="dpad-buttons-row">
                <button id="ctrl-btn-left" class="dpad-btn" title="Steer Left [A / ←]">←</button>
                <button id="ctrl-btn-up" class="dpad-btn" title="Accelerate [W / ↑]">↑</button>
                <button id="ctrl-btn-down" class="dpad-btn" title="Brake / Slow [S / ↓]">↓</button>
                <button id="ctrl-btn-right" class="dpad-btn" title="Steer Right [D / →]">→</button>
                <button id="ctrl-btn-brake" class="dpad-btn brake-btn" title="Stop [Space]">Brake</button>
                <button id="ctrl-btn-auto" class="dpad-btn auto-btn" title="Toggle Cruise Control (45 km/h)">Auto</button>
              </div>
            </div>
          </section>

          <!-- 3. RECENT EVENTS -->
          <section class="side-card recent-events-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>Event Log</span>
              </div>
              <button class="card-link-btn" id="btn-view-all-events">View All →</button>
            </div>

            <div id="recent-events-list" class="recent-events-list">
              <div class="event-item">
                <span class="event-time">04:32</span>
                <span class="event-icon ped">🚶</span>
                <span class="event-desc">Pedestrian detected (right)</span>
                <span class="event-badge high">High</span>
              </div>
              <div class="event-item">
                <span class="event-time">04:28</span>
                <span class="event-icon lane">🛣️</span>
                <span class="event-desc">Lane deviation (mild)</span>
                <span class="event-badge medium">Medium</span>
              </div>
              <div class="event-item">
                <span class="event-time">04:21</span>
                <span class="event-icon speed">⚠️</span>
                <span class="event-desc">Speed limit: 60 km/h</span>
                <span class="event-badge info">Info</span>
              </div>
              <div class="event-item">
                <span class="event-time">04:12</span>
                <span class="event-icon car">🚗</span>
                <span class="event-desc">Vehicle detected (22 m)</span>
                <span class="event-badge info">Info</span>
              </div>
            </div>
          </section>

          <!-- ESP32 HAPTIC FEEDBACK MONITOR -->
          <section class="side-card esp32-haptic-card">
            <div class="side-card-header">
              <div class="side-card-title">
                <span>ESP32 Haptics</span>
              </div>
              <button class="card-link-btn" id="btn-esp32-connect">Connect USB</button>
            </div>

            <div class="esp32-body">
              <div class="esp32-status-banner">
                <div class="esp32-port-pill" id="esp32-port-pill">
                  <span class="status-dot green" id="esp32-dot"></span>
                  <span id="esp32-mode-label">Virtual ESP32 Simulator</span>
                </div>
                <div class="esp32-duty-badge">
                  Duty: <strong id="esp32-duty-val">0%</strong>
                </div>
              </div>

              <!-- Haptic Motor Vibration Visualizer -->
              <div class="esp32-motor-meter-row">
                <div class="motor-unit-box" id="esp32-motor-box">
                  <div class="motor-icon-ring" id="esp32-motor-ring">
                    <span>⚡</span>
                  </div>
                  <div class="motor-meta">
                    <span class="motor-title">ERM / LRA Actuator</span>
                    <span class="motor-cmd" id="esp32-last-cmd">IDLE (0 PWM)</span>
                  </div>
                </div>
                <button id="btn-esp32-test-pulse" class="haptic-test-btn" title="Send Test Haptic Pulse">Test Pulse</button>
              </div>

              <!-- Real-time Serial Packet Log -->
              <div class="esp32-serial-log" id="esp32-serial-log">
                <div class="serial-log-line init">> Serial initialized @ 115200 baud</div>
                <div class="serial-log-line ready">> Ready for Gaze-Hazard sync</div>
              </div>
            </div>
          </section>
        </aside>
      </div>

      <!-- =========================================================================
           MASTER BOTTOM FOOTER BAR
           ========================================================================= -->
      <footer class="app-bottom-footer">
        <div class="footer-left-progress">
          <div class="footer-steering-icon">
            <svg viewBox="0 0 24 24" class="ft-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/><line x1="12" y1="3" x2="12" y2="9" stroke="currentColor" stroke-width="2"/><line x1="3" y1="12" x2="9" y2="12" stroke="currentColor" stroke-width="2"/><line x1="15" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="2"/></svg>
          </div>
          <div class="progress-details">
            <div class="progress-label-row">
              <span>Driving Test Progress</span>
              <span id="footer-test-timer" class="progress-time">0:00 / 01:30</span>
            </div>
            <div class="progress-track">
              <div id="footer-test-progress-bar" class="progress-fill" style="width: 5%;"></div>
            </div>
          </div>
        </div>

        <div class="footer-center-meta">
          <div class="scenario-badge" id="btn-cycle-scenario" style="cursor: pointer;" title="Click to Switch Offline Scenario (YOLOv8 + Vision Mamba)">
            <span class="meta-icon">🏙️</span>
            <div class="meta-texts">
              <span class="meta-label">Offline Scenario (YOLOv8 / Vim) 🔄</span>
              <span id="lbl-current-scenario" class="meta-val">Urban Pedestrian Crossing</span>
            </div>
          </div>

          <div class="scenario-badge">
            <span class="meta-icon">🎯</span>
            <div class="meta-texts">
              <span class="meta-label">Evaluation Engine</span>
              <span id="lbl-test-mode" class="meta-val">Iris Fixation (≤1200ms) + Dwell (≥150ms)</span>
            </div>
          </div>
        </div>

        <div class="footer-actions">
          <button id="btn-open-viva" class="footer-btn btn-viva" title="Open Traffic Rules Viva Examination">Traffic Rules Viva</button>
          <button id="btn-end-test" class="footer-btn btn-end">End Test</button>
          <button id="btn-save-report" class="footer-btn btn-save">Export Report</button>
        </div>
      </footer>

      <!-- WELCOME & USER MANUAL MODAL (Shown on Entry) -->
      <div id="welcome-manual-modal" class="welcome-backdrop">
        <div class="welcome-card">
          <div class="welcome-header">
            <div class="welcome-brand-row">
              <div class="welcome-mark">
                <svg viewBox="0 0 32 32" width="24" height="24">
                  <ellipse cx="16" cy="16" rx="13" ry="8.5" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
                  <circle cx="16" cy="16" r="4.5" fill="#14b8a6"/>
                  <circle cx="16" cy="16" r="2" fill="#090b0f"/>
                </svg>
              </div>
              <div>
                <h2 class="welcome-title">GazeDrive AI — Driving License Assessment Manual</h2>
                <p class="welcome-subtitle">Driver attention monitoring, hazard perception &amp; traffic rule evaluation · IRC:67 / MVA 2019</p>
              </div>
            </div>
            <button id="btn-welcome-close-x" class="debug-close-btn" title="Close manual">✕</button>
          </div>

          <div class="welcome-body">
            <!-- Section 1: Modes -->
            <div class="welcome-modes-row">
              <div class="wm-mode-card">
                <div class="wm-mode-tag">DEFAULT</div>
                <div class="wm-mode-name">3D Simulation</div>
                <div class="wm-mode-desc">Full free steering, braking, gears, red lights, and independent moving traffic with GLB vehicles.</div>
              </div>
              <div class="wm-mode-card">
                <div class="wm-mode-tag">9 CLIPS</div>
                <div class="wm-mode-name">Real Video Test</div>
                <div class="wm-mode-desc">Real Bengaluru, Mumbai &amp; highway footage with AI detection and automatic stop-and-quiz checkpoints.</div>
              </div>
              <div class="wm-mode-card">
                <div class="wm-mode-tag">OPTIONAL</div>
                <div class="wm-mode-name">CARLA Live Bridge</div>
                <div class="wm-mode-desc">Connects to Unreal Engine on a dedicated GPU PC via <code>carla_bridge.py</code> for photorealistic steering.</div>
              </div>
            </div>

            <!-- Section 2: Controls + How it Works -->
            <div class="welcome-split-grid">
              <div class="welcome-panel">
                <div class="wm-section-title">Keyboard Controls</div>
                <div class="wm-keys-grid">
                  <div class="wm-key-row"><span class="wm-keys"><kbd>W</kbd> <kbd>↑</kbd></span><span>Accelerate</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>S</kbd> <kbd>↓</kbd></span><span>Brake / Slow Down</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>A</kbd> <kbd>←</kbd></span><span>Steer Left</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>D</kbd> <kbd>→</kbd></span><span>Steer Right</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>Space</kbd></span><span>Emergency Stop</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>E</kbd> / <kbd>Q</kbd></span><span>Upshift / Downshift</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>B</kbd></span><span>Toggle Seatbelt</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>V</kbd></span><span>Cockpit / Chase View</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>M</kbd></span><span>Mute / Unmute Voice</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>C</kbd></span><span>Resume After Eye Pause</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>R</kbd></span><span>Reset Vehicle</span></div>
                  <div class="wm-key-row"><span class="wm-keys"><kbd>X</kbd></span><span>Export CSV / JSON</span></div>
                </div>
              </div>

              <div class="welcome-panel">
                <div class="wm-section-title">Assessment Instructions &amp; Rules</div>
                <ol class="wm-steps-list">
                  <li><strong>Enable Webcam &amp; Face Forward:</strong> MediaPipe Iris tracks eyes, blink rate, EAR, PERCLOS, and head pose. Closing or hiding your eyes automatically pauses the test.</li>
                  <li><strong>Follow Left-Hand Traffic (India):</strong> Stay in the <strong>left lane</strong>, keep seatbelt fastened, obey speed limits (30 km/h in school zones), and stop before solid white lines on red lights.</li>
                  <li><strong>Stop &amp; Quiz (Real Video Mode):</strong> When a pedestrian, sign, or crossing banner counts down, press <kbd>Space</kbd> or <kbd>S</kbd>. The video pauses and asks <em>why</em> you stopped with official MVA 2019 citations.</li>
                  <li><strong>Scorecard &amp; Viva Pass Mark:</strong> Complete the 30-question Traffic Rules Viva and click <strong>End Test</strong>. A combined score of <strong>75% or higher</strong> qualifies.</li>
                </ol>
                <div class="wm-stack-strip">
                  <span class="wm-chip">MediaPipe Iris (478 pts)</span>
                  <span class="wm-chip">COCO-SSD</span>
                  <span class="wm-chip">Vim-SS2D</span>
                  <span class="wm-chip">Three.js + GLB</span>
                  <span class="wm-chip">Web Serial ESP32</span>
                  <span class="wm-chip">Web Speech API</span>
                </div>
              </div>
            </div>
          </div>

          <div class="welcome-footer">
            <label class="wm-checkbox-label">
              <input type="checkbox" id="chk-welcome-dont-show" />
              <span>Don't show automatically next time</span>
            </label>
            <div class="wm-footer-actions">
              <button id="btn-welcome-viva" class="fc-btn">Open Traffic Rules Viva</button>
              <button id="btn-welcome-start" class="welcome-start-btn">Start Driving Test →</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ATTEND TEST FIRST PROMPT MODAL -->
      <div id="attend-test-first-modal" class="gazedrive-modal-backdrop">
        <div class="atf-card">
          <div class="atf-kicker">SCORECARD LOCKED</div>
          <h3 class="atf-title">Attend the Test First</h3>
          <p class="atf-desc">
            You haven't attempted any driving scenarios or Traffic Rules Viva questions yet. Complete at least one hazard check or Viva question to unlock your Final License Scorecard.
          </p>
          <div class="atf-actions">
            <button id="btn-atf-close" class="fc-btn">Close</button>
            <button id="btn-atf-viva" class="fc-btn">Open Traffic Rules Viva</button>
            <button id="btn-atf-drive" class="action-btn-teal">Continue Driving Test →</button>
          </div>
        </div>
      </div>

      <!-- CONTEXTUAL DRIVING LICENSE REACTION QUIZ MODAL -->
      <div id="reaction-quiz-modal" class="gazedrive-modal-backdrop">
        <div class="rq-modal-card">
          <div class="rq-top-row">
            <span id="rq-verdict-badge" class="rq-verdict-badge pass">Stopped in 580 ms</span>
            <span id="rq-citation" class="rq-citation-pill">MVA 2019 · IRC:67</span>
          </div>
          <div id="rq-context-label" class="rq-context-label">Pedestrian Crossing · Reasoning Check</div>
          <h3 id="rq-question-title" class="rq-question-title">Why did you stop?</h3>
          <p id="rq-question-text" class="rq-question-text"></p>
          <div id="rq-options-list" class="rq-options-list"></div>
          <div id="rq-explanation-box" class="rq-explanation-box" style="display: none;">
            <span class="rq-exp-label">Official Rule Explanation</span>
            <p id="rq-explanation-text"></p>
          </div>
          <div class="rq-actions">
            <button id="btn-rq-skip" class="fc-btn">Skip</button>
            <button id="btn-rq-continue" class="action-btn-teal" disabled>Continue Test →</button>
          </div>
        </div>
      </div>

      <!-- 3D SIMULATION HAZARD WARNING & "WHY DIDN'T YOU?" MODAL -->
      <div id="sim-hazard-modal" class="gazedrive-modal-backdrop">
        <div class="rq-modal-card">
          <div class="rq-top-row">
            <span id="sh-verdict-badge" class="rq-verdict-badge fail">COLLISION · -30 pts</span>
            <span id="sh-citation" class="rq-citation-pill">MVA 2019 · IRC:67</span>
          </div>
          <div id="sh-scenario-label" class="rq-context-label">Scenario Encountered</div>
          <h3 id="sh-question-title" class="rq-question-title">Why didn't you react?</h3>
          <p id="sh-question-text" class="rq-question-text"></p>
          <div id="sh-options-list" class="rq-options-list"></div>
          <div id="sh-explanation-box" class="rq-explanation-box" style="display: none;">
            <span class="rq-exp-label">Safety Takeaway &amp; Required Action</span>
            <p id="sh-explanation-text"></p>
          </div>
          <div class="rq-actions">
            <button id="btn-sh-skip" class="fc-btn">Resume Now</button>
            <button id="btn-sh-continue" class="action-btn-teal" disabled>Continue Driving →</button>
          </div>
        </div>
      </div>

      <!-- SETTINGS MODAL -->
      <div id="settings-modal" class="gazedrive-modal-backdrop">
        <div class="settings-modal-card">
          <div class="scorecard-header">
            <div>
              <div class="scorecard-title">SYSTEM & DASHCAM SETTINGS</div>
              <div class="scorecard-subtitle">Configure 3D quality, dashcam optics, speed & evaluation</div>
            </div>
            <button id="btn-close-settings-x" class="debug-close-btn">✕</button>
          </div>
          <div class="settings-grid">
            <div class="setting-row">
              <span class="setting-label">Graphics Quality</span>
              <div class="setting-btn-group">
                <button class="set-opt-btn" data-quality="LOW">Low</button>
                <button class="set-opt-btn" data-quality="MEDIUM">Med</button>
                <button class="set-opt-btn active" data-quality="HIGH">High</button>
              </div>
            </div>
            <div class="setting-row">
              <span class="setting-label">Simulation Speed</span>
              <div class="setting-btn-group">
                <button class="set-opt-btn active" data-simspeed="1">1×</button>
                <button class="set-opt-btn" data-simspeed="1.5">1.5×</button>
                <button class="set-opt-btn" data-simspeed="2">2×</button>
              </div>
            </div>
            <div class="setting-row">
              <span class="setting-label">Dashcam Color Grading</span>
              <label class="switch">
                <input type="checkbox" id="chk-dashcam-grade" checked>
                <span class="slider round"></span>
              </label>
            </div>
            <div class="setting-row">
              <span class="setting-label">Show Hazard Bounding Boxes</span>
              <label class="switch">
                <input type="checkbox" id="chk-settings-boxes">
                <span class="slider round"></span>
              </label>
            </div>
          </div>
          <div class="scorecard-actions">
            <button id="btn-settings-reset-sim" class="action-btn-red">🔄 Reset Driving Test</button>
            <button id="btn-close-settings" class="action-btn-teal">Done</button>
          </div>
        </div>
      </div>

      <!-- OFFICIAL SCORECARD MODAL -->
      <div id="driving-test-modal" class="driving-test-modal">
        <div class="test-scorecard-card">
          <div class="scorecard-header">
            <div>
              <div id="scorecard-title" class="scorecard-title">TRAFFIC RULES VIVA EXAMINATION REPORT</div>
              <div id="scorecard-subtitle" class="scorecard-subtitle">INDIAN TRAFFIC RULES & MVA 2019 VIVA · CANDIDATE #402</div>
            </div>
            <button id="btn-modal-close-test-x" class="debug-close-btn" style="font-size: 16px;">✕</button>
          </div>

          <!-- SCORECARD TABS: Unified Final Scorecard (Default) + Individual Filters -->
          <div class="scorecard-tabs-bar">
            <button id="tab-scorecard-final" class="sc-tab-btn active">Final License Scorecard</button>
            <button id="tab-scorecard-practical" class="sc-tab-btn">Driving &amp; Hazards</button>
            <button id="tab-scorecard-theory" class="sc-tab-btn">Traffic Rules Quiz</button>
          </div>

          <!-- COMBINED LICENSE ELIGIBILITY DECISION BANNER (Visible on BOTH tabs!) -->
          <div id="license-eligibility-banner" class="elig-banner pending"></div>

          <div class="scorecard-summary-row">
            <div id="scorecard-circle" class="score-big-circle">
              <span id="modal-test-score" class="score-num">0</span>
              <span id="modal-test-score-unit" class="score-max">/ 30 MARKS</span>
            </div>
            <div class="verdict-box">
              <span id="modal-test-verdict-label" style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Official Test Verdict</span>
              <span id="modal-test-verdict" class="verdict-tag pass">TEST PENDING</span>
              <span id="modal-test-timestamp" style="font-size: 10px; color: var(--text-dim); margin-top: 2px;">Evaluated in real-time</span>
            </div>
          </div>

          <div id="modal-checklist-title" style="font-size: 12px; font-weight: 800; color: var(--text-main); margin-top: 4px;">
            ITEMIZED QUESTION & MARKS BREAKDOWN:
          </div>

          <div id="modal-test-checklist" class="checklist-table"></div>

          <div class="scorecard-actions">
            <button id="btn-modal-reset-test" class="action-btn-red">🔄 Retake Viva Exam</button>
            <button id="btn-scorecard-take-viva" class="action-btn-teal" style="background:#00d2b4; border:1px solid #00d2b4; color:#0b0f19;">📋 Continue Viva Exam</button>
            <button id="btn-modal-close-test" class="action-btn-teal">Close Report</button>
          </div>
        </div>
      </div>

      <!-- =========================================================================
           VISION MAMBA (VIM / SS2D) ARCHITECTURE INSPECTOR MODAL
           ========================================================================= -->
      <div id="vision-mamba-modal" class="gazedrive-modal-backdrop">
        <div class="mamba-modal-content">
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="title-with-badge">
                <span style="font-size: 20px;">⚡</span>
                <h2 class="modal-title">Vision Mamba (Vim-SS2D) Neural State-Space Inspector</h2>
              </div>
              <p class="modal-subtitle">Bidirectional 2D Selective Scan (SS2D) + Cross-State-Space Gaze-Hazard Attention</p>
            </div>
            <button id="btn-modal-close-mamba-x" class="modal-close-btn">&times;</button>
          </div>

          <!-- TOP METRIC CARDS -->
          <div class="mamba-metric-cards-row">
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">COMPLEXITY</span>
              <span class="mamba-stat-val cyan">O(N) Linear</span>
              <span class="mamba-stat-sub">vs O(N²) ViT Attention</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">SSM HIDDEN NORM ||h_t||</span>
              <span id="mamba-modal-norm" class="mamba-stat-val green">1.84</span>
              <span class="mamba-stat-sub">Structured HiPPO Decay</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">SELECTIVE STEP Δ_t</span>
              <span id="mamba-modal-delta" class="mamba-stat-val amber">0.192</span>
              <span class="mamba-stat-sub">ZOH Discretization</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">CROSS-SSM LOCK</span>
              <span id="mamba-modal-align" class="mamba-stat-val teal">91.4%</span>
              <span class="mamba-stat-sub">RBF Manifold Kernel</span>
            </div>
            <div class="mamba-stat-box">
              <span class="mamba-stat-label">INFERENCE LATENCY</span>
              <span id="mamba-modal-latency" class="mamba-stat-val green">6.8 ms</span>
              <span class="mamba-stat-sub">147 FPS Throughput</span>
            </div>
          </div>

          <!-- MAIN BODY: VISUAL TOKEN HEATMAP + MATHEMATICAL FORMULATION -->
          <div class="mamba-grid-row">
            <!-- LEFT: 16x12 VISUAL PATCH TOKEN ACTIVATION HEATMAP -->
            <div class="mamba-panel">
              <div class="panel-header-row">
                <span class="panel-title">📡 Live 2D Selective Scan (SS2D) Patch Activation Grid</span>
                <span class="panel-pill">192 Tokens (16×12)</span>
              </div>
              <div class="canvas-wrap">
                <canvas id="mamba-heatmap-canvas" width="460" height="230"></canvas>
              </div>
              <div class="heatmap-legend-row">
                <div class="legend-item"><span class="leg-color leg-scan"></span> 4-Way Sweep (SS2D)</div>
                <div class="legend-item"><span class="leg-color leg-gaze"></span> Driver Gaze Target</div>
                <div class="legend-item"><span class="leg-color leg-hazard"></span> Detected Hazard Cell</div>
                <div class="legend-item"><span class="leg-color leg-high"></span> Peak Token Saliency</div>
              </div>
            </div>

            <!-- RIGHT: MATHEMATICAL SSM FORMULATION -->
            <div class="mamba-panel">
              <div class="panel-header-row">
                <span class="panel-title">📐 State-Space Discretization & Mathematical Proof</span>
                <span class="panel-pill">Vim-S Backbone</span>
              </div>
              <div class="math-equations-box">
                <div class="eq-block">
                  <span class="eq-name">1. Continuous Time State-Space ODE:</span>
                  <div class="eq-latex">h'(t) = A · h(t) + B(x_t) · x(t) &nbsp;|&nbsp; y(t) = C(x_t) · h(t) + D · x(t)</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">2. Input-Dependent Parameter Projections (Selective):</span>
                  <div class="eq-latex">Δ_t = softplus(W_Δ · x_t + b_Δ) &nbsp;|&nbsp; B_t = W_B · x_t &nbsp;|&nbsp; C_t = W_C · x_t</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">3. Zero-Order Hold (ZOH) Discretization:</span>
                  <div class="eq-latex">Ā = exp(Δ_t · A) &nbsp;|&nbsp; B̄ = Δ_t · B_t &nbsp;|&nbsp; h_t = Ā · h_{t-1} + B̄ · x_t</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">4. 2D Selective Scan Unrolling (4 Scan Directions):</span>
                  <div class="eq-latex">Y = (Scan_Fwd + Scan_Bwd + Scan_ColFwd + Scan_ColBwd) / 4</div>
                </div>
                <div class="eq-block">
                  <span class="eq-name">5. Gaze-Hazard Cross-Manifold Fusion Kernel:</span>
                  <div class="eq-latex">K(g_t, s_k) = exp( - ||g_t - s_k||² / (2σ²) ) &nbsp;[Foveal σ = 0.12]</div>
                </div>
              </div>
            </div>
          </div>

          <!-- BOTTOM TABLE: ALL 3 AI MODELS IN PROJECT PIPELINE -->
          <div class="models-summary-card">
            <div class="table-header-title">🛡️ GazeDrive AI Tri-Model Perception & Evaluation Stack</div>
            <table class="stack-table">
              <thead>
                <tr>
                  <th>Model Component</th>
                  <th>Core Architecture</th>
                  <th>Inputs / Landmarks</th>
                  <th>Complexity / FPS</th>
                  <th>Operational Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>MediaPipe Iris</strong></td>
                  <td>Attention Mesh CNN + Iris Refinement</td>
                  <td>478 3D Face Landmarks + 10 Iris Coordinates</td>
                  <td>~12 ms / 60 FPS</td>
                  <td><span class="tbl-badge green">ACTIVE (Real-Time)</span></td>
                </tr>
                <tr>
                  <td><strong>Road Hazard Model</strong></td>
                  <td>Pretrained COCO-SSD (MobileNetV2)</td>
                  <td>Road View Video Stream (Vehicles, Pedestrians)</td>
                  <td>~32 ms / 30 FPS</td>
                  <td><span class="tbl-badge green">ACTIVE (Pretrained)</span></td>
                </tr>
                <tr>
                  <td><strong>Vision Mamba (Vim)</strong></td>
                  <td>Bidirectional 2D Selective Scan (SS2D)</td>
                  <td>192 Visual Patch Tokens + Driver Gaze Vectors</td>
                  <td>6.8 ms / O(N) Linear</td>
                  <td><span class="tbl-badge cyan">ACTIVE (SS2D Tensor)</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="scorecard-actions">
            <button id="btn-modal-close-mamba" class="action-btn-teal">Close Inspector</button>
          </div>
        </div>
      </div>

      <!-- 9-POINT SCREEN GAZE CALIBRATION MODAL -->
      <div id="gaze-calibration-modal" class="gazedrive-modal-backdrop">
        <div class="calibration-modal-stage">
          <div class="calibration-top-header">
            <div class="calib-titles">
              <span class="calib-main-title">🎯 9-Point Driver Gaze Calibration</span>
              <span class="calib-sub-title">Maps normalized MediaPipe Iris landmarks (468/473) with 0.7/0.3 EMA to screen pixels</span>
            </div>
            <div class="calib-status-row">
              <span id="calib-step-indicator" class="calib-step-pill">Point 1 of 9</span>
              <button id="btn-close-calibration" class="modal-close-btn">&times;</button>
            </div>
          </div>

          <!-- 9 Calibration Target Points Grid -->
          <div class="calibration-grid-container" id="calibration-dots-container"></div>

          <div class="calibration-bottom-bar">
            <span class="calib-instruction" id="calib-instruction-text">
              Look directly at the active glowing marker. Press [Space] or click dot to record sample.
            </span>
            <div class="calib-action-btns">
              <button id="btn-calib-sample-now" class="calib-capture-btn">Capture Fixation (Space)</button>
              <button id="btn-calib-auto-cycle" class="calib-auto-btn">Auto-Step (1.2s)</button>
            </div>
          </div>
        </div>
      </div>

      <!-- TRAFFIC RULES VIVA EXAMINATION MODAL -->
      <div id="gemini-viva-modal" class="gazedrive-modal-backdrop">
        <div class="flashcard-modal-content">
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="title-with-badge">
                <span style="font-size: 22px;">📋</span>
                <h2 class="modal-title">Traffic Rules Viva Examination</h2>
                <span id="fc-category-badge" class="card-category-tag" style="background:#00d2b426; border-color:#00d2b4; color:#00d2b4;">🛑 MANDATORY SIGNS</span>
                <span id="fc-progress-counter" style="font-size:12px; font-weight:700; color:var(--text-dim); margin-left:8px;">Question 1 of 30</span>
              </div>
              <p class="modal-subtitle">Indian Traffic Rules, IRC:67 Road Signs & Motor Vehicles Act Viva Test</p>
            </div>
            <button id="btn-modal-close-viva-x" class="modal-close-btn">&times;</button>
          </div>

          <!-- TOOLBAR: CATEGORY FILTERS & MODE TOGGLE -->
          <div class="flashcard-toolbar">
            <div class="flashcard-cat-filters" id="fc-cat-filters">
              <button class="cat-filter-btn active" data-cat="ALL">📚 All Rules (30)</button>
              <button class="cat-filter-btn" data-cat="MANDATORY">🛑 Mandatory Signs</button>
              <button class="cat-filter-btn" data-cat="CAUTIONARY">⚠️ Cautionary Signs</button>
              <button class="cat-filter-btn" data-cat="RULES_OF_ROAD">🚗 Rules of the Road</button>
              <button class="cat-filter-btn" data-cat="PENALTIES">⚖️ Penalties & Laws</button>
            </div>
            <div class="mode-toggle-group">
              <button id="btn-mode-flashcard" class="mode-btn active">🎴 Flashcard Mode</button>
              <button id="btn-mode-quiz" class="mode-btn">📝 Quiz Test Mode</button>
            </div>
          </div>

          <!-- MAIN FLASHCARD DISPLAY -->
          <div class="flashcard-main-card" id="fc-main-card">
            <div class="flashcard-card-meta">
              <span id="fc-card-cat-label" class="card-category-tag">🛑 Mandatory Regulatory Sign</span>
              <span id="fc-score-mini" class="fc-score-badge">Score: 0 / 0 (0%)</span>
            </div>

            <div class="flashcard-content-layout">
              <!-- Visual Traffic Sign Display (if sign exists) -->
              <div id="fc-sign-container" class="flashcard-sign-display">
                <!-- SVG injected dynamically -->
              </div>
              <div class="flashcard-prompt-area">
                <h3 id="fc-card-title" class="flashcard-title">STOP Sign</h3>
                <p id="fc-card-question" class="flashcard-question">
                  What is the mandatory driver action required when encountering this octagonal sign?
                </p>
              </div>
            </div>

            <!-- Multiple Choice Interactive Options -->
            <div class="flashcard-options-list" id="fc-options-list">
              <!-- Rendered dynamically -->
            </div>

            <!-- Revealed Answer & Explanation Panel -->
            <div id="fc-revealed-panel" class="flashcard-revealed-panel" style="display: none;">
              <div class="revealed-header">
                <span class="verified-answer-pill">✔ Verified Official Rule Answer</span>
                <span id="fc-rule-citation" class="citation-tag">Section 119 Motor Vehicles Act</span>
              </div>
              <p id="fc-explanation-text" class="revealed-explanation-text">
                Explanation text here...
              </p>
            </div>
          </div>

          <!-- NAVIGATION & ACTION BAR -->
          <div class="flashcard-controls-row">
            <div class="ctrl-btn-group">
              <button id="btn-fc-prev" class="fc-btn">⬅️ Previous</button>
              <button id="btn-fc-flip" class="fc-btn fc-btn-teal">🔄 Flip / Show Answer</button>
              <button id="btn-fc-next" class="fc-btn">Next ➡️</button>
            </div>

            <div class="ctrl-btn-group">
              <button id="btn-fc-shuffle" class="fc-btn" title="Shuffle flashcards randomly">🔀 Shuffle</button>
              <button id="btn-fc-reset" class="fc-btn" title="Reset answers & score">🔄 Restart</button>
              <button id="btn-viva-view-scorecard" class="fc-btn" style="background:var(--accent-cyan); color:#0b101b;">📋 View Scorecard</button>
              <button id="btn-modal-close-viva" class="fc-btn">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  bindEvents();
  startLiveClock();

  // Wire live traffic violation toasts & event log so score changes are always transparent
  if (ruleEngine.onViolation) {
    ruleEngine.onViolation((violation) => {
      showViolationToast(violation);
      // In 3D Sim mode, also pop up the warning modal for a jumped RED traffic signal
      if (violation.type === 'RED_LIGHT_JUMP' && getRoadMode() === 'SIM' && !isSimHazardModalOpen()) {
        openSimHazardWarning({
          outcomeType: 'MISSED',
          hazardId: null,
          hazardName: 'Red Traffic Signal at Intersection',
          hazardType: 'RED_LIGHT',
          requiredAction: 'BRAKE',
          speedKmh: Math.round(violation.speedKmh || 0),
          distM: 0,
          penaltyPoints: violation.penaltyPoints || 25,
        });
      }
    });
  }

  // Wire 3D Simulation Proactive Hazard Reaction & Collision Warning Popups
  setSimHazardCallbacks({
    onScenarioActivated: (info) => {
      if (getRoadMode() !== 'SIM') return;
      if (info.voiceCue) {
        voiceNavigator.speak(info.voiceCue, 'HIGH');
      }
      logRecentEvent('🚦', `Scenario ${info.index}/${info.total}: ${info.hazardName}`, 'Medium');
    },
    onWarningStart: ({ text, pctLeft }) => {
      if (getRoadMode() !== 'SIM' || isSimHazardModalOpen()) return;
      esp32Haptics.triggerHaptic('WARNING', 220, 60);
      const banner = document.getElementById('video-reaction-banner');
      const lbl = document.getElementById('vr-banner-text');
      const bar = document.getElementById('vr-banner-bar');
      if (banner) banner.style.display = 'flex';
      if (lbl) lbl.textContent = text;
      if (bar) bar.style.width = `${Math.max(0, Math.min(100, pctLeft))}%`;
    },
    onWarningUpdate: ({ text, pctLeft }) => {
      if (getRoadMode() !== 'SIM' || isSimHazardModalOpen()) return;
      const banner = document.getElementById('video-reaction-banner');
      const lbl = document.getElementById('vr-banner-text');
      const bar = document.getElementById('vr-banner-bar');
      if (banner && banner.style.display !== 'flex') banner.style.display = 'flex';
      if (lbl) lbl.textContent = text;
      if (bar) bar.style.width = `${Math.max(0, Math.min(100, pctLeft))}%`;
    },
    onWarningClear: () => {
      const banner = document.getElementById('video-reaction-banner');
      if (banner && getRoadMode() === 'SIM') banner.style.display = 'none';
    },
    onHazardResolved: (res) => {
      const verb = res.action === 'BRAKE' ? 'Braked' : 'Steered clear';
      const stepTag = res.stepNum && res.totalNum ? ` (${res.stepNum}/${res.totalNum})` : '';
      const nextHint = res.stepNum && res.totalNum && res.stepNum < res.totalNum
        ? ' — moving to next scenario!'
        : ' — course complete!';
      simDriveLog.hazardsAvoided++;
      if (res.reactionMs) simDriveLog.reactionTimesMs.push(res.reactionMs);
      simDriveLog.encounters.push({
        label: res.hazardName,
        type: res.hazardType || 'VEHICLE',
        category: '3D_HAZARD',
        passed: true,
        reactionMs: res.reactionMs || null,
        penaltyPoints: 0,
        note: `${verb} safely in ${(res.reactionMs / 1000).toFixed(2)}s`,
        timestamp: Date.now(),
      });
      showPositiveReactionToast(
        `Avoided ${res.hazardName}${stepTag}`,
        `${verb} in ${res.reactionMs} ms${nextHint}`
      );
      logRecentEvent('✅', `Avoided ${res.hazardName}${stepTag} (${verb} in ${res.reactionMs} ms)`, 'Info');
      // Algorithm Step 2.6: If braked/reacted in time, pause briefly and ask "Why did you brake?"
      if (getRoadMode() === 'SIM' && !isSimHazardModalOpen()) {
        openSimWhyBrakedQuiz(res);
      }
    },
    onHazardFailure: (failure) => {
      if (getRoadMode() !== 'SIM') return;
      esp32Haptics.triggerHaptic(failure.outcomeType === 'COLLISION' ? 'COLLISION' : 'ALERT', 380, 85);
      if (failure.outcomeType === 'COLLISION') {
        simDriveLog.collisions++;
        const stage = document.querySelector('.road-view-stage');
        if (stage) {
          stage.classList.remove('impact-flash');
          void stage.offsetWidth;
          stage.classList.add('impact-flash');
        }
      } else {
        simDriveLog.hazardsMissed++;
      }
      simDriveLog.encounters.push({
        label: failure.hazardName,
        type: failure.hazardType || 'VEHICLE',
        category: '3D_HAZARD',
        passed: false,
        reactionMs: null,
        penaltyPoints: failure.penaltyPoints || (failure.outcomeType === 'COLLISION' ? 30 : 15),
        note: failure.outcomeType === 'COLLISION'
          ? `Hit at ${failure.speedKmh} km/h (-${failure.penaltyPoints || 30} pts)`
          : `No reaction at ${failure.speedKmh} km/h (-${failure.penaltyPoints || 15} pts)`,
        timestamp: Date.now(),
      });
      openSimHazardWarning(failure);
    },
    onAllScenariosDone: ({ completed, total }) => {
      showPositiveReactionToast(
        `All ${total} 3D Scenarios Completed`,
        'Open Final Scorecard on the left to review your score & reactions.'
      );
      logRecentEvent('🏁', `Completed ${completed}/${total} 3D driving scenarios`, 'Info');
    },
  });

  // Wire 3D Traffic Sign Compliance (STOP, GO SLOW, School Zone 30, Zebra Crossing, Give Way)
  trafficSigns.setSignCallbacks({
    onSignApproach: ({ sign, distanceM }) => {
      if (getRoadMode() !== 'SIM' || isSimHazardModalOpen()) return;
      let hint = 'Observe sign ahead';
      if (sign.type === 'STOP') hint = 'Come to a complete halt before passing';
      else if (sign.type === 'GO_SLOW') hint = 'Slow down to ≤ 35 km/h for junction';
      else if (sign.type === 'SPEED_LIMIT_30') hint = 'Reduce speed to ≤ 30 km/h (School Zone)';
      else if (sign.type === 'PEDESTRIAN_CROSSING') hint = 'Slow down & prepare to yield for pedestrians';
      else if (sign.type === 'GIVE_WAY') hint = 'Slow down & yield to cross traffic';

      pushGameFeedItem({
        badgeText: 'SIGN',
        title: `${sign.name} · ${distanceM}m`,
        reason: hint,
        variant: 'warning',
        durationMs: 3200,
      });
    },
    onSignPassed: ({ sign, message }) => {
      if (getRoadMode() !== 'SIM') return;
      simDriveLog.signsObeyed++;
      simDriveLog.encounters.push({
        label: (sign && sign.name) || 'Road Sign',
        type: (sign && sign.type) || 'SIGN',
        category: 'SIGN',
        passed: true,
        reactionMs: null,
        penaltyPoints: 0,
        note: message || 'Obeyed traffic sign',
        timestamp: Date.now(),
      });
      showPositiveReactionToast('Sign Obeyed', message);
      logRecentEvent('✅', message, 'Info');
    },
    onSignViolation: (failure) => {
      if (getRoadMode() !== 'SIM' || isSimHazardModalOpen()) return;
      esp32Haptics.triggerHaptic('ALERT', 320, 75);
      simDriveLog.signsViolated++;
      simDriveLog.encounters.push({
        label: failure.hazardName || 'Traffic Sign',
        type: failure.hazardType || 'SIGN',
        category: 'SIGN',
        passed: false,
        reactionMs: null,
        penaltyPoints: failure.penaltyPoints || 15,
        note: `Passed at ${failure.speedKmh} km/h without following sign (-${failure.penaltyPoints || 15} pts)`,
        timestamp: Date.now(),
      });
      openSimHazardWarning(failure);
    },
  });

  // Bind 3D Sim Hazard Modal close/continue buttons
  const btnShContinue = document.getElementById('btn-sh-continue');
  const btnShSkip = document.getElementById('btn-sh-skip');
  if (btnShContinue) btnShContinue.addEventListener('click', closeSimHazardWarning);
  if (btnShSkip) btnShSkip.addEventListener('click', closeSimHazardWarning);

  // Initialize CARLA / Unreal Engine Live Stream Client
  initCarlaClient({
    onTelemetry: (tel) => {
      if (!isCarlaActive()) return;
      const spd = Math.round(tel.speedKmh || 0);
      const hdrSpeed = document.getElementById('hdr-speed-val');
      const arcSpeed = document.getElementById('arc-speed-val');
      const dcSpeed = document.getElementById('dc-speed-stamp');
      const hdrGear = document.getElementById('hdr-gear-val');
      const arcRpm = document.getElementById('arc-rpm-val');
      const hdrDist = document.getElementById('hdr-dist-hazard');
      const gaugeArcSpeed = document.getElementById('gauge-arc-speed');
      const gaugeArcRpm = document.getElementById('gauge-arc-rpm');

      if (hdrSpeed) hdrSpeed.textContent = spd;
      if (arcSpeed) arcSpeed.textContent = spd;
      if (dcSpeed) dcSpeed.textContent = `${spd} KM/H`;
      if (hdrGear && tel.gear) hdrGear.textContent = tel.gear;
      if (arcRpm && tel.rpm) arcRpm.textContent = tel.rpm;
      if (hdrDist && tel.nearestVehicleDistM !== null && tel.nearestVehicleDistM !== undefined) {
        hdrDist.textContent = Math.round(tel.nearestVehicleDistM);
      }
      if (gaugeArcSpeed) gaugeArcSpeed.style.strokeDashoffset = 88 * (1 - Math.min(1, spd / 120));
      if (gaugeArcRpm && tel.rpm) gaugeArcRpm.style.strokeDashoffset = 88 * (1 - Math.min(1, tel.rpm / 6000));
    },
    onEvent: (evt) => {
      showViolationToast({
        title: evt.title || evt.eventType,
        penaltyPoints: evt.penaltyPoints || 10,
      });
      if (ruleEngine.recordViolation) {
        ruleEngine.recordViolation(evt.eventType === 'COLLISION' ? 'COLLISION' : 'SOLID_LINE_CROSSING', {
          description: evt.title,
        });
      }
    },
  });

  // Initialize Real Dashcam Video Mode (DEFAULT ON LOAD — plays real HD MP4 footage!)
  initDashcamVideo({
    onModeChange: (mode) => {
      const titleEl = document.getElementById('road-view-title');
      const carlaBtn = document.getElementById('btn-toggle-carla-mode');
      if (carlaBtn) carlaBtn.classList.toggle('active', mode === 'CARLA');
      setCarlaModeActive(mode === 'CARLA');
      if (titleEl) {
        titleEl.textContent = mode === 'CARLA'
          ? 'Road View · CARLA Live'
          : (mode === 'VIDEO' ? 'Road View · Real Dashcam Video' : 'Road View · 3D Simulation');
      }
      logRecentEvent(
        mode === 'CARLA' ? '🏎️' : (mode === 'VIDEO' ? '🎬' : '🛣️'),
        mode === 'CARLA'
          ? 'CARLA Live Stream mode active'
          : (mode === 'VIDEO' ? 'Real dashcam video active (W/S speed · A/D steer pan)' : 'Interactive 3D driving active (Full steering & turns)'),
        'Info'
      );
    },
    onDetectionsUpdate: (videoHazards) => {
      detectedHazardsCache = videoHazards;
      updateHazardSidebarList(videoHazards);
      const nearest = videoHazards[0];
      const hdrDist = document.getElementById('hdr-dist-hazard');
      if (hdrDist && nearest) hdrDist.textContent = nearest.distanceM;
    },
    onLaneDeparture: (side, spd) => {
      showViolationToast({
        title: `Lane Departure (${side})`,
        penaltyPoints: 5,
        description: `Drifted toward ${side.toLowerCase()} shoulder at ${Math.round(spd)} km/h`,
      });
    },
    onHazardMissedPenalty: (outcome) => {
      if (ruleEngine.recordViolation) {
        ruleEngine.recordViolation('HAZARD_MISSED', {
          title: 'Hazard Missed (No Brake)',
          penaltyPoints: 15,
          description: `Did not brake for ${outcome.label}. -15 marks deducted.`,
        });
      }
      logRecentEvent('·', `Missed ${outcome.label} (-15 marks)`, 'High');
    },
    onQuizScoreEvent: (res) => {
      const tag = res.reactedInTime
        ? (res.quizCorrect ? 'Correct Justification' : 'Wrong Justification (-5 marks)')
        : 'Reflection Logged';
      const react = res.reactedInTime ? `Braked ${res.reactionMs} ms` : 'Missed (-15)';
      logRecentEvent('·', `${res.title} · ${react} · ${tag}`, res.quizCorrect && res.reactedInTime ? 'Info' : 'High');
      // If student braked in time BUT gave wrong reason why, deduct 5 marks
      if (res.reactedInTime && !res.quizCorrect && ruleEngine.recordViolation) {
        ruleEngine.recordViolation('WRONG_REASONING', {
          title: 'Incorrect Hazard Reasoning',
          penaltyPoints: 5,
          description: `Wrong justification for braking at ${res.title}. -5 marks deducted.`,
        });
      }
    },
    onBeforeNextScenario: () => {
      // Reset car cleanly to 0 km/h manual control before each new scenario starts
      car.setCruiseSpeedKmh(null);
      car.setSpeedKmh(0);
    },
    onAllScenariosCompleted: () => {
      car.setCruiseSpeedKmh(null);
      car.setSpeedKmh(0);
      activeScorecardTab = 'FINAL';
      renderDrivingTestScorecard();
      const m = document.getElementById('driving-test-modal');
      if (m) m.classList.add('active');
      logRecentEvent('·', 'All scenarios completed — Final License Scorecard ready', 'Info');
    },
  });

  // Start stopped in Interactive 3D Sim so user has 100% manual control from frame 1 (W/A/S/D or click Auto)
  car.setSpeedKmh(0);

  // Initialize MediaPipe Iris & Pretrained AI Detection Engine
  initAIDetection({
    onMetricsUpdated: handleAIMetricsUpdate,
    onHazardStateChanged: handleHazardStateChange,
  });

  setTimeout(() => window.dispatchEvent(new Event('resize')), 80);
}

/**
 * Binds UI Event Listeners for controls, navigation, and modals.
 */
function bindEvents() {
  // Mount the live Driver Camera (eyes + MediaPipe overlay) directly into the Right Sidebar clean slot!
  const cabinStage = document.querySelector('.cabin-view-stage');
  const eyesMount = document.getElementById('exam-eyes-mount');
  if (cabinStage && eyesMount) {
    eyesMount.appendChild(cabinStage);
  }

  // Cover Page -> Instructions Page -> Test Page transition
  const coverEl = document.getElementById('cover-page');
  const landingEl = document.getElementById('landing-page');
  const appEl = document.getElementById('gazedrive-app');
  const btnCoverStart = document.getElementById('btn-cover-start');
  const btnLandingBack = document.getElementById('btn-landing-back');
  const btnProceed = document.getElementById('btn-landing-proceed');
  const showCover = () => {
    if (coverEl) coverEl.style.display = 'flex';
    if (landingEl) landingEl.style.display = 'none';
    if (appEl) appEl.style.display = 'none';
  };
  const showLanding = () => {
    if (coverEl) coverEl.style.display = 'none';
    if (landingEl) landingEl.style.display = 'flex';
    if (appEl) appEl.style.display = 'none';
  };
  if (btnCoverStart) btnCoverStart.addEventListener('click', showLanding);
  if (btnLandingBack) btnLandingBack.addEventListener('click', showCover);
  // Inline 9-Point Calibration directly inside the exact Road Video box
  const inlineCalibOverlay = document.getElementById('inline-calib-overlay');
  const inlineCalibStage = document.getElementById('inline-calib-stage');
  const inlineCalibStep = document.getElementById('inline-calib-step');
  const inlineCalibHint = document.getElementById('inline-calib-hint');
  const btnInlineCalibSkip = document.getElementById('btn-inline-calib-skip');

  const isInlineCalibActive = () => Boolean(inlineCalibOverlay && inlineCalibOverlay.style.display !== 'none');

  const renderInlineCalibDots = () => {
    if (!inlineCalibStage) return;
    inlineCalibStage.innerHTML = '';
    const idxNow = gazeCalibration.currentPointIndex;
    gazeCalibration.points.forEach((pt, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `inline-calib-dot ${idx === idxNow ? 'active' : ''} ${idx < idxNow ? 'done' : ''}`;
      dot.style.left = `${pt.x * 100}%`;
      dot.style.top = `${pt.y * 100}%`;
      dot.title = `${pt.label} (${idx + 1}/9)`;
      dot.innerHTML = `<span class="icd-ring"></span><span class="icd-core"></span>`;
      if (idx === idxNow) {
        dot.addEventListener('click', captureInlineCalibSample);
      }
      inlineCalibStage.appendChild(dot);
    });
    if (inlineCalibStep) {
      inlineCalibStep.textContent = `Point ${Math.min(idxNow + 1, gazeCalibration.points.length)} / ${gazeCalibration.points.length}`;
    }
    if (inlineCalibHint) {
      const cur = gazeCalibration.getCurrentPoint();
      inlineCalibHint.textContent = cur ? `Look at ${cur.label} dot, then click it or press [Space]` : 'Finalizing calibration…';
    }
  };

  const startInlineCalibration = () => {
    gazeCalibration.startCalibration();
    if (inlineCalibOverlay) inlineCalibOverlay.style.display = 'flex';
    renderInlineCalibDots();
  };

  const finishInlineCalibration = (skipped = false) => {
    if (inlineCalibOverlay) inlineCalibOverlay.style.display = 'none';
    testStartTime = performance.now();
    activeTestElapsedMs = 0;
    lastUpdatePerfMs = performance.now();
    hasAutoLaunchedViva = false;
    isPlaying = true;
    if (!skipped) {
      const st = gazeCalibration.getStatus();
      logRecentEvent('·', `9-Point Gaze Calibration complete (RMS ${st.rmsErrorPx} px)`, 'Info');
      const lbl = document.getElementById('lbl-calibration-status');
      if (lbl) lbl.textContent = `Calib (${st.rmsErrorPx}px)`;
    }
    // Introduce Scenario 1 cleanly without spoiling the hazard type
    showScenarioIntro(1, getTotalBuiltinClips());
  };

  const captureInlineCalibSample = () => {
    if (!isInlineCalibActive()) return;
    const d = getEmaGazeDeltas ? getEmaGazeDeltas() : { x: 0, y: 0 };
    const done = gazeCalibration.recordSample(d.x, d.y);
    if (done) {
      finishInlineCalibration(false);
    } else {
      renderInlineCalibDots();
    }
  };

  if (btnInlineCalibSkip) {
    btnInlineCalibSkip.addEventListener('click', () => finishInlineCalibration(true));
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && isInlineCalibActive()) {
      e.preventDefault();
      e.stopPropagation();
      captureInlineCalibSample();
    }
  }, true);

  const enterTestPage = () => {
    if (coverEl) coverEl.style.display = 'none';
    if (landingEl) landingEl.style.display = 'none';
    if (appEl) appEl.style.display = 'flex';
    testStartTime = performance.now();
    // STRICT MANUAL CONTROL: start cleanly stopped at 0 km/h (no auto-cruise!)
    car.setCruiseSpeedKmh(null);
    car.setSpeedKmh(0);
    loadBuiltinClip(0);
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
      // Run 9-point gaze calibration INSIDE the exact video box right after Instructions!
      startInlineCalibration();
    }, 80);
  };
  if (btnProceed) btnProceed.addEventListener('click', enterTestPage);

  // Navigation Tabs (All wired to real views / modals!)
  const navBtns = document.querySelectorAll('.nav-btn');
  const appBody = document.querySelector('.app-body-layout');
  const welcomeModal = document.getElementById('welcome-manual-modal');
  const chkWelcomeHide = document.getElementById('chk-welcome-dont-show');
  const openWelcome = () => {
    showLanding();
  };
  const closeWelcome = () => {
    enterTestPage();
  };

  // Do NOT pop the secondary modal over the full-screen landing page on initial load

  const btnHdrGuide = document.getElementById('btn-hdr-guide');
  if (btnHdrGuide) btnHdrGuide.addEventListener('click', openWelcome);
  const btnWelcomeStart = document.getElementById('btn-welcome-start');
  if (btnWelcomeStart) btnWelcomeStart.addEventListener('click', closeWelcome);
  const btnWelcomeCloseX = document.getElementById('btn-welcome-close-x');
  if (btnWelcomeCloseX) btnWelcomeCloseX.addEventListener('click', closeWelcome);
  const btnWelcomeViva = document.getElementById('btn-welcome-viva');
  if (btnWelcomeViva) {
    btnWelcomeViva.addEventListener('click', () => {
      closeWelcome();
      const vm = document.getElementById('gemini-viva-modal');
      if (vm) vm.classList.add('active');
    });
  }
  if (welcomeModal) {
    welcomeModal.addEventListener('click', (e) => {
      if (e.target === welcomeModal) closeWelcome();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && welcomeModal && welcomeModal.classList.contains('active')) {
      closeWelcome();
    }
  });

  const settingsModal = document.getElementById('settings-modal');
  const openSettings = () => { if (settingsModal) settingsModal.classList.add('active'); };
  const closeSettings = () => { if (settingsModal) settingsModal.classList.remove('active'); };

  const btnHdrSettings = document.getElementById('btn-hdr-settings');
  if (btnHdrSettings) btnHdrSettings.addEventListener('click', openSettings);
  const btnCloseSettings = document.getElementById('btn-close-settings');
  const btnCloseSettingsX = document.getElementById('btn-close-settings-x');
  if (btnCloseSettings) btnCloseSettings.addEventListener('click', closeSettings);
  if (btnCloseSettingsX) btnCloseSettingsX.addEventListener('click', closeSettings);
  if (settingsModal) settingsModal.addEventListener('click', (e) => { if (e.target === settingsModal) closeSettings(); });

  // Settings Controls
  document.querySelectorAll('.set-opt-btn[data-quality]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.set-opt-btn[data-quality]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (window.setQuality) window.setQuality(btn.getAttribute('data-quality'));
    });
  });
  document.querySelectorAll('.set-opt-btn[data-simspeed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.set-opt-btn[data-simspeed]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      CONFIG.simSpeedMultiplier = parseFloat(btn.getAttribute('data-simspeed')) || 1.0;
    });
  });
  const chkGrade = document.getElementById('chk-dashcam-grade');
  if (chkGrade) {
    chkGrade.addEventListener('change', () => {
      const cc = document.getElementById('canvas-container');
      if (cc) cc.classList.toggle('dashcam-graded', chkGrade.checked);
    });
  }
  const chkSetBoxes = document.getElementById('chk-settings-boxes');
  if (chkSetBoxes) {
    chkSetBoxes.addEventListener('change', () => {
      const active = toggleObstacleBoxes(chkSetBoxes.checked);
      const b = document.getElementById('btn-toggle-boxes');
      if (b) {
        b.textContent = active ? '📦 Boxes: On' : '📦 Boxes';
        b.style.color = active ? '#00d2b4' : '#94a3b8';
      }
    });
  }
  const btnSetReset = document.getElementById('btn-settings-reset-sim');
  if (btnSetReset) {
    btnSetReset.addEventListener('click', () => {
      resetSimulationWorld();
      closeSettings();
    });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      if (tab === 'mamba') {
        openMambaModal();
        return;
      }
      if (tab === 'analytics') {
        activeScorecardTab = 'FINAL';
        openModal();
        return;
      }
      if (tab === 'guide') {
        openWelcome();
        return;
      }
      if (tab === 'settings') {
        openSettings();
        return;
      }
      navBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (appBody) {
        appBody.classList.remove('focus-road', 'focus-monitoring', 'focus-hazards');
      }
      setTimeout(() => window.dispatchEvent(new Event('resize')), 60);
    });
  });

  // Real Dashcam Video Mode Wiring
  const dashcamFileInput = document.getElementById('dashcam-file-input');
  const btnDashcamMode = document.getElementById('btn-toggle-dashcam-mode');
  const btnVidPlayPause = document.getElementById('btn-vid-playpause');
  const btnVidChange = document.getElementById('btn-vid-change');
  const btnVidExit = document.getElementById('btn-vid-exit');

  // CARLA / Unreal Engine Mode Wiring
  const btnCarlaMode = document.getElementById('btn-toggle-carla-mode');
  if (btnCarlaMode) {
    btnCarlaMode.addEventListener('click', () => {
      setRoadMode(getRoadMode() === 'CARLA' ? 'SIM' : 'CARLA');
    });
  }
  const btnCarlaReconnect = document.getElementById('btn-carla-reconnect');
  if (btnCarlaReconnect) btnCarlaReconnect.addEventListener('click', () => connectCarla());
  const btnCarlaFallback3d = document.getElementById('btn-carla-fallback-3d');
  if (btnCarlaFallback3d) btnCarlaFallback3d.addEventListener('click', () => setRoadMode('SIM'));
  const btnCarlaFallbackVid = document.getElementById('btn-carla-fallback-vid');
  if (btnCarlaFallbackVid) btnCarlaFallbackVid.addEventListener('click', () => setRoadMode('VIDEO'));
  const btnCarlaAuto = document.getElementById('btn-carla-autopilot');
  if (btnCarlaAuto) {
    btnCarlaAuto.addEventListener('click', () => {
      const next = !getCarlaAutopilot();
      sendCarlaAutopilot(next);
      btnCarlaAuto.classList.toggle('active', next);
      btnCarlaAuto.textContent = next ? '🤖 Auto: ON' : '🤖 Auto';
    });
  }
  const btnCarlaCam = document.getElementById('btn-carla-cam');
  if (btnCarlaCam) {
    btnCarlaCam.addEventListener('click', () => {
      const next = getCarlaCamera() === 'dashcam' ? 'chase' : 'dashcam';
      sendCarlaCamera(next);
      btnCarlaCam.textContent = next === 'chase' ? '🎥 Dashcam' : '🎥 Chase';
    });
  }
  const btnCarlaReset = document.getElementById('btn-carla-reset');
  if (btnCarlaReset) btnCarlaReset.addEventListener('click', () => sendCarlaReset());
  document.querySelectorAll('.carla-weather-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.carla-weather-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      sendCarlaWeather(btn.getAttribute('data-weather'));
    });
  });

  // License Reaction Test Toggle & Manual Trigger
  const btnVidTestToggle = document.getElementById('btn-vid-test-toggle');
  if (btnVidTestToggle) {
    btnVidTestToggle.addEventListener('click', () => {
      const next = !isLicenseTestEnabled();
      setLicenseTestEnabled(next);
      btnVidTestToggle.textContent = next ? 'Test ON' : 'Test OFF';
      btnVidTestToggle.classList.toggle('dc-test-active', next);
    });
  }
  const btnVidTriggerQuiz = document.getElementById('btn-vid-trigger-quiz');
  if (btnVidTriggerQuiz) {
    btnVidTriggerQuiz.addEventListener('click', () => {
      triggerChallenge('PEDESTRIAN', 'Pedestrian crossing ahead', 'MANUAL');
    });
  }

  // Built-in real dashcam clip switcher (Prev / Next / Direct pills)
  const btnVidPrev = document.getElementById('btn-vid-prev');
  const btnVidNext = document.getElementById('btn-vid-next');
  if (btnVidPrev) {
    btnVidPrev.addEventListener('click', () => {
      prevBuiltinClip();
      const pp = document.getElementById('btn-vid-playpause');
      if (pp) pp.textContent = '⏸';
    });
  }
  if (btnVidNext) {
    btnVidNext.addEventListener('click', () => {
      nextBuiltinClip();
      const pp = document.getElementById('btn-vid-playpause');
      if (pp) pp.textContent = '⏸';
    });
  }
  document.querySelectorAll('.dc-clip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-clip-idx')) || 0;
      loadBuiltinClip(idx);
      const pp = document.getElementById('btn-vid-playpause');
      if (pp) pp.textContent = '⏸';
    });
  });

  if (btnDashcamMode && dashcamFileInput) {
    btnDashcamMode.addEventListener('click', () => {
      if (getRoadMode() === 'VIDEO') {
        setRoadMode('SIM');
      } else {
        car.setCruiseSpeedKmh(null);
        loadBuiltinClip(0);
      }
    });
    dashcamFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadVideoFile(file);
      dashcamFileInput.value = '';
    });
  }
  if (btnVidPlayPause) {
    btnVidPlayPause.addEventListener('click', () => {
      const playing = toggleVideoPlayPause();
      btnVidPlayPause.textContent = playing ? '⏸' : '▶';
    });
  }
  if (btnVidChange && dashcamFileInput) {
    btnVidChange.addEventListener('click', () => dashcamFileInput.click());
  }
  if (btnVidExit) {
    btnVidExit.addEventListener('click', () => setRoadMode('SIM'));
  }
  document.querySelectorAll('.dc-speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dc-speed-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const rate = parseFloat(btn.getAttribute('data-rate')) || 1;
      setVideoPlaybackRate(rate);
      car.setSpeedKmh(Math.round(55 * rate));
    });
  });

  // Seatbelt Quick Toggle Button
  const btnSeatbelt = document.getElementById('btn-seatbelt-toggle');
  if (btnSeatbelt) {
    btnSeatbelt.addEventListener('click', () => {
      const state = car.toggleSeatbelt();
      handleSeatbeltToggle(state);
    });
  }

  // View All links
  const btnViewHazards = document.getElementById('btn-view-all-hazards');
  if (btnViewHazards) {
    btnViewHazards.addEventListener('click', () => {
      activeScorecardTab = 'PRACTICAL';
      openModal();
    });
  }
  const btnViewEvents = document.getElementById('btn-view-all-events');
  if (btnViewEvents) {
    btnViewEvents.addEventListener('click', () => {
      activeScorecardTab = 'PRACTICAL';
      openModal();
    });
  }

  // Manual Controls D-Pad (Fixed steering direction + safe release on leave/touch!)
  const btnUp = document.getElementById('ctrl-btn-up');
  const btnDown = document.getElementById('ctrl-btn-down');
  const btnLeft = document.getElementById('ctrl-btn-left');
  const btnRight = document.getElementById('ctrl-btn-right');
  const btnBrake = document.getElementById('ctrl-btn-brake');
  const btnAuto = document.getElementById('ctrl-btn-auto');

  const bindHold = (el, onPress, onRelease) => {
    if (!el) return;
    el.addEventListener('mousedown', onPress);
    el.addEventListener('mouseup', onRelease);
    el.addEventListener('mouseleave', onRelease);
    el.addEventListener('touchstart', (e) => { e.preventDefault(); onPress(); }, { passive: false });
    el.addEventListener('touchend', onRelease);
    el.addEventListener('touchcancel', onRelease);
  };

  bindHold(btnUp, () => setVirtualThrottle(1.0), () => setVirtualThrottle(0.0));
  bindHold(btnDown, () => setVirtualBrake(0.85), () => setVirtualBrake(0.0));
  bindHold(btnLeft, () => setVirtualSteer(-1.0), () => setVirtualSteer(0.0)); // Fixed: -1 steers Screen Left!
  bindHold(btnRight, () => setVirtualSteer(1.0), () => setVirtualSteer(0.0)); // Fixed: +1 steers Screen Right!
  bindHold(btnBrake, () => setVirtualBrake(1.0), () => setVirtualBrake(0.0));

  if (btnAuto) {
    let isAuto = false;
    btnAuto.addEventListener('click', () => {
      isAuto = !isAuto;
      btnAuto.classList.toggle('active', isAuto);
      if (isAuto) {
        car.setSpeedKmh(42);
        btnAuto.textContent = 'Cruise';
        logRecentEvent('🤖', 'Cruise control engaged (42 km/h)', 'Info');
      } else {
        car.setCruiseSpeedKmh(null);
        btnAuto.textContent = 'Auto';
      }
    });
  }

  // Camera & Driver Pose Controls
  const camToggleBtn = document.getElementById('btn-cabin-toggle-camera');
  if (camToggleBtn) {
    camToggleBtn.addEventListener('click', () => {
      toggleCabinWebcam();
    });
  }

  const btnToggleVoice = document.getElementById('btn-toggle-voice');
  if (btnToggleVoice) {
    btnToggleVoice.addEventListener('click', () => {
      const isMuted = voiceNavigator.toggleMute();
      updateVoiceButtonState(isMuted);
    });
  }

  const btnToggleBoxes = document.getElementById('btn-toggle-boxes');
  if (btnToggleBoxes) {
    btnToggleBoxes.addEventListener('click', () => {
      const active = toggleObstacleBoxes();
      btnToggleBoxes.textContent = active ? 'Boxes On' : 'Boxes Off';
      btnToggleBoxes.classList.toggle('is-active', active);
    });
  }

  const btnToggleCameraView = document.getElementById('btn-toggle-camera-view');
  if (btnToggleCameraView) {
    btnToggleCameraView.addEventListener('click', () => {
      triggerCameraToggle();
    });
  }

  const btnCyclePose = document.getElementById('btn-cabin-cycle-pose');
  if (btnCyclePose) {
    btnCyclePose.addEventListener('click', () => {
      const nextPose = cycleSimulatedPose();
      const lbl = document.getElementById('lbl-current-pose');
      if (lbl) {
        const poseMap = {
          ROAD_AHEAD: 'Road Ahead',
          LEFT_MIRROR: 'Left Mirror',
          RIGHT_MIRROR: 'Right Mirror',
          PHONE_DISTRACTION: 'Phone (Distracted)',
          DASHBOARD_GLANCE: 'Speedometer',
          REARVIEW_MIRROR: 'Rearview Mirror',
          DROWSY_FATIGUE: 'Drowsy Fatigue',
          EYES_CLOSED: 'Eyes Closed',
          FACE_HIDDEN: 'Face Hidden',
        };
        lbl.textContent = `Pose: ${poseMap[nextPose] || nextPose}`;
      }
    });
  }



  // End Test & Scorecard Modal
  const testModal = document.getElementById('driving-test-modal');
  const btnEndTest = document.getElementById('btn-end-test');
  const btnOpenScorecard = document.getElementById('btn-open-scorecard');
  const btnCloseModal = document.getElementById('btn-modal-close-test');
  const btnCloseModalX = document.getElementById('btn-modal-close-test-x');
  const btnResetModal = document.getElementById('btn-modal-reset-test');
  const tabScorecardFinal = document.getElementById('tab-scorecard-final');
  const tabScorecardTheory = document.getElementById('tab-scorecard-theory');
  const tabScorecardPractical = document.getElementById('tab-scorecard-practical');

  const openModal = () => {
    // Unlock whenever candidate has ANY real driving data (3D, Video, signs, violations) OR Viva answer
    const snap = computeAssessmentSnapshot();
    if (!snap.hasDriveData && snap.vivaSummary.answered === 0) {
      const atf = document.getElementById('attend-test-first-modal');
      if (atf) atf.classList.add('active');
      return;
    }
    renderDrivingTestScorecard();
    if (testModal) testModal.classList.add('active');
  };
  const closeModal = () => {
    if (testModal) testModal.classList.remove('active');
  };

  // Wire Attend Test First modal buttons
  const atfModal = document.getElementById('attend-test-first-modal');
  const closeAtf = () => { if (atfModal) atfModal.classList.remove('active'); };
  const btnAtfClose = document.getElementById('btn-atf-close');
  const btnAtfDrive = document.getElementById('btn-atf-drive');
  const btnAtfViva = document.getElementById('btn-atf-viva');
  if (btnAtfClose) btnAtfClose.addEventListener('click', closeAtf);
  if (btnAtfDrive) btnAtfDrive.addEventListener('click', closeAtf);
  if (btnAtfViva) {
    btnAtfViva.addEventListener('click', () => {
      closeAtf();
      const vm = document.getElementById('gemini-viva-modal');
      if (vm) vm.classList.add('active');
    });
  }
  if (atfModal) {
    atfModal.addEventListener('click', (e) => { if (e.target === atfModal) closeAtf(); });
  }

  // Wire distinct Final Scorecard CTA button in left sidebar
  const navScorecardCta = document.getElementById('nav-scorecard-cta');
  if (navScorecardCta) {
    navScorecardCta.addEventListener('click', () => {
      activeScorecardTab = 'FINAL';
      openModal();
    });
  }

  if (tabScorecardFinal) {
    tabScorecardFinal.addEventListener('click', () => {
      activeScorecardTab = 'FINAL';
      renderDrivingTestScorecard();
    });
  }

  if (tabScorecardTheory) {
    tabScorecardTheory.addEventListener('click', () => {
      activeScorecardTab = 'THEORY';
      renderDrivingTestScorecard();
    });
  }
  if (tabScorecardPractical) {
    tabScorecardPractical.addEventListener('click', () => {
      activeScorecardTab = 'PRACTICAL';
      renderDrivingTestScorecard();
    });
  }

  const btnScorecardTakeViva = document.getElementById('btn-scorecard-take-viva');
  if (btnScorecardTakeViva) {
    btnScorecardTakeViva.addEventListener('click', () => {
      closeModal();
      openViva();
    });
  }

  if (btnEndTest) {
    btnEndTest.addEventListener('click', () => {
      activeScorecardTab = 'FINAL';
      openModal();
    });
  }
  if (btnOpenScorecard) btnOpenScorecard.addEventListener('click', openModal);
  if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
  if (btnCloseModalX) btnCloseModalX.addEventListener('click', closeModal);

  if (btnResetModal) {
    btnResetModal.addEventListener('click', () => {
      if (activeScorecardTab === 'THEORY') {
        indianTrafficRules.reset();
        renderFlashcardUI();
        renderDrivingTestScorecard();
        closeModal();
        openViva();
      } else if (activeScorecardTab === 'FINAL') {
        indianTrafficRules.reset();
        renderFlashcardUI();
        resetSimulationWorld();
        if (getRoadMode() === 'VIDEO') {
          loadBuiltinClip(0);
        }
        car.setCruiseSpeedKmh(null);
        car.setSpeedKmh(0);
        renderDrivingTestScorecard();
        closeModal();
      } else {
        resetSimulationWorld();
        renderDrivingTestScorecard();
        closeModal();
      }
    });
  }

  // =========================================================================
  // 9-POINT SCREEN GAZE CALIBRATION
  // =========================================================================
  const calibModal = document.getElementById('gaze-calibration-modal');
  const btnOpenCalib = document.getElementById('btn-cabin-calibrate-gaze');
  const btnCloseCalib = document.getElementById('btn-close-calibration');
  const btnSampleNow = document.getElementById('btn-calib-sample-now');
  const btnAutoCycle = document.getElementById('btn-calib-auto-cycle');
  const calibContainer = document.getElementById('calibration-dots-container');
  const lblCalibStep = document.getElementById('calib-step-indicator');
  const lblCalibStatus = document.getElementById('lbl-calibration-status');
  let autoCycleTimer = null;

  function renderCalibrationPoints() {
    if (!calibContainer) return;
    calibContainer.innerHTML = '';
    const points = gazeCalibration.points;
    const currentIdx = gazeCalibration.currentPointIndex;

    points.forEach((pt, idx) => {
      const dot = document.createElement('div');
      dot.className = `calib-target-dot ${idx === currentIdx ? 'active' : ''} ${idx < currentIdx ? 'completed' : ''}`;
      dot.style.left = `${pt.x * 100}%`;
      dot.style.top = `${pt.y * 100}%`;
      dot.title = `Calibration Point ${idx + 1} (${pt.label})`;
      dot.innerHTML = `<div class="ring-outer"></div><div class="dot-core"></div>`;

      dot.addEventListener('click', () => {
        captureCalibrationSample();
      });

      calibContainer.appendChild(dot);
    });

    if (lblCalibStep) {
      lblCalibStep.textContent = `Point ${currentIdx + 1} of ${points.length}`;
    }
  }

  function captureCalibrationSample() {
    const deltas = getEmaGazeDeltas ? getEmaGazeDeltas() : { x: 0, y: 0 };
    const isCompleted = gazeCalibration.recordSample(deltas.x, deltas.y);

    if (isCompleted) {
      if (autoCycleTimer) clearInterval(autoCycleTimer);
      if (calibModal) calibModal.classList.remove('active');
      const rms = gazeCalibration.calibrationMatrix.rmsErrorPx;
      if (lblCalibStatus) {
        lblCalibStatus.textContent = `Calibrated (${rms}px RMS)`;
      }
      logRecentEvent('🎯', `9-Pt Gaze Calibration complete (RMS: ${rms}px)`, 'High');
    } else {
      renderCalibrationPoints();
    }
  }

  const openCalibration = () => {
    startInlineCalibration();
  };

  const closeCalibration = () => {
    if (autoCycleTimer) clearInterval(autoCycleTimer);
    if (calibModal) calibModal.classList.remove('active');
  };

  if (btnOpenCalib) btnOpenCalib.addEventListener('click', openCalibration);
  if (btnCloseCalib) btnCloseCalib.addEventListener('click', closeCalibration);
  if (btnSampleNow) btnSampleNow.addEventListener('click', captureCalibrationSample);

  if (btnAutoCycle) {
    btnAutoCycle.addEventListener('click', () => {
      if (autoCycleTimer) clearInterval(autoCycleTimer);
      autoCycleTimer = setInterval(() => {
        captureCalibrationSample();
        if (gazeCalibration.isCalibrated) {
          clearInterval(autoCycleTimer);
        }
      }, 950);
    });
  }

  // =========================================================================
  // ESP32 HAPTIC FEEDBACK MONITOR
  // =========================================================================
  const btnEsp32Connect = document.getElementById('btn-esp32-connect');
  const btnEsp32Test = document.getElementById('btn-esp32-test-pulse');
  const esp32DutyVal = document.getElementById('esp32-duty-val');
  const esp32MotorRing = document.getElementById('esp32-motor-ring');
  const esp32LastCmd = document.getElementById('esp32-last-cmd');
  const esp32SerialLog = document.getElementById('esp32-serial-log');
  const esp32ModeLabel = document.getElementById('esp32-mode-label');

  if (btnEsp32Connect) {
    btnEsp32Connect.addEventListener('click', async () => {
      const res = await esp32Haptics.connect();
      if (esp32ModeLabel) {
        esp32ModeLabel.textContent = res.mode === 'PHYSICAL_SERIAL' ? 'USB COM Port @ 115200' : 'Virtual ESP32 Simulator';
      }
      logRecentEvent('📳', `ESP32 Haptics: ${res.mode}`, 'Info');
    });
  }

  if (btnEsp32Test) {
    btnEsp32Test.addEventListener('click', () => {
      esp32Haptics.triggerHaptic('ALERT', 300, 75);
    });
  }

  esp32Haptics.onStateChange = (state) => {
    if (esp32DutyVal) esp32DutyVal.textContent = `${state.dutyCycle}%`;
    if (esp32MotorRing) {
      esp32MotorRing.classList.toggle('vibrating', state.isVibrating);
    }
    if (esp32LastCmd) esp32LastCmd.textContent = state.lastCommand;
    if (esp32SerialLog && state.history && state.history.length > 0) {
      esp32SerialLog.innerHTML = state.history
        .map((h) => `<div class="serial-log-line">> ${h.timestamp} | ${h.command} (${h.dutyCycle})</div>`)
        .join('');
    }
  };

  // =========================================================================
  // =========================================================================
  // RTO INDIAN TRAFFIC RULES & SIGN IDENTIFICATION FLASHCARDS CONTROLLER
  // =========================================================================
  const vivaModal = document.getElementById('gemini-viva-modal');
  const btnOpenViva = document.getElementById('btn-open-viva');
  const btnCloseViva = document.getElementById('btn-modal-close-viva');
  const btnCloseVivaX = document.getElementById('btn-modal-close-viva-x');

  const fcCategoryBadge = document.getElementById('fc-category-badge');
  const fcProgressCounter = document.getElementById('fc-progress-counter');
  const fcCardCatLabel = document.getElementById('fc-card-cat-label');
  const fcScoreMini = document.getElementById('fc-score-mini');
  const fcSignContainer = document.getElementById('fc-sign-container');
  const fcCardTitle = document.getElementById('fc-card-title');
  const fcCardQuestion = document.getElementById('fc-card-question');
  const fcOptionsList = document.getElementById('fc-options-list');
  const fcRevealedPanel = document.getElementById('fc-revealed-panel');
  const fcRuleCitation = document.getElementById('fc-rule-citation');
  const fcExplanationText = document.getElementById('fc-explanation-text');

  const btnFcPrev = document.getElementById('btn-fc-prev');
  const btnFcFlip = document.getElementById('btn-fc-flip');
  const btnFcNext = document.getElementById('btn-fc-next');
  const btnFcShuffle = document.getElementById('btn-fc-shuffle');
  const btnFcReset = document.getElementById('btn-fc-reset');
  const btnModeFlashcard = document.getElementById('btn-mode-flashcard');
  const btnModeQuiz = document.getElementById('btn-mode-quiz');
  const fcCatFilters = document.getElementById('fc-cat-filters');

  function renderFlashcardUI() {
    const card = indianTrafficRules.getCurrentCard();
    if (!card) return;

    const summary = indianTrafficRules.getScoreSummary();

    // 1. Meta & Header
    if (fcCategoryBadge) fcCategoryBadge.textContent = card.categoryLabel;
    if (fcProgressCounter) {
      fcProgressCounter.textContent = `Question ${indianTrafficRules.currentIndex + 1} of ${indianTrafficRules.cards.length}`;
    }
    if (fcCardCatLabel) fcCardCatLabel.textContent = card.categoryLabel;
    if (fcScoreMini) {
      fcScoreMini.textContent = `Score: ${summary.correct} / ${summary.answered} (${summary.scorePct}%)`;
    }

    // 5. Check answered state or flipped state BEFORE rendering title (never spoil sign name!)
    const answerRecord = indianTrafficRules.getAnswer(card.id);
    const isAnswered = answerRecord !== null;
    const isFlipped = indianTrafficRules.isFlipped;

    // 2. Title & Question — hide sign/rule name until answered or flipped (true RTO Learner's Test!)
    if (fcCardTitle) {
      if (isAnswered || isFlipped) {
        fcCardTitle.textContent = card.title;
      } else {
        fcCardTitle.textContent = card.signSvg
          ? 'Identify This Traffic Sign'
          : 'Traffic Rule Question';
      }
    }
    if (fcCardQuestion) {
      if (!isAnswered && !isFlipped && card.signSvg) {
        fcCardQuestion.textContent = 'Look carefully at the road sign shown. What does this sign mean and what is the required driver action?';
      } else {
        fcCardQuestion.textContent = card.question;
      }
    }

    // 3. Visual Traffic Sign Display
    if (fcSignContainer) {
      if (card.signSvg) {
        fcSignContainer.style.display = 'flex';
        fcSignContainer.innerHTML = card.signSvg;
      } else {
        fcSignContainer.style.display = 'flex';
        fcSignContainer.innerHTML = `<span style="font-size: 13px; color:#9ca3af; font-weight:600; text-transform:uppercase; letter-spacing:0.06em;">Rule</span>`;
      }
    }

    // 4. Citation & Explanation
    if (fcRuleCitation) fcRuleCitation.textContent = card.ruleCitation || 'Indian Motor Vehicles Act';
    if (fcExplanationText) fcExplanationText.textContent = card.explanation;

    if (fcRevealedPanel) {
      fcRevealedPanel.style.display = (isAnswered || isFlipped) ? 'flex' : 'none';
    }

    // 6. Render Multiple Choice Options
    if (fcOptionsList) {
      fcOptionsList.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D'];

      card.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'flashcard-option-btn';

        if (isAnswered) {
          if (idx === card.correctIndex) {
            btn.classList.add('correct');
          } else if (idx === answerRecord.selectedIndex) {
            btn.classList.add('wrong');
          }
          btn.disabled = true;
        } else if (isFlipped && idx === card.correctIndex) {
          btn.classList.add('correct');
        }

        btn.innerHTML = `<span class="opt-badge">${letters[idx]}</span> <span>${optText}</span>`;

        btn.addEventListener('click', () => {
          if (isAnswered) return;
          indianTrafficRules.submitAnswer(card.id, idx);
          renderFlashcardUI();
          renderDrivingTestScorecard();
        });

        fcOptionsList.appendChild(btn);
      });
    }

    // 7. Navigation Buttons
    if (btnFcPrev) btnFcPrev.disabled = indianTrafficRules.currentIndex === 0;
    if (btnFcNext) btnFcNext.disabled = indianTrafficRules.currentIndex === indianTrafficRules.cards.length - 1;
    if (btnFcFlip) {
      btnFcFlip.textContent = isFlipped ? '🔄 Hide Answer' : '🔄 Flip / Show Answer';
    }
  }

  const openViva = () => {
    if (vivaModal) vivaModal.classList.add('active');
    renderFlashcardUI();
  };

  const closeViva = () => {
    if (vivaModal) vivaModal.classList.remove('active');
  };

  if (btnOpenViva) btnOpenViva.addEventListener('click', () => openViva());
  if (btnCloseViva) btnCloseViva.addEventListener('click', closeViva);
  if (btnCloseVivaX) btnCloseVivaX.addEventListener('click', closeViva);

  if (btnFcPrev) {
    btnFcPrev.addEventListener('click', () => {
      indianTrafficRules.prevCard();
      renderFlashcardUI();
    });
  }

  if (btnFcNext) {
    btnFcNext.addEventListener('click', () => {
      indianTrafficRules.nextCard();
      renderFlashcardUI();
    });
  }

  if (btnFcFlip) {
    btnFcFlip.addEventListener('click', () => {
      indianTrafficRules.flipCard();
      renderFlashcardUI();
    });
  }

  if (btnFcShuffle) {
    btnFcShuffle.addEventListener('click', () => {
      indianTrafficRules.shuffle();
      renderFlashcardUI();
    });
  }

  if (btnFcReset) {
    btnFcReset.addEventListener('click', () => {
      indianTrafficRules.reset();
      renderFlashcardUI();
      renderDrivingTestScorecard();
    });
  }

  if (btnModeFlashcard) {
    btnModeFlashcard.addEventListener('click', () => {
      indianTrafficRules.setMode('FLASHCARD');
      btnModeFlashcard.classList.add('active');
      if (btnModeQuiz) btnModeQuiz.classList.remove('active');
      renderFlashcardUI();
    });
  }

  if (btnModeQuiz) {
    btnModeQuiz.addEventListener('click', () => {
      indianTrafficRules.setMode('QUIZ');
      btnModeQuiz.classList.add('active');
      if (btnModeFlashcard) btnModeFlashcard.classList.remove('active');
      renderFlashcardUI();
    });
  }

  if (fcCatFilters) {
    const filterBtns = fcCatFilters.querySelectorAll('.cat-filter-btn');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-cat');
        indianTrafficRules.setCategory(cat);
        renderFlashcardUI();
      });
    });
  }

  const btnVivaViewScorecard = document.getElementById('btn-viva-view-scorecard');
  if (btnVivaViewScorecard) {
    btnVivaViewScorecard.addEventListener('click', () => {
      closeViva();
      activeScorecardTab = 'THEORY';
      renderDrivingTestScorecard();
      openModal();
    });
  }

  // =========================================================================
  // OFFLINE SCENARIO CYCLER (YOLOv8 + Vision Mamba)
  // =========================================================================
  const btnCycleScenario = document.getElementById('btn-cycle-scenario');
  const lblScenario = document.getElementById('lbl-current-scenario');
  if (btnCycleScenario) {
    btnCycleScenario.addEventListener('click', () => {
      scenarioEngine.nextScenario();
      const state = scenarioEngine.getState();
      if (lblScenario && state.activeScenario) {
        lblScenario.textContent = state.activeScenario.name;
      }
      logRecentEvent('🏙️', `Scenario switched: ${state.activeScenario.name}`, 'Info');
    });
  }

  scenarioEngine.onTrialCompleted = (trial) => {
    logRecentEvent('🏁', `Trial ${trial.scenarioName}: ${trial.outcome} (Fixation: ${trial.firstFixationLatencyMs}ms)`, 'High');
  };

  scenarioEngine.onAlertOnset = (scenario) => {
    logRecentEvent('⚠️', `HAZARD ALERT ONSET: ${scenario.name} - Alert-to-Freeze window open`, 'High');
  };

  // Automatic Viva Summon upon Multi-Hazard Failures (2 to 3 hazard infractions)
  scenarioEngine.onTestFailedDueToHazards = (failData) => {
    logRecentEvent('🚨', `Test Disqualified: ${failData.failedOccurrences} hazard failures. Summoning Viva Examiner.`, 'High');
    setTimeout(() => {
      openViva({
        isTestDisqualified: true,
        totalOccurrences: failData.totalOccurrences,
        failedOccurrences: failData.failedOccurrences,
        scenarioName: failData.lastTrial ? failData.lastTrial.scenarioName : 'Emergency Hazard Encounter',
        firstFixationLatencyMs: failData.lastTrial ? failData.lastTrial.firstFixationLatencyMs : 1450,
        secondaryDwellMs: failData.lastTrial ? failData.lastTrial.secondaryDwellMs : 60,
        outcome: 'COLLISION',
      });
    }, 700);
  };

  // Vision Mamba Neural Inspector Modal
  const mambaModal = document.getElementById('vision-mamba-modal');
  const btnOpenMamba = document.getElementById('btn-open-mamba-modal');
  const btnCloseMamba = document.getElementById('btn-modal-close-mamba');
  const btnCloseMambaX = document.getElementById('btn-modal-close-mamba-x');

  const openMambaModal = () => {
    if (mambaModal) {
      mambaModal.classList.add('active');
      const mambaCanvas = document.getElementById('mamba-heatmap-canvas');
      if (mambaCanvas) {
        visionMamba.renderTokenActivationHeatmap(mambaCanvas, detectedHazardsCache, { x: gaze.x, y: gaze.y });
      }
    }
  };
  const closeMambaModal = () => {
    if (mambaModal) mambaModal.classList.remove('active');
  };

  if (btnOpenMamba) btnOpenMamba.addEventListener('click', openMambaModal);
  if (btnCloseMamba) btnCloseMamba.addEventListener('click', closeMambaModal);
  if (btnCloseMambaX) btnCloseMambaX.addEventListener('click', closeMambaModal);

  if (mambaModal) {
    mambaModal.addEventListener('click', (e) => {
      if (e.target === mambaModal) closeMambaModal();
    });
  }
  if (testModal) {
    testModal.addEventListener('click', (e) => {
      if (e.target === testModal) closeModal();
    });
  }
  if (calibModal) {
    calibModal.addEventListener('click', (e) => {
      if (e.target === calibModal) closeCalibration();
    });
  }
  if (vivaModal) {
    vivaModal.addEventListener('click', (e) => {
      if (e.target === vivaModal) closeViva();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMambaModal();
      closeModal();
      closeCalibration();
      closeViva();
      closeSettings();
    }
    if (e.key === ' ' && calibModal && calibModal.classList.contains('active')) {
      e.preventDefault();
      captureCalibrationSample();
    }
  });

  // Simulated Eye Pause Test Buttons
  const btnSimEyes = document.getElementById('btn-cabin-simulate-eyes');
  const lblSimEyes = document.getElementById('lbl-simulate-eyes');
  const btnResumeEyes = document.getElementById('btn-quick-resume-eyes');

  function handleEyeToggle() {
    const nextState = toggleSimulatedEyesState();
    if (lblSimEyes) {
      lblSimEyes.textContent = nextState === 'OPEN' ? 'Test Eyes: Open' : (nextState === 'CLOSED' ? 'Test Eyes: Closed (Paused)' : 'Test Eyes: Hidden (Paused)');
    }
    if (btnSimEyes) btnSimEyes.classList.toggle('active', nextState !== 'OPEN');
  }

  if (btnSimEyes) btnSimEyes.addEventListener('click', handleEyeToggle);
  if (btnResumeEyes) {
    btnResumeEyes.addEventListener('click', () => {
      forceResumeEyes();
      const pauseOverlay = document.getElementById('eye-pause-overlay');
      if (pauseOverlay) pauseOverlay.style.display = 'none';
      if (lblSimEyes) lblSimEyes.textContent = 'Test Eyes: Open';
      if (btnSimEyes) btnSimEyes.classList.remove('active');
    });
  }

  window.addEventListener('open-mamba-inspector', openMambaModal);

  // Save Report (single binding - fixed duplicate export bug!)
  const btnSave = document.getElementById('btn-save-report');
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      exportSession();
    });
  }
}

/**
 * Starts live real-time header clock.
 */
function startLiveClock() {
  const clockEl = document.getElementById('hdr-live-clock');
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    clockEl.textContent = `${dateStr} ${timeStr}`;
  };
  updateClock();
  setInterval(updateClock, 1000);
}

/**
 * AI Metrics Callback from MediaPipe Iris Detection.
 */
function handleAIMetricsUpdate(metrics) {
  const elEyesOpen = document.getElementById('val-eyes-open');
  const elHeadPose = document.getElementById('val-head-pose');
  const elDrowsiness = document.getElementById('val-drowsiness');
  const elDistraction = document.getElementById('val-distraction');
  const elGazeFocus = document.getElementById('lbl-gaze-focus-target');
  const badgeGazeStatus = document.getElementById('badge-gaze-status');
  const elIrisVector = document.getElementById('val-iris-vector');
  const elBlinkRate = document.getElementById('val-blink-rate');
  const pupilEl = document.getElementById('hero-eye-pupil');

  // Dynamically shift pupil within hero SVG eye
  if (pupilEl) {
    const cx = Math.max(10, Math.min(26, 18 + (metrics.irisDeltaX || 0) * 32));
    const cy = Math.max(12, Math.min(24, 18 + (metrics.irisDeltaY || 0) * 22));
    pupilEl.setAttribute('cx', cx.toFixed(1));
    pupilEl.setAttribute('cy', cy.toFixed(1));
  }

  // 1. Eyes Open & EAR
  const statEyesEl = document.getElementById('stat-eyes-pct');
  const statGazeEl = document.getElementById('stat-gaze');
  if (statEyesEl) statEyesEl.textContent = `${metrics.eyesOpen}%`;
  if (statGazeEl) statGazeEl.textContent = metrics.gazeFocus || 'Road Ahead';
  if (elEyesOpen) {
    const earVal = metrics.avgEar !== undefined ? metrics.avgEar.toFixed(2) : '0.32';
    elEyesOpen.textContent = `${metrics.eyesOpen}% · EAR ${earVal}`;
    elEyesOpen.className = `attn-value ${metrics.eyesOpen < 35 ? 'danger' : 'green'}`;
  }

  // 2. Head Pose with Yaw, Pitch, Roll in degrees
  if (elHeadPose) {
    const yawStr = metrics.yawDeg !== undefined ? (metrics.yawDeg > 0 ? `+${Math.round(metrics.yawDeg)}°` : `${Math.round(metrics.yawDeg)}°`) : '0°';
    const pitchStr = metrics.pitchDeg !== undefined ? (metrics.pitchDeg > 0 ? `+${Math.round(metrics.pitchDeg)}°` : `${Math.round(metrics.pitchDeg)}°`) : '0°';
    elHeadPose.textContent = `${metrics.headPose} (${yawStr}, ${pitchStr})`;
    elHeadPose.className = `attn-value ${Math.abs(metrics.yawDeg || 0) > 20 || (metrics.pitchDeg || 0) < -16 ? 'danger' : 'cyan'}`;
  }

  // 3. Drowsiness with PERCLOS %
  if (elDrowsiness) {
    elDrowsiness.textContent = `${metrics.drowsiness} (PERCLOS ${metrics.perclos || 0}%)`;
    elDrowsiness.className = `attn-value ${metrics.drowsiness === 'Critical' || metrics.drowsiness === 'High' ? 'danger' : (metrics.drowsiness === 'Moderate' ? 'warning' : 'green')}`;
  }

  // 4. Distraction level with off-road duration
  if (elDistraction) {
    const durStr = metrics.offRoadDurationSec && metrics.offRoadDurationSec > 0.4 ? ` (${metrics.offRoadDurationSec.toFixed(1)}s)` : '';
    elDistraction.textContent = `${metrics.distraction}${durStr}`;
    elDistraction.className = `attn-value ${metrics.distraction === 'Critical' || metrics.distraction === 'High' ? 'danger' : (metrics.distraction === 'Moderate' ? 'warning' : 'green')}`;
  }

  // 5. Iris Gaze Vector
  if (elIrisVector) {
    const dx = (metrics.irisDeltaX || 0).toFixed(2);
    const dy = (metrics.irisDeltaY || 0).toFixed(2);
    elIrisVector.textContent = `dx:${dx > 0 ? '+' : ''}${dx}, dy:${dy > 0 ? '+' : ''}${dy}`;
  }

  // 6. Blink Rate
  if (elBlinkRate) {
    elBlinkRate.textContent = `${metrics.blinksPerMin || 16} BPM`;
  }

  // 7. Gaze Focus & Status Badge
  if (elGazeFocus) elGazeFocus.textContent = metrics.gazeFocus;
  if (badgeGazeStatus) {
    badgeGazeStatus.textContent = metrics.gazeStatus;
    badgeGazeStatus.className = `status-pill-small ${metrics.gazeStatus.toLowerCase()}`;
  }

  // 8. Vision Mamba Live Telemetry
  const elMambaAlign = document.getElementById('val-mamba-align');
  const elMambaNorm = document.getElementById('val-mamba-norm');
  if (elMambaAlign && metrics.mambaTelemetry) {
    elMambaAlign.textContent = `${metrics.mambaTelemetry.crossAttentionAlignment}%`;
  }
  if (elMambaNorm && metrics.mambaTelemetry) {
    elMambaNorm.textContent = metrics.mambaTelemetry.ssmHiddenNorm;
  }

  // 9. Track real eye-focus, dwell time & alertness metrics while actively driving
  if (isSimPlaying()) {
    simDriveLog.eyeSamples++;
    simDriveLog.eyesOpenSum += Number(metrics.eyesOpen ?? 100);
    simDriveLog.perclosSum += Number(metrics.perclos ?? 0);
    const isLookingAtRoad = metrics.gazeStatus !== 'Alert' && metrics.distraction !== 'High' && metrics.distraction !== 'Critical';
    if (isLookingAtRoad) {
      simDriveLog.onRoadSamples++;
      if (simDriveLog.dwellStartMs === 0) {
        simDriveLog.dwellStartMs = performance.now();
      }
    } else {
      flushActiveDwell();
    }
  } else {
    flushActiveDwell();
  }

  // 10. Draw Gaze Sparkline
  drawGazeSparkline('gaze-history-sparkline');
}

/**
 * Hazard State Change Callback.
 */
function handleHazardStateChange(event) {
  if (event.type === 'HAZARD_SPOTTED' && event.hazard) {
    const isPed = event.hazard.type === 'PEDESTRIAN' || event.hazard.name === 'PEDESTRIAN';
    const icon = isPed ? '🚶' : '🚗';
    const priority = event.hazard.distanceM < 28 ? 'Medium' : 'Info';
    if (event.reactionTimeMs && event.reactionTimeMs > 0 && event.reactionTimeMs < 5000) {
      simDriveLog.fixationTimesMs.push(event.reactionTimeMs);
      if (simDriveLog.fixationTimesMs.length > 50) simDriveLog.fixationTimesMs.shift();
    }
    logRecentEvent(icon, `${event.hazard.name} spotted (${event.reactionTimeMs} ms)`, priority);
  }
}

/**
 * Main per-frame update loop invoked from main.js render loop.
 */
export function update(data) {
  const {
    speedKmh,
    distanceM,
    currentGear,
    engineRpm,
    allHazards,
    hazardDebug,
  } = data;

  lastKnownSpeedKmh = speedKmh;
  lastKnownDistanceM = distanceM;

  const roundedSpeed = Math.round(speedKmh);

  // Clean Exam Mode Right-Side Live Stats (Speed, Gear, Cars Passed, Hits, Score, Time)
  const stSpeed = document.getElementById('stat-speed');
  const stGear = document.getElementById('stat-gear');
  const stCars = document.getElementById('stat-cars-passed');
  const stHits = document.getElementById('stat-hits');
  const stScore = document.getElementById('stat-score');
  const stTime = document.getElementById('stat-time');
  if (stSpeed && !isCarlaConnected()) stSpeed.textContent = roundedSpeed;
  if (stGear && !isCarlaConnected()) stGear.textContent = currentGear || '1';
  if (stCars) {
    const passed = getRoadMode() === 'VIDEO' ? getCarsPassedCount() : Math.floor((distanceM || 0) / 35);
    stCars.textContent = passed;
  }
  if (stHits && ruleEngine.getViolationCount) stHits.textContent = ruleEngine.getViolationCount();
  const liveSnap = computeAssessmentSnapshot();
  if (stScore) stScore.textContent = liveSnap.drivingScore;

  // Keep left-sidebar Final Scorecard status badge live (Locked -> View / Final XX/100)
  const nscBadge = document.getElementById('nav-scorecard-badge');
  if (nscBadge) {
    if (!liveSnap.hasDriveData && liveSnap.vivaSummary.answered === 0) {
      nscBadge.textContent = 'Locked';
      nscBadge.className = 'nsc-badge locked';
    } else if (liveSnap.allComplete) {
      nscBadge.textContent = `${liveSnap.finalScore}/100`;
      nscBadge.className = `nsc-badge ${liveSnap.isEligible ? 'ready' : 'fail'}`;
    } else {
      nscBadge.textContent = `${liveSnap.finalScore}/100`;
      nscBadge.className = `nsc-badge ${liveSnap.finalScore >= 70 ? 'ready' : 'fail'}`;
    }
  }
  // Track active driving test duration ONLY while actively driving (speed > 1 km/h or pressing pedals)
  // Pauses cleanly when parked at 0 km/h, when eyes are closed/hidden, or while any modal is open!
  const inp = data.input || { steer: 0, throttle: 0, brake: 0, handbrake: 0 };
  const perfNow = performance.now();
  const frameDeltaMs = lastUpdatePerfMs > 0 ? Math.min(200, Math.max(0, perfNow - lastUpdatePerfMs)) : 0;
  lastUpdatePerfMs = perfNow;
  const isActivelyDriving = speedKmh > 1.0 || inp.throttle > 0.08 || inp.brake > 0.08;
  if (isSimPlaying() && !hasAutoLaunchedViva && isActivelyDriving) {
    activeTestElapsedMs += frameDeltaMs;
  }
  const activeElapsedSec = Math.floor(activeTestElapsedMs / 1000);
  const remainingSec = Math.max(0, DRIVING_TEST_DURATION_SEC - activeElapsedSec);

  if (stTime) {
    stTime.textContent = `${String(Math.floor(remainingSec / 60)).padStart(2, '0')}:${String(remainingSec % 60).padStart(2, '0')}`;
  }

  // Smooth auto-upshift while accelerating with W/↑ in BOTH 3D Sim and Real Video modes
  // (Prevents getting stuck at 1st gear rev limiter = 28 km/h! Manual E/Q shifting still works.)
  if (isSimPlaying() && inp.throttle > 0.15 && speedKmh > 0 && currentGear !== '5' && currentGear !== 'R' && currentGear !== 'N') {
    const gearMax = (CONFIG.GEARS[currentGear] && CONFIG.GEARS[currentGear].maxKmh) || 28;
    if (speedKmh >= gearMax - 2) {
      car.shiftUp();
    }
  }

  // Sync live driving speed, steering, throttle, brake & eye-pause directly to the real dashcam video
  if (getRoadMode() === 'VIDEO') {
    syncVideoWithDriving(
      speedKmh,
      isEyesCurrentlyPaused(),
      inp.steer || 0,
      inp.throttle || 0,
      Math.max(inp.brake || 0, inp.handbrake || 0)
    );
  }

  // Auto-launch Traffic Rules Viva after 90 seconds of active driving!
  if (
    activeElapsedSec >= DRIVING_TEST_DURATION_SEC &&
    !hasAutoLaunchedViva &&
    !isSimHazardModalOpen() &&
    !isEyesCurrentlyPaused()
  ) {
    const rqM = document.getElementById('reaction-quiz-modal');
    const rqOpen = Boolean(rqM && rqM.classList.contains('active'));
    if (!rqOpen) {
      hasAutoLaunchedViva = true;
      isPlaying = false;
      car.setCruiseSpeedKmh(null);
      car.setSpeedKmh(0);
      showPositiveReactionToast(
        '90s Driving Test Complete!',
        'Launching Traffic Rules Viva (answer at least 5 questions).'
      );
      logRecentEvent('⏱️', '90-second driving assessment completed — opening Traffic Rules Viva', 'Info');
      setTimeout(() => {
        const vm = document.getElementById('gemini-viva-modal');
        if (vm) vm.classList.add('active');
      }, 650);
    }
  }

  // Dashcam Video Stamp (live speed & clock)
  const dcSpeedStamp = document.getElementById('dc-speed-stamp');
  if (dcSpeedStamp) dcSpeedStamp.textContent = `${roundedSpeed} KM/H`;
  const dcTimestamp = document.getElementById('dc-timestamp');
  if (dcTimestamp && Math.floor(performance.now() / 1000) !== (dcTimestamp._lastSec || -1)) {
    const now = new Date();
    dcTimestamp._lastSec = Math.floor(performance.now() / 1000);
    dcTimestamp.textContent = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${now.toTimeString().slice(0, 8)}`;
  }

  // 1. Top Header Speed & Gear (when CARLA is live, real CARLA telemetry owns these values)
  if (!isCarlaConnected()) {
    const hdrSpeed = document.getElementById('hdr-speed-val');
    if (hdrSpeed) hdrSpeed.textContent = roundedSpeed;

    const hdrGear = document.getElementById('hdr-gear-val');
    const hdrGearLabel = document.getElementById('hdr-gear-label');
    if (hdrGear) hdrGear.textContent = currentGear || 'D';
    if (hdrGearLabel) hdrGearLabel.textContent = currentGear === 'R' ? 'Reverse' : (currentGear === 'N' ? 'Neutral' : 'Drive');
  }

  // 2. Distance to Upcoming Hazard (skip 3D hazard overwrite in Video or CARLA mode)
  if (getRoadMode() === 'SIM') {
    const nearestHazard = (allHazards && allHazards[0]) || null;
    const distVal = nearestHazard ? nearestHazard.distanceM : (Math.max(12, Math.round(120 - (distanceM % 120))));
    const hdrDist = document.getElementById('hdr-dist-hazard');
    if (hdrDist) hdrDist.textContent = distVal;
  }

  // 3. Driving Test Timer (90-second active driving assessment)
  const clampedElapsed = Math.min(DRIVING_TEST_DURATION_SEC, activeElapsedSec);
  const m = String(Math.floor(clampedElapsed / 60)).padStart(2, '0');
  const s = String(clampedElapsed % 60).padStart(2, '0');
  const durM = String(Math.floor(DRIVING_TEST_DURATION_SEC / 60)).padStart(2, '0');
  const durS = String(DRIVING_TEST_DURATION_SEC % 60).padStart(2, '0');
  const hdrTime = document.getElementById('hdr-driving-time');
  const footerTimer = document.getElementById('footer-test-timer');
  if (hdrTime) hdrTime.textContent = `${m}:${s}`;
  if (footerTimer) footerTimer.textContent = `${m}:${s} / ${durM}:${durS}`;

  const footerBar = document.getElementById('footer-test-progress-bar');
  if (footerBar) {
    const pct = Math.min(100, Math.max(2, (clampedElapsed / DRIVING_TEST_DURATION_SEC) * 100));
    footerBar.style.width = `${pct}%`;
  }

  // 4. Test Score & Circular Ring (uses unified Driving + Eye score!)
  const calculatedScore = liveSnap.drivingScore;
  lastKnownScore = calculatedScore;
  const scoreNumEl = document.getElementById('hdr-score-num');
  const scoreRing = document.getElementById('score-ring-progress');
  const scoreVerdict = document.getElementById('hdr-score-verdict');

  if (scoreNumEl) scoreNumEl.textContent = calculatedScore;
  if (scoreRing) {
    // Circumference = 2 * PI * 18 = 113.1
    const offset = 113.1 * (1 - calculatedScore / 100);
    scoreRing.style.strokeDashoffset = offset;
    scoreRing.style.stroke = calculatedScore >= 75 ? '#00d2b4' : (calculatedScore >= 50 ? '#f59e0b' : '#ef4444');
  }
  if (scoreVerdict) {
    scoreVerdict.textContent = calculatedScore >= 75 ? 'Good' : (calculatedScore >= 50 ? 'Warning' : 'Critical');
    scoreVerdict.className = `score-verdict-badge ${calculatedScore >= 75 ? 'good' : (calculatedScore >= 50 ? 'warning' : 'fail')}`;
  }

  // 5. Active Speed Zone & Road Rules HUD Indicator
  const zoneLimitVal = data.signsData ? data.signsData.activeZoneLimit : 50;
  const zoneName = data.signsData ? data.signsData.activeZoneName : 'Urban Zone';
  const isSpeedingInZone = roundedSpeed > zoneLimitVal + 3;

  const hdrZoneLimit = document.getElementById('hdr-zone-limit-val');
  const hdrZoneBadge = document.getElementById('hdr-zone-badge');
  const hdrZoneIcon = document.getElementById('hdr-zone-icon');
  const hdrZoneCard = document.getElementById('hdr-zone-card');

  if (hdrZoneLimit) hdrZoneLimit.textContent = zoneLimitVal;
  if (hdrZoneBadge) {
    if (isSpeedingInZone) {
      hdrZoneBadge.textContent = 'SPEEDING!';
      hdrZoneBadge.className = 'score-verdict-badge fail';
    } else {
      hdrZoneBadge.textContent = zoneLimitVal <= 35 ? 'GO SLOW' : 'COMPLIANT';
      hdrZoneBadge.className = zoneLimitVal <= 35 ? 'score-verdict-badge warning' : 'score-verdict-badge good';
    }
  }
  if (hdrZoneIcon) {
    hdrZoneIcon.textContent = zoneLimitVal <= 30 ? '🚸' : (zoneLimitVal <= 40 ? '⚠️' : '⚡');
  }
  if (hdrZoneCard) {
    hdrZoneCard.style.borderColor = isSpeedingInZone ? 'rgba(239, 68, 68, 0.7)' : '';
  }

  // 6. Evaluate Gaze vs Road Hazards & Traffic Signs via AI Detection Engine
  const container = document.getElementById('canvas-container');
  const w = container ? container.clientWidth : 960;
  const h = container ? container.clientHeight : 540;

  evaluateGazeVsHazards(
    allHazards || [],
    w,
    h,
    data.signsOverlay || [],
    data.upcomingIntersection || null,
    data.carPos ? data.carPos.z : 0
  );

  // 6. Right Sidebar: Vehicle Dynamics 3 Circular Gauges (preserve real CARLA telemetry when connected)
  if (!isCarlaConnected()) {
    const arcSpeed = document.getElementById('arc-speed-val');
    const gaugeArcSpeed = document.getElementById('gauge-arc-speed');
    if (arcSpeed) arcSpeed.textContent = roundedSpeed;
    if (gaugeArcSpeed) {
      const speedPct = Math.min(1.0, roundedSpeed / 120);
      gaugeArcSpeed.style.strokeDashoffset = 88 * (1 - speedPct);
    }

    const arcRpm = document.getElementById('arc-rpm-val');
    const gaugeArcRpm = document.getElementById('gauge-arc-rpm');
    const rpmVal = Math.round(engineRpm || 900 + roundedSpeed * 28);
    if (arcRpm) arcRpm.textContent = rpmVal;
    if (gaugeArcRpm) {
      const rpmPct = Math.min(1.0, rpmVal / 6000);
      gaugeArcRpm.style.strokeDashoffset = 88 * (1 - rpmPct);
    }
  }

  const arcAccel = document.getElementById('arc-accel-val');
  const gaugeArcAccel = document.getElementById('gauge-arc-accel');
  const accelVal = Math.round(CONFIG.CAR.acceleration || 14);
  if (arcAccel) arcAccel.textContent = accelVal;
  if (gaugeArcAccel) {
    const accelPct = Math.min(1.0, accelVal / 30);
    gaugeArcAccel.style.strokeDashoffset = 88 * (1 - accelPct);
  }

  // 7. Update Hazard Detection List in Right Sidebar (in Video mode, dashcamVideo updates it live)
  if (getRoadMode() !== 'VIDEO') {
    detectedHazardsCache = allHazards || [];
    updateHazardSidebarList(allHazards);
  }

  // 8. Update Eye Closure / Occlusion Pause Logic & UI
  const isEyePaused = isEyesCurrentlyPaused();
  const pauseOverlay = document.getElementById('eye-pause-overlay');
  const hdrPill = document.getElementById('hdr-system-status-pill');
  const hdrText = document.getElementById('hdr-system-status-text');

  if (isEyePaused) {
    if (!eyePauseStartTime) {
      eyePauseStartTime = performance.now();
      const reason = getEyePauseReason();
      // Algorithm Step 2.2: Pause audio immediately along with the simulation
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      }
      logRecentEvent('👁️', `Driver eyes ${reason === 'EYES_CLOSED' ? 'closed' : 'hidden'} - Test & audio paused`, 'High');
    }
    totalPausedDurationMs += 16.6;
    const pausedSec = ((performance.now() - eyePauseStartTime) / 1000).toFixed(1);

    if (pauseOverlay) pauseOverlay.style.display = 'flex';
    const reason = getEyePauseReason();
    const titleEl = document.getElementById('eye-pause-title');
    const descEl = document.getElementById('eye-pause-desc');
    const stateTextEl = document.getElementById('eye-pause-state-text');
    const timerValEl = document.getElementById('eye-pause-timer-val');

    if (titleEl) titleEl.textContent = reason === 'EYES_CLOSED' ? 'EYES CLOSED · SIMULATION PAUSED' : 'EYES NOT VISIBLE · SIMULATION PAUSED';
    if (descEl) descEl.textContent = reason === 'EYES_CLOSED' ? 'Driver eyes are closed. Open your eyes to resume the driving evaluation.' : 'Driver eyes / face are hidden or obscured. Please face the camera to resume.';
    if (stateTextEl) stateTextEl.textContent = reason === 'EYES_CLOSED' ? 'Eyes State: Closed (0%)' : 'Eye Tracking: Lost / Obscured';
    if (timerValEl) timerValEl.textContent = `${pausedSec}s`;

    if (hdrPill) hdrPill.className = 'status-pill-red';
    if (hdrText) hdrText.textContent = reason === 'EYES_CLOSED' ? 'PAUSED (EYES CLOSED)' : 'PAUSED (EYES HIDDEN)';

    const elEyesOpen = document.getElementById('val-eyes-open');
    const elGazeFocus = document.getElementById('lbl-gaze-focus-target');
    const badgeGazeStatus = document.getElementById('badge-gaze-status');
    if (elEyesOpen) {
      elEyesOpen.textContent = reason === 'EYES_CLOSED' ? '0% (Closed)' : 'Hidden';
      elEyesOpen.className = 'attn-value danger';
    }
    if (elGazeFocus) elGazeFocus.textContent = reason === 'EYES_CLOSED' ? 'Eyes Closed' : 'Lost / Hidden';
    if (badgeGazeStatus) {
      badgeGazeStatus.textContent = 'ALERT';
      badgeGazeStatus.className = 'status-pill-small alert';
    }
  } else {
    if (eyePauseStartTime) {
      eyePauseStartTime = 0;
      // Resume paused spoken audio cleanly when eyes reopen
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      logRecentEvent('✔', 'Driver eyes visible & open - Simulation & audio resumed', 'High');
    }
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    if (hdrPill) hdrPill.className = 'status-pill-green';
    if (hdrText) hdrText.textContent = 'System Active';
  }

  // 8. Update Live Vision Mamba Neural Inspector (If Active)
  const mambaModal = document.getElementById('vision-mamba-modal');
  if (mambaModal && mambaModal.classList.contains('active')) {
    const mambaCanvas = document.getElementById('mamba-heatmap-canvas');
    if (mambaCanvas) {
      visionMamba.renderTokenActivationHeatmap(mambaCanvas, allHazards, { x: gaze.x, y: gaze.y });
    }
    const tel = visionMamba.getTelemetry();
    const elModNorm = document.getElementById('mamba-modal-norm');
    const elModDelta = document.getElementById('mamba-modal-delta');
    const elModAlign = document.getElementById('mamba-modal-align');
    const elModLat = document.getElementById('mamba-modal-latency');
    if (elModNorm) elModNorm.textContent = tel.ssmHiddenNorm;
    if (elModDelta) elModDelta.textContent = tel.currentDelta;
    if (elModAlign) elModAlign.textContent = `${tel.crossAttentionAlignment}%`;
    if (elModLat) elModLat.textContent = `${tel.lastLatencyMs} ms`;
  }
}

/**
 * Updates the live Hazard Detection card list.
 */
function updateHazardSidebarList(hazardsList) {
  const container = document.getElementById('hazard-list-container');
  if (!container || !hazardsList) return;

  if (hazardsList.length === 0) return;

  const topItems = hazardsList.slice(0, 4);
  container.innerHTML = topItems.map((h, i) => {
    const isPed = h.type === 'PEDESTRIAN' || h.name === 'PEDESTRIAN';
    const icon = isPed ? '🚶' : '🚗';
    const distClass = h.distanceM < 30 ? 'danger' : 'warning';
    const timeText = i === 0 ? 'Now' : `${i * 2}s ago`;

    return `
      <div class="hazard-list-item ${h.spotted ? 'spotted' : ''}">
        <span class="item-icon ${isPed ? 'ped' : 'car'}">${icon}</span>
        <div class="item-info">
          <span class="item-name">${isPed ? 'Pedestrian Detected (right)' : 'Vehicle Detected (front)'}</span>
        </div>
        <span class="item-dist ${distClass}">${h.distanceM} m</span>
        <span class="item-time">${timeText}</span>
      </div>
    `;
  }).join('');
}

/**
 * Logs events to the Recent Events card.
 */
function logRecentEvent(icon, desc, priority = 'Info') {
  const list = document.getElementById('recent-events-list');
  if (!list) return;

  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  const item = document.createElement('div');
  item.className = 'event-item';
  item.innerHTML = `
    <span class="event-time">${timeStr}</span>
    <span class="event-icon">${icon}</span>
    <span class="event-desc">${desc}</span>
    <span class="event-badge ${priority.toLowerCase()}">${priority}</span>
  `;

  list.prepend(item);
  if (list.children.length > 5) {
    list.removeChild(list.lastChild);
  }
}

/**
 * Official Scorecard Modal Renderer.
 * Supports RTO Theory Exam (Questions & Marks) and 3D Driving Skill & Reaction.
 */
export function renderDrivingTestScorecard() {
  const tabFinalBtn = document.getElementById('tab-scorecard-final');
  const tabTheoryBtn = document.getElementById('tab-scorecard-theory');
  const tabPracticalBtn = document.getElementById('tab-scorecard-practical');
  if (tabFinalBtn) tabFinalBtn.classList.toggle('active', activeScorecardTab === 'FINAL');
  if (tabTheoryBtn) tabTheoryBtn.classList.toggle('active', activeScorecardTab === 'THEORY');
  if (tabPracticalBtn) tabPracticalBtn.classList.toggle('active', activeScorecardTab === 'PRACTICAL');

  const titleEl = document.getElementById('scorecard-title');
  const subtitleEl = document.getElementById('scorecard-subtitle');
  const scoreEl = document.getElementById('modal-test-score');
  const scoreUnitEl = document.getElementById('modal-test-score-unit');
  const scoreCircle = document.getElementById('scorecard-circle');
  const verdictLabelEl = document.getElementById('modal-test-verdict-label');
  const verdictEl = document.getElementById('modal-test-verdict');
  const timeEl = document.getElementById('modal-test-timestamp');
  const checklistTitleEl = document.getElementById('modal-checklist-title');
  const checklistEl = document.getElementById('modal-test-checklist');
  const btnReset = document.getElementById('btn-modal-reset-test');
  const btnVivaAction = document.getElementById('btn-scorecard-take-viva');
  const eligBanner = document.getElementById('license-eligibility-banner');

  // =========================================================================
  // COMBINED LICENSE ELIGIBILITY ENGINE (Driving + Eye Focus + Viva)
  // Practical Driving & Eye Focus: 70% weight · Pass >= 65/100 (0 red lights, <= 1 crash)
  // Traffic Rules Viva:            30% weight · Pass >= 60% (min 5 questions)
  // Final Combined Score:          >= 70/100 required to PASS
  // =========================================================================
  const snap = computeAssessmentSnapshot();
  const {
    vivaSummary,
    vivaPct,
    hasMinViva,
    hasDriveData,
    allComplete,
    drivingScore: driveScore,
    finalScore: combinedScore,
    drivePass,
    vivaPass,
    isEligible: isLicenseEligible,
    isBorderline,
    redLightJumps,
    collisionCount,
    hazardMissedCount: driveMissed,
    hazardHandledCount: driveHandled,
    totalSituations,
    totalHandled,
    totalMissedOrHit,
    avgReactSec,
    onRoadPct,
    alertnessPct,
    avgFixationMs,
    avgDwellMs,
    pillars,
    unifiedEncounters,
    allViolations,
  } = snap;

  const pillarsHtml = `
    <div class="pillar-grid">
      ${pillars.map((p) => {
        const cls = p.score >= 70 ? 'good' : (p.score >= 50 ? 'warn' : 'bad');
        return `
          <div class="pillar-row">
            <div class="pillar-top">
              <div><span class="pillar-name">${p.name}</span><span class="pillar-weight">(${p.weight})</span></div>
              <span class="pillar-score ${cls}">${p.score} / 100</span>
            </div>
            <div class="pillar-track"><div class="pillar-fill ${cls}" style="width: ${p.score}%;"></div></div>
            <div class="pillar-desc">${p.desc}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const eyeStripHtml = `
    <div class="eye-summary-strip">
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Eyes on Road</span>
        <span class="eye-kpi-val">${onRoadPct}%</span>
        <span class="eye-kpi-hint">Target ≥ 80%</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Focus Hold (Dwell)</span>
        <span class="eye-kpi-val">${avgDwellMs !== null ? `${(avgDwellMs / 1000).toFixed(2)}s` : 'Steady'}</span>
        <span class="eye-kpi-hint">Target ≥ 0.45s</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Spot Time (Fixation)</span>
        <span class="eye-kpi-val">${avgFixationMs !== null ? `${(avgFixationMs / 1000).toFixed(2)}s` : 'Ready'}</span>
        <span class="eye-kpi-hint">Target ≤ 1.20s</span>
      </div>
      <div class="eye-kpi">
        <span class="eye-kpi-lbl">Eyes-Open Alertness</span>
        <span class="eye-kpi-val">${alertnessPct}%</span>
        <span class="eye-kpi-hint">${alertnessPct >= 80 ? 'Alert' : 'Drowsy warning'}</span>
      </div>
    </div>
  `;

  if (eligBanner) {
    let statusCls = 'pending';
    let headline = 'ELIGIBILITY PENDING';
    let reason = '';

    if (!allComplete) {
      const missing = [];
      if (!hasDriveData) missing.push('drive through at least 1 road hazard or sign');
      if (!hasMinViva) missing.push(`answer ${Math.max(1, 5 - vivaSummary.answered)} more Viva question${5 - vivaSummary.answered === 1 ? '' : 's'} (min 5)`);
      reason = `Complete both parts to finalize your license result: ${missing.join(' and ')}.`;
    } else if (isLicenseEligible) {
      statusCls = 'eligible';
      headline = 'PASSED · ELIGIBLE FOR DRIVING LICENSE';
      reason = `Strong performance across road driving (${driveScore}/100) and rules quiz (${vivaPct}%) — final combined score ${combinedScore}/100 (pass mark: 70).`;
    } else if (isBorderline) {
      statusCls = 'pending';
      headline = 'BORDERLINE · RETEST RECOMMENDED';
      const issues = [];
      if (driveScore < 65) issues.push(`driving score ${driveScore}/100 (needs ≥ 65)`);
      if (redLightJumps > 0) issues.push(`${redLightJumps} red-light jump${redLightJumps === 1 ? '' : 's'}`);
      if (collisionCount > 1) issues.push(`${collisionCount} collisions (max 1)`);
      if (vivaPct < 60) issues.push(`viva score ${vivaPct}% (needs ≥ 60%)`);
      if (combinedScore < 70) issues.push(`final score ${combinedScore}/100 (needs ≥ 70)`);
      reason = `Almost there — review: ${issues.join(', ')}.`;
    } else {
      statusCls = 'not-eligible';
      headline = 'FAILED · RETEST REQUIRED';
      const fails = [];
      if (driveScore < 65) fails.push(`driving score ${driveScore}/100 (needs ≥ 65)`);
      if (redLightJumps > 0) fails.push(`${redLightJumps} red-light jump${redLightJumps === 1 ? '' : 's'}`);
      if (collisionCount > 1) fails.push(`${collisionCount} collisions (max 1)`);
      if (vivaPct < 60) fails.push(`viva score ${vivaPct}% (needs ≥ 60%)`);
      if (combinedScore < 70 && fails.length === 0) fails.push(`final score ${combinedScore}/100 (needs ≥ 70)`);
      reason = `Below safe pass threshold: ${fails.join(', ')}.`;
    }

    eligBanner.className = `elig-banner ${statusCls}`;
    eligBanner.innerHTML = `
      <div class="elig-top">
        <div>
          <span class="elig-kicker">PASS THRESHOLD · FINAL ≥ 70 · DRIVING ≥ 65 · VIVA ≥ 60%</span>
          <div class="elig-headline">${headline}</div>
        </div>
        <div class="elig-final-box">
          <span class="elig-final-num">${allComplete ? combinedScore : (hasDriveData || vivaSummary.answered > 0 ? combinedScore : '—')}</span>
          <span class="elig-final-sub">${allComplete ? 'FINAL / 100' : 'PARTIAL'}</span>
        </div>
      </div>
      <div class="elig-breakdown">
        <div class="elig-part ${hasDriveData ? (drivePass ? 'ok' : 'fail') : ''}">
          <span class="ep-lbl">Driving &amp; Eye Focus (70%)</span>
          <span class="ep-val">${hasDriveData ? `${driveScore}/100` : 'Pending'}</span>
          <span class="ep-rule">${redLightJumps > 0 ? `${redLightJumps} red light skipped` : 'Pass ≥ 65'}</span>
        </div>
        <div class="elig-part ${hasMinViva ? (vivaPass ? 'ok' : 'fail') : ''}">
          <span class="ep-lbl">Traffic Rules Viva (30%)</span>
          <span class="ep-val">${vivaSummary.answered > 0 ? `${vivaPct}% (${vivaSummary.correct}/${vivaSummary.answered} Qs)` : 'Pending'}</span>
          <span class="ep-rule">Pass ≥ 60% (min 5)</span>
        </div>
        <div class="elig-part ${allComplete ? (combinedScore >= 70 ? 'ok' : 'fail') : ''}">
          <span class="ep-lbl">Combined Score</span>
          <span class="ep-val">${allComplete ? `${combinedScore}/100` : '—'}</span>
          <span class="ep-rule">Pass ≥ 70</span>
        </div>
      </div>
      <div class="elig-reason">${reason}</div>
    `;
  }

  // =========================================================================
  // TAB 0 (DEFAULT): UNIFIED FINAL LICENSE SCORECARD (BOTH TESTS COMBINED!)
  // =========================================================================
  const summaryRowEl = document.querySelector('.scorecard-summary-row');
  if (activeScorecardTab === 'FINAL') {
    if (summaryRowEl) summaryRowEl.style.display = 'none';
    if (titleEl) titleEl.textContent = 'FINAL DRIVING LICENSE SCORECARD';
    if (subtitleEl) subtitleEl.textContent = 'Combined result from Road Driving & Eye Focus (70%) + Traffic Rules Viva (30%)';
    if (checklistTitleEl) checklistTitleEl.textContent = 'SCORE BREAKDOWN IN PLAIN ENGLISH:';

    const driveItemsHtml = unifiedEncounters.length > 0
      ? unifiedEncounters.slice(-20).reverse().map((item, idx) => {
          const cls = item.passed ? 'good' : (item.penaltyPoints >= 25 ? 'bad' : 'warn');
          const pill = item.passed ? 'SAFE' : (item.penaltyPoints >= 25 ? 'CRASH / HIGH' : 'MISSED');
          return `
            <div class="rpt-item-row">
              <div class="rpt-item-left">
                <div class="rpt-item-title">${idx + 1}. ${item.label}</div>
                <div class="rpt-item-sub">${item.note}</div>
              </div>
              <span class="rpt-pill ${cls}">${pill}</span>
            </div>`;
        }).join('')
      : `<div class="rpt-empty"><div class="rpt-empty-title">No road situations recorded yet</div><p>Drive through signs, traffic lights, and hazards to record your practical score.</p></div>`;

    const vivaItems = indianTrafficRules.getItemizedReview().filter((i) => i.isAnswered);
    const vivaItemsHtml = vivaItems.length > 0
      ? vivaItems.map((it) => `
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">Q${it.index}. ${it.title}</div>
              <div class="rpt-item-sub">${it.isCorrect ? `Correct: ${it.candidateAnswerText}` : `Your answer: ${it.candidateAnswerText} · Correct: ${it.correctAnswerText}`}</div>
            </div>
            <span class="rpt-pill ${it.isCorrect ? 'good' : 'bad'}">${it.isCorrect ? '+1' : '0'}</span>
          </div>`).join('')
      : `<div class="rpt-empty"><div class="rpt-empty-title">Traffic Rules Viva not completed yet</div><p>Answer at least 5 questions to unlock your final license eligibility decision.</p></div>`;

    if (checklistEl) {
      checklistEl.innerHTML = `
        <div class="final-two-col">
          <div class="final-test-card ${hasDriveData ? (drivePass ? 'pass' : 'fail') : ''}">
            <div class="ftc-top">
              <span class="ftc-title">Road Driving &amp; Eye Focus</span>
              <span class="rpt-pill ${hasDriveData ? (drivePass ? 'good' : 'bad') : 'warn'}">${hasDriveData ? (drivePass ? 'PASS' : 'FAIL') : 'PENDING'}</span>
            </div>
            <div class="ftc-score">${hasDriveData ? `${driveScore} / 100` : '—'} <small>Weight: 70%</small></div>
            <div class="ftc-meta">Handled: ${totalHandled} · Missed/Hit: ${totalMissedOrHit} · Avg reaction: ${avgReactSec ? `${avgReactSec}s` : '—'}</div>
          </div>

          <div class="final-test-card ${hasMinViva ? (vivaPass ? 'pass' : 'fail') : ''}">
            <div class="ftc-top">
              <span class="ftc-title">Traffic Rules Viva</span>
              <span class="rpt-pill ${hasMinViva ? (vivaPass ? 'good' : 'fail') : 'warn'}">${hasMinViva ? (vivaPass ? 'PASS' : 'FAIL') : 'PENDING'}</span>
            </div>
            <div class="ftc-score">${vivaSummary.answered > 0 ? `${vivaPct}%` : '—'} <small>Weight: 30%</small></div>
            <div class="ftc-meta">Correct: ${vivaSummary.correct} / ${vivaSummary.answered} answered (min 5 Qs) · Grade: ${vivaSummary.answered > 0 ? vivaSummary.grade : '—'}</div>
          </div>
        </div>

        <div class="rpt-subhead">How Your Driving Score Is Calculated</div>
        ${pillarsHtml}

        <div class="rpt-subhead">Eye Focus Summary</div>
        ${eyeStripHtml}

        <div class="rpt-subhead">Recent Road &amp; Sign Moments (${unifiedEncounters.length})</div>
        ${driveItemsHtml}

        <div class="rpt-subhead">Traffic Rules Viva Review (${vivaItems.length})</div>
        ${vivaItemsHtml}
      `;
    }

    if (btnReset) btnReset.textContent = 'Retake Full Test';
    if (btnVivaAction) {
      btnVivaAction.textContent = hasMinViva ? 'Review Viva Quiz' : 'Take Traffic Rules Quiz';
      btnVivaAction.style.background = '#14b8a6';
      btnVivaAction.style.borderColor = '#14b8a6';
      btnVivaAction.style.color = '#05201c';
    }
    // Algorithm Step 3.4: Auto-save completed assessment result to FastAPI (results.json)
    if (allComplete) {
      saveFinalResultToBackend(snap);
    }
    return;
  }

  if (summaryRowEl) summaryRowEl.style.display = '';

  // =========================================================================
  // TAB 1: TRAFFIC RULES VIVA EXAM (QUESTIONS & MARKS)
  // =========================================================================
  if (activeScorecardTab === 'THEORY') {
    const fc = indianTrafficRules.getScoreSummary();
    if (titleEl) titleEl.textContent = "TRAFFIC RULES VIVA EXAMINATION REPORT";
    if (subtitleEl) subtitleEl.textContent = 'INDIAN TRAFFIC RULES & ROAD SIGN IDENTIFICATION VIVA (IRC:67 / MVA 2019)';
    if (verdictLabelEl) verdictLabelEl.textContent = 'Viva Exam Result';

    if (fc.answered === 0) {
      if (scoreEl) scoreEl.textContent = '0';
      if (scoreUnitEl) scoreUnitEl.textContent = `/ ${fc.total} MARKS`;
      if (scoreCircle) {
        scoreCircle.style.borderColor = 'rgba(148, 163, 184, 0.4)';
        scoreCircle.style.color = '#94a3b8';
      }
      if (verdictEl) {
        verdictEl.textContent = 'TEST PENDING / CLICK BELOW TO START';
        verdictEl.className = 'verdict-tag';
        verdictEl.style.background = 'rgba(148, 163, 184, 0.15)';
        verdictEl.style.color = '#94a3b8';
      }
      if (timeEl) {
        timeEl.textContent = `No questions attempted yet. Pass mark: 75% (${Math.ceil(fc.total * 0.75)}/${fc.total} correct). Click below to start viva.`;
      }
      if (checklistTitleEl) checklistTitleEl.textContent = 'VIVA EXAM STATUS:';
      if (checklistEl) {
        checklistEl.innerHTML = `
          <div style="text-align:center; padding: 36px 20px; background: rgba(255, 255, 255, 0.02); border: 1px dashed rgba(255, 255, 255, 0.12); border-radius: 12px;">
            <div style="font-size: 38px; margin-bottom: 8px;">📋</div>
            <div style="font-size: 16px; font-weight: 800; color: #f8fafc; margin-bottom: 6px;">No Viva Questions Attempted Yet</div>
            <p style="font-size: 13px; color: var(--text-muted); margin: 0 0 16px 0; max-width: 480px; margin-inline: auto; line-height: 1.5;">
              Answer basic Indian traffic rules, mandatory & cautionary road signs, and right-of-way viva questions to calculate your official score card and marks breakdown.
            </p>
            <button id="btn-sc-start-theory-inner" class="action-btn-teal" style="display:inline-flex; align-items:center; gap:8px; padding:10px 22px; font-size:13px; font-weight:800; cursor:pointer; background:#00d2b4; color:#0b0f19; border:none; border-radius:8px;">
              🚀 Start 30-Question Viva Exam Now
            </button>
          </div>
        `;
        const btnInner = document.getElementById('btn-sc-start-theory-inner');
        if (btnInner) {
          btnInner.addEventListener('click', () => {
            const m = document.getElementById('driving-test-modal');
            if (m) m.classList.remove('active');
            const vm = document.getElementById('gemini-viva-modal');
            if (vm) vm.classList.add('active');
          });
        }
      }
    } else {
      if (scoreEl) scoreEl.textContent = `${fc.scorePct}%`;
      if (scoreUnitEl) scoreUnitEl.textContent = `${fc.correct} / ${fc.answered}`;
      if (scoreCircle) {
        scoreCircle.style.borderColor = fc.isPassing ? '#10b981' : '#ef4444';
        scoreCircle.style.color = fc.isPassing ? '#10b981' : '#ef4444';
      }
      if (verdictEl) {
        verdictEl.textContent = fc.isPassing
          ? `PASSED · VIVA QUALIFIED (GRADE ${fc.grade})`
          : `FAILED · RETEST REQUIRED (${fc.scorePct}% · PASS ≥ 60%)`;
        verdictEl.className = `verdict-tag ${fc.isPassing ? 'pass' : 'fail'}`;
        verdictEl.style.background = '';
        verdictEl.style.color = '';
      }
      if (timeEl) {
        timeEl.textContent = `Attempted: ${fc.answered} Qs · Marks: ${fc.correct} / ${fc.answered} (${fc.scorePct}%) · Incorrect: ${fc.answered - fc.correct} · Pass Threshold: 60%`;
      }
      if (checklistTitleEl) {
        checklistTitleEl.textContent = `ITEMIZED VIVA QUESTIONS & MARKS BREAKDOWN (${fc.correct}/${fc.answered} CORRECT):`;
      }
      if (checklistEl) {
        const reviewItems = indianTrafficRules.getItemizedReview();
        const answeredItems = reviewItems.filter((i) => i.isAnswered);

        checklistEl.innerHTML = answeredItems.map((item) => `
          <div class="checklist-question-review-row" style="background: rgba(255, 255, 255, 0.025); border: 1px solid ${item.isCorrect ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}; border-radius: 8px; padding: 12px 14px; display: flex; flex-direction: column; gap: 6px;">
            <div class="q-review-top-line" style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size: 11px; font-weight: 800; color: #00d2b4; text-transform: uppercase;">
                Q${item.index} · ${item.categoryLabel}
              </span>
              <span class="q-review-mark-pill ${item.isCorrect ? 'correct' : 'wrong'}">
                ${item.isCorrect ? '+1 Mark · CORRECT ✓' : '0 Marks · INCORRECT ✗'}
              </span>
            </div>
            <div class="q-review-title" style="font-size: 13.5px; font-weight: 700; color: #f8fafc; line-height: 1.4;">
              ${item.title}: ${item.question}
            </div>
            <div class="q-review-ans-line" style="color: ${item.isCorrect ? '#6ee7b7' : '#fca5a5'};">
              <strong>Your Selected Answer:</strong> ${item.candidateAnswerText}
            </div>
            ${!item.isCorrect ? `
            <div class="q-review-ans-line" style="color: #34d399;">
              <strong>Verified Correct RTO Rule:</strong> ${item.correctAnswerText}
            </div>
            ` : ''}
            <div class="q-review-citation" style="font-size: 11px; color: var(--text-dim); line-height: 1.4; margin-top: 2px;">
              <span style="color: var(--accent-cyan); font-weight: 600;">Legal Citation:</span> ${item.citation} — <span style="color: #cbd5e1;">${item.explanation}</span>
            </div>
          </div>
        `).join('') + `
          <div style="font-size: 11.5px; text-align: center; color: var(--text-dim); padding: 10px 4px; border-top: 1px solid rgba(255, 255, 255, 0.08); margin-top: 6px;">
            Showing all ${answeredItems.length} attempted questions (${fc.correct} Correct · ${fc.answered - fc.correct} Incorrect). Total pool: ${reviewItems.length} RTO questions.
          </div>
        `;
      }
    }

    if (btnReset) {
      btnReset.textContent = '🔄 Retake Viva Exam';
    }
    if (btnVivaAction) {
      btnVivaAction.textContent = '📋 Continue Viva Exam';
      btnVivaAction.style.background = 'rgba(0, 210, 180, 0.15)';
      btnVivaAction.style.borderColor = '#00d2b4';
      btnVivaAction.style.color = '#00d2b4';
    }
    return;
  }

  // =========================================================================
  // TAB 2: PLAIN-LANGUAGE DRIVING & EYE FOCUS REPORT (3D + VIDEO + SIGNS)
  // =========================================================================
  const realScore = driveScore;
  const totalScenarios = totalSituations;
  const handledCount = totalHandled;
  const missedCount = totalMissedOrHit;
  const roadViolations = allViolations;

  if (titleEl) titleEl.textContent = 'DRIVING & HAZARD REPORT';
  if (subtitleEl) subtitleEl.textContent = 'Plain-language breakdown of signals, speed, hazards, and eye focus';
  if (verdictLabelEl) verdictLabelEl.textContent = 'Driving Result';

  const hasActivity = hasDriveData;
  const isPass = hasActivity && drivePass;
  const isWarn = hasActivity && !isPass && realScore >= 50;

  if (scoreEl) scoreEl.textContent = hasActivity ? realScore : '—';
  if (scoreUnitEl) scoreUnitEl.textContent = hasActivity ? '/ 100' : 'NOT STARTED';
  if (scoreCircle) {
    const col = !hasActivity ? '#64748b' : (isPass ? '#14b8a6' : (isWarn ? '#d97706' : '#dc2626'));
    scoreCircle.style.borderColor = col;
    scoreCircle.style.color = col;
  }

  if (verdictEl) {
    if (!hasActivity) {
      verdictEl.textContent = 'No Road Activity Yet';
      verdictEl.className = 'verdict-tag';
      verdictEl.style.background = 'rgba(148, 163, 184, 0.14)';
      verdictEl.style.color = '#cbd5e1';
    } else if (isPass) {
      verdictEl.textContent = 'Passed · Safe Driving';
      verdictEl.className = 'verdict-tag pass';
      verdictEl.style.background = 'rgba(20, 184, 166, 0.16)';
      verdictEl.style.color = '#2dd4bf';
    } else if (isWarn) {
      verdictEl.textContent = 'Needs More Practice';
      verdictEl.className = 'verdict-tag';
      verdictEl.style.background = 'rgba(217, 119, 6, 0.18)';
      verdictEl.style.color = '#fbbf24';
    } else {
      verdictEl.textContent = 'Retest Recommended';
      verdictEl.className = 'verdict-tag fail';
      verdictEl.style.background = 'rgba(220, 38, 38, 0.18)';
      verdictEl.style.color = '#f87171';
    }
  }

  if (timeEl) {
    if (!hasActivity) {
      timeEl.textContent = 'Drive through signs, traffic lights, and hazards to start building your report.';
    } else {
      const reactNote = avgReactSec ? ` · Avg response: ${avgReactSec}s` : '';
      timeEl.textContent = `Handled ${handledCount} of ${totalScenarios} road moment${totalScenarios === 1 ? '' : 's'} — ${missedCount} missed/hit${reactNote} · Pass mark: 65/100.`;
    }
  }

  if (checklistTitleEl) {
    checklistTitleEl.textContent = hasActivity ? 'DRIVING & EYE FOCUS BREAKDOWN:' : 'REPORT STATUS:';
  }

  if (checklistEl) {
    if (!hasActivity) {
      checklistEl.innerHTML = `
        <div class="rpt-empty">
          <div class="rpt-empty-title">No road situations recorded yet</div>
          <p>As you drive through traffic lights, road signs, crossings, and hazards, every moment will be scored here in plain language — with eye-focus stats and tips.</p>
        </div>
      `;
    } else {
      const statsHtml = `
        <div class="rpt-kpi-strip">
          <div class="rpt-kpi"><span class="rpt-kpi-val">${totalScenarios}</span><span class="rpt-kpi-lbl">Moments Faced</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val teal">${handledCount}</span><span class="rpt-kpi-lbl">Handled Safely</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val red">${missedCount}</span><span class="rpt-kpi-lbl">Missed / Hits</span></div>
          <div class="rpt-kpi"><span class="rpt-kpi-val">${avgReactSec ? `${avgReactSec}s` : '—'}</span><span class="rpt-kpi-lbl">Avg. Reaction</span></div>
        </div>
      `;

      const itemsHtml = unifiedEncounters.length > 0 ? unifiedEncounters.slice(-25).reverse().map((item, idx) => {
        const cls = item.passed ? 'good' : (item.penaltyPoints >= 25 ? 'bad' : 'warn');
        const pill = item.passed ? 'SAFE' : (item.penaltyPoints >= 25 ? 'CRASH / HIGH' : 'MISSED');
        return `
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">${idx + 1}. ${item.label}</div>
              <div class="rpt-item-sub">${item.note}</div>
            </div>
            <span class="rpt-pill ${cls}">${pill}</span>
          </div>
        `;
      }).join('') : '';

      const vioHtml = roadViolations.length > 0 ? `
        <div class="rpt-subhead">All Recorded Alerts &amp; Deductions (${roadViolations.length})</div>
        ${roadViolations.slice(-25).reverse().map((v) => `
          <div class="rpt-item-row">
            <div class="rpt-item-left">
              <div class="rpt-item-title">${v.title}</div>
              <div class="rpt-item-sub">${v.description || 'Rule violation recorded'}</div>
            </div>
            <span class="rpt-pill bad">-${v.penaltyPoints || 10} pts</span>
          </div>
        `).join('')}
      ` : '';

      const weakestPillar = [...pillars].sort((a, b) => a.score - b.score)[0];
      const tipText = weakestPillar && weakestPillar.score < 85
        ? `Biggest area to improve: ${weakestPillar.name} (${weakestPillar.score}/100). ${weakestPillar.desc}`
        : 'Great job! You stayed alert, watched the road, obeyed signs, and reacted calmly.';

      checklistEl.innerHTML = `
        ${statsHtml}
        <div class="rpt-subhead">5-Pillar Driving Score</div>
        ${pillarsHtml}
        <div class="rpt-subhead">Eye Focus &amp; Timing (Plain English)</div>
        ${eyeStripHtml}
        ${itemsHtml ? `<div class="rpt-subhead">Road &amp; Sign Log</div>${itemsHtml}` : ''}
        ${vioHtml}
        <div class="rpt-tip-box">${tipText}</div>
      `;
    }
  }

  if (btnReset) {
    btnReset.textContent = 'Reset & Retake Test';
  }
  if (btnVivaAction) {
    btnVivaAction.textContent = 'Take Traffic Rules Quiz';
    btnVivaAction.style.background = '#14b8a6';
    btnVivaAction.style.borderColor = '#14b8a6';
    btnVivaAction.style.color = '#05201c';
  }
}

export function handleSeatbeltToggle(fastened) {
  const btn = document.getElementById('btn-seatbelt-toggle');
  if (btn) {
    btn.classList.toggle('fastened', fastened);
    btn.classList.toggle('unfastened', !fastened);
    btn.textContent = fastened ? 'Belt ON [B]' : 'Belt OFF [B]';
  }
  logRecentEvent('·', fastened ? 'Seatbelt fastened' : 'Seatbelt unfastened', fastened ? 'Info' : 'High');
}

export function handleGearShift(gear) {
  const hdrGear = document.getElementById('hdr-gear-val');
  const hdrGearLabel = document.getElementById('hdr-gear-label');
  if (hdrGear) hdrGear.textContent = gear;
  if (hdrGearLabel) hdrGearLabel.textContent = gear === 'R' ? 'Reverse' : (gear === 'N' ? 'Neutral' : 'Drive');
}

function resetSimulationWorld() {
  car.reset();
  road.reset(0);
  resetHazards(0);
  trafficLight.reset(0);
  trafficSigns.reset(0);
  ruleEngine.reset();
  scenarioEngine.resetTrial();
  handleReset();
}

export function handleReset() {
  testStartTime = performance.now();
  activeTestElapsedMs = 0;
  lastUpdatePerfMs = performance.now();
  hasAutoLaunchedViva = false;
  isPlaying = true;
  currentSessionId = `GD-${Date.now().toString(36).toUpperCase()}`;
  lastSavedResultKey = '';
  resetSimDriveLog();
  resetVideoDrivingState();
  resetCarsPassedCount();
  resetVideoTestHistory();
  handleSeatbeltToggle(car.getSeatbeltStatus());
  const toast = document.getElementById('live-violation-toast');
  if (toast) toast.style.display = 'none';
  const feed = document.getElementById('game-score-feed');
  if (feed) feed.innerHTML = '';
  const banner = document.getElementById('video-reaction-banner');
  if (banner) banner.style.display = 'none';
  const shModal = document.getElementById('sim-hazard-modal');
  if (shModal) shModal.classList.remove('active');
  activeSimHazardFailure = null;
}

export function isSimPlaying() {
  const cp = document.getElementById('cover-page');
  const onCover = Boolean(cp && cp.style.display !== 'none');
  const lp = document.getElementById('landing-page');
  const onLanding = Boolean(lp && lp.style.display !== 'none');
  const wm = document.getElementById('welcome-manual-modal');
  const welcomeOpen = Boolean(wm && wm.classList.contains('active'));
  const ic = document.getElementById('inline-calib-overlay');
  const calibOpen = Boolean(ic && ic.style.display !== 'none');
  const rqModal = document.getElementById('reaction-quiz-modal');
  const rqOpen = Boolean(rqModal && rqModal.classList.contains('active'));
  return isPlaying && !isEyesCurrentlyPaused() && !onCover && !onLanding && !welcomeOpen && !calibOpen && !rqOpen && !isSimHazardModalOpen();
}

export function toggleDebug() {
  toggleObstacleBoxes();
}
export function toggleRulesDebug() {
  activeScorecardTab = 'PRACTICAL';
  const m = document.getElementById('driving-test-modal');
  if (m) {
    renderDrivingTestScorecard();
    m.classList.toggle('active');
  }
}

// =========================================================================
// 3D SIMULATION HAZARD WARNING MODAL ("WHY DIDN'T YOU...?")
// =========================================================================
let activeSimHazardFailure = null;

const SIM_HAZARD_REFLECTION_OPTIONS = [
  'I was distracted or did not notice the hazard in time',
  'I was driving too fast to brake or steer safely',
  'I expected the other vehicle / pedestrian to move out of the way',
  'I pressed the wrong key or reacted too late',
];

const SIM_HAZARD_META = {
  ONCOMING_CAR: {
    citation: 'LHT Rule · Head-On Avoidance',
    question: (f) => `You encountered an oncoming vehicle (${f.hazardName}) directly in your lane at ${f.speedKmh} km/h. Why didn't you brake [S/Space] or steer clear [A/D]?`,
    takeaway: 'When an oncoming vehicle enters your lane, immediately ease off throttle, apply progressive braking [S / Space], and steer smoothly out of the collision path while checking clearance.',
  },
  VEHICLE_AHEAD: {
    citation: '3-Second Rule · Defensive Driving',
    question: (f) => `You closed in on ${f.hazardName} ahead at ${f.speedKmh} km/h. Why didn't you slow down [S/Space] or change lanes safely?`,
    takeaway: 'Maintain a 3-second following buffer behind vehicles ahead. Brake early with [S / Space] or smoothly steer around when the adjacent lane is clear.',
  },
  PEDESTRIAN: {
    citation: 'MVA 2019 · IRC:67 Rule 11',
    question: (f) => `A pedestrian (${f.hazardName}) was crossing the road ahead while you moved at ${f.speedKmh} km/h. Why didn't you brake [S/Space] to yield?`,
    takeaway: 'Pedestrians always hold legal right-of-way at crossings. Press [S] or [Space] immediately to come to a controlled halt and scan both curbs before proceeding.',
  },
  CYCLIST: {
    citation: 'IRC:67 · Mixed Traffic Margin',
    question: (f) => `A cyclist (${f.hazardName}) entered your path at ${f.speedKmh} km/h. Why didn't you brake [S/Space] or steer clear with safe margin?`,
    takeaway: 'Cyclists and two-wheelers lack protective crumple zones and may swerve unexpectedly. Slow down early and maintain ≥ 1.5 m lateral clearance.',
  },
  CONES: {
    citation: 'Work Zone · IRC:67 Cautionary',
    question: (f) => `Orange traffic cones (${f.hazardName}) blocked your lane at ${f.speedKmh} km/h. Why didn't you steer around [A/D] or brake [S/Space]?`,
    takeaway: 'Traffic cones signal active road hazards or workers ahead. Reduce speed early and smoothly steer into the clear lane well before reaching them.',
  },
  BARRIER: {
    citation: 'Road Closure · Defensive Driving',
    question: (f) => `A road construction barrier (${f.hazardName}) blocked your lane at ${f.speedKmh} km/h. Why didn't you brake [S/Space] or steer around it [A/D]?`,
    takeaway: 'Always scan 12–15 seconds ahead so lane closures and barriers never surprise you. Decelerate early and change lanes smoothly.',
  },
  RED_LIGHT: {
    citation: 'Section 119 / 177 · MVA 2019',
    question: (f) => `You crossed an intersection on a RED traffic signal at ${f.speedKmh} km/h. Why didn't you stop before the solid white line?`,
    takeaway: 'A RED signal mandates a full stop behind the solid white line. Jumping a red light risks severe T-bone collisions and endangers crossing pedestrians.',
  },
  STOP_SIGN: {
    citation: 'Section 119 · MVA 2019 / IRC:67',
    question: (f) => `You passed a Mandatory STOP sign at ${f.speedKmh} km/h without stopping. Why didn't you bring the vehicle to a complete halt?`,
    takeaway: 'An octagonal red STOP sign legally requires a full standstill before proceeding. Check cross traffic and pedestrians on both sides before moving again.',
  },
  GO_SLOW: {
    citation: 'IRC:67 Cautionary Sign · Junction Zone',
    question: (f) => `You drove past the "GO SLOW — JUNCTION AHEAD" sign at ${f.speedKmh} km/h. Why didn't you reduce speed below 35 km/h?`,
    takeaway: 'A yellow diamond GO SLOW sign warns of an approaching intersection or hazard. Decelerating early cuts stopping distance drastically and preserves control.',
  },
  SCHOOL_ZONE: {
    citation: 'IRC:67 · School Zone Speed Limit',
    question: (f) => `You entered the 30 km/h School Zone at ${f.speedKmh} km/h. Why didn't you slow down to the posted 30 km/h limit?`,
    takeaway: 'Children can step onto the roadway unpredictably. At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically reducing fatality risk.',
  },
  ZEBRA_CROSSING: {
    citation: 'MVA 2019 · Pedestrian Right-of-Way',
    question: (f) => `You passed the Zebra Crossing sign at ${f.speedKmh} km/h without slowing down. Why didn't you decelerate and prepare to yield?`,
    takeaway: 'Always slow down approaching a zebra crossing and scan both curbs. Be ready to brake firmly [S / Space] whenever pedestrians approach or cross.',
  },
  GIVE_WAY: {
    citation: 'IRC:67 · Priority & Yield Rule',
    question: (f) => `You passed the Give Way (Yield) sign at ${f.speedKmh} km/h without slowing down. Why didn't you prepare to yield to cross traffic?`,
    takeaway: 'An inverted red triangle GIVE WAY sign requires slowing down, checking oncoming/merging traffic, and stopping if there is no safe gap.',
  },
};

function isSimHazardModalOpen() {
  const m = document.getElementById('sim-hazard-modal');
  return Boolean(m && m.classList.contains('active'));
}

function openSimHazardWarning(failure) {
  const modal = document.getElementById('sim-hazard-modal');
  if (!modal || !failure) return;

  activeSimHazardFailure = failure;
  const meta = SIM_HAZARD_META[failure.hazardType] || SIM_HAZARD_META.VEHICLE_AHEAD;
  const isCollision = failure.outcomeType === 'COLLISION';
  const pts = failure.penaltyPoints || (isCollision ? 30 : 15);

  const badge = document.getElementById('sh-verdict-badge');
  const citation = document.getElementById('sh-citation');
  const scenarioLbl = document.getElementById('sh-scenario-label');
  const titleEl = document.getElementById('sh-question-title');
  const qText = document.getElementById('sh-question-text');
  const optsEl = document.getElementById('sh-options-list');
  const expBox = document.getElementById('sh-explanation-box');
  const expText = document.getElementById('sh-explanation-text');
  const contBtn = document.getElementById('btn-sh-continue');

  if (badge) {
    badge.className = 'rq-verdict-badge fail';
    badge.textContent = `${isCollision ? 'COLLISION' : 'HAZARD MISSED'} · -${pts} pts`;
  }
  if (citation) citation.textContent = meta.citation;
  if (scenarioLbl) {
    scenarioLbl.textContent = `Scenario: ${failure.hazardName} · ${failure.speedKmh} km/h${failure.distM > 0 ? ` (${failure.distM}m ahead)` : ''}`;
  }
  if (titleEl) {
    titleEl.textContent = isCollision
      ? `Warning — you hit ${failure.hazardName}!`
      : `Warning — no reaction to ${failure.hazardName}!`;
  }
  if (qText) qText.textContent = meta.question(failure);
  if (expBox) expBox.style.display = 'none';
  if (expText) expText.textContent = meta.takeaway;
  if (contBtn) contBtn.disabled = true;

  if (optsEl) {
    optsEl.innerHTML = SIM_HAZARD_REFLECTION_OPTIONS.map((opt, idx) => `
      <button class="rq-option-btn" data-sh-idx="${idx}">
        <span class="rq-opt-key">${String.fromCharCode(65 + idx)}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    optsEl.querySelectorAll('.rq-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        optsEl.querySelectorAll('.rq-option-btn').forEach((b) => { b.disabled = true; });
        btn.classList.add('wrong');
        if (expBox) expBox.style.display = 'block';
        if (contBtn) contBtn.disabled = false;
        logRecentEvent('📝', `Reflection logged for ${failure.hazardName}`, 'Info');
      });
    });
  }

  modal.classList.add('active');
}

function closeSimHazardWarning() {
  const modal = document.getElementById('sim-hazard-modal');
  if (modal) modal.classList.remove('active');

  if (activeSimHazardFailure && activeSimHazardFailure.hazardId) {
    const pos = car.getPosition ? car.getPosition() : { z: lastKnownDistanceM };
    clearCollidedHazard(activeSimHazardFailure.hazardId, pos.z);
  }
  activeSimHazardFailure = null;
}

/**
 * Algorithm Step 2.6: When the driver brakes/steers in time during 3D Simulation,
 * pause briefly and ask "Why did you brake?" with shuffled official rule options.
 */
function openSimWhyBrakedQuiz(res) {
  const modal = document.getElementById('sim-hazard-modal');
  if (!modal || !res) return;

  activeSimHazardFailure = null; // Already cleared/advanced by hazards.js
  const typeKeyMap = {
    PEDESTRIAN: 'PEDESTRIAN',
    VEHICLE_AHEAD: 'VEHICLE',
    ONCOMING_CAR: 'VEHICLE',
    CYCLIST: 'TWO_WHEELER',
    CONES: 'SIGN_ZONE',
    BARRIER: 'SIGN_ZONE',
  };
  const bankKey = typeKeyMap[res.hazardType] || 'VEHICLE';
  const bank = CONTEXTUAL_QUIZ_BANK[bankKey] || CONTEXTUAL_QUIZ_BANK.VEHICLE;
  const q = bank[Math.floor(Math.random() * bank.length)];

  const taggedOpts = q.options.map((text, idx) => ({ text, isRight: idx === q.correctIdx }));
  for (let i = taggedOpts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [taggedOpts[i], taggedOpts[j]] = [taggedOpts[j], taggedOpts[i]];
  }
  const correctShuffledIdx = taggedOpts.findIndex((t) => t.isRight);

  const badge = document.getElementById('sh-verdict-badge');
  const citation = document.getElementById('sh-citation');
  const scenarioLbl = document.getElementById('sh-scenario-label');
  const titleEl = document.getElementById('sh-question-title');
  const qText = document.getElementById('sh-question-text');
  const optsEl = document.getElementById('sh-options-list');
  const expBox = document.getElementById('sh-explanation-box');
  const expText = document.getElementById('sh-explanation-text');
  const contBtn = document.getElementById('btn-sh-continue');

  const verb = res.action === 'BRAKE' ? 'Braked' : 'Steered clear';
  if (badge) {
    badge.className = 'rq-verdict-badge pass';
    badge.textContent = `${verb} in ${res.reactionMs} ms`;
  }
  if (citation) citation.textContent = q.citation;
  if (scenarioLbl) {
    scenarioLbl.textContent = `${res.hazardName} · Driver Reasoning Check`;
  }
  if (titleEl) {
    titleEl.textContent = res.action === 'BRAKE' ? 'Why did you brake here?' : 'Why did you steer clear here?';
  }
  if (qText) qText.textContent = q.question;
  if (expBox) expBox.style.display = 'none';
  if (expText) expText.textContent = q.explanation;
  if (contBtn) contBtn.disabled = true;

  if (optsEl) {
    optsEl.innerHTML = taggedOpts.map((opt, idx) => `
      <button class="rq-option-btn" data-sh-why-idx="${idx}">
        <span class="rq-opt-key">${String.fromCharCode(65 + idx)}</span>
        <span>${opt.text}</span>
      </button>
    `).join('');

    let answered = false;
    optsEl.querySelectorAll('.rq-option-btn').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const isCorrect = idx === correctShuffledIdx;
        optsEl.querySelectorAll('.rq-option-btn').forEach((b, bIdx) => {
          b.disabled = true;
          if (bIdx === correctShuffledIdx) b.classList.add('correct');
          else if (bIdx === idx && !isCorrect) b.classList.add('wrong');
        });
        if (!isCorrect && ruleEngine.recordViolation) {
          ruleEngine.recordViolation('WRONG_REASONING', {
            title: 'Incorrect Hazard Reasoning',
            penaltyPoints: 5,
            description: `Wrong justification for reacting to ${res.hazardName}. -5 pts.`,
          });
        }
        if (expBox) expBox.style.display = 'block';
        if (contBtn) contBtn.disabled = false;
        logRecentEvent(isCorrect ? '✅' : '⚠️', `${res.hazardName}: ${isCorrect ? 'Correct reasoning' : 'Wrong reasoning (-5 pts)'}`, isCorrect ? 'Info' : 'High');
      });
    });
  }

  modal.classList.add('active');
}

/**
 * Algorithm Step 3.4: Persist finalized assessment result to FastAPI backend (results.json).
 */
async function saveFinalResultToBackend(snap) {
  const key = `${currentSessionId}_${snap.vivaSummary.answered}_${snap.totalSituations}_${snap.finalScore}`;
  if (key === lastSavedResultKey) return;
  lastSavedResultKey = key;

  const avgFix = snap.avgFixationMs !== null ? Math.round(snap.avgFixationMs) : 0;
  const avgDwell = snap.avgDwellMs !== null ? Math.round(snap.avgDwellMs) : 0;
  const avgReact = snap.avgReactSec !== null ? Math.round(parseFloat(snap.avgReactSec) * 1000) : 0;

  const payload = {
    sessionId: currentSessionId,
    candidateId: 'Candidate #402',
    timestamp: Date.now(),
    scenarioId: getRoadMode() === 'VIDEO' ? 'DASHCAM_ASSESSMENT' : 'SIM_3D_45S_COURSE',
    scenarioName: getRoadMode() === 'VIDEO' ? 'Dashcam Video Assessment' : '3D Simulation 45s Course',
    firstFixationLatencyMs: avgFix,
    isLatencyPass: avgFix === 0 || avgFix <= 1200,
    secondaryDwellMs: avgDwell,
    isDwellPass: avgDwell === 0 || avgDwell >= 150,
    reactionInput: snap.hazardHandledCount > 0 ? 'BRAKE' : 'NONE',
    reactionTimeMs: avgReact,
    outcome: snap.isEligible ? 'SUCCESS' : (snap.collisionCount > 0 ? 'COLLISION' : 'RETEST'),
    score: Math.round(snap.finalScore),
    eyesOpenAvg: snap.avgEyesOpen,
    vivaGrade: snap.vivaSummary.grade || 'N/A',
    vivaScore: Math.round(snap.vivaPct),
    mambaSsmNorm: Number((visionMamba.getTelemetry && visionMamba.getTelemetry().ssmHiddenNorm) || 1.84),
  };

  try {
    const res = await fetch('http://localhost:8000/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      logRecentEvent('💾', `Saved final scorecard to backend (${payload.sessionId})`, 'Info');
    }
  } catch (err) {
    // Backend offline — keep local CSV/JSON export unaffected
  }
}

// =========================================================================
// GAME-STYLE SUBTLE SCORE DEDUCTION & REACTION FEED
// =========================================================================
function pushGameFeedItem({ badgeText, title, reason, variant = 'penalty', durationMs = 3800 }) {
  const feed = document.getElementById('game-score-feed');
  if (!feed) return;

  const item = document.createElement('div');
  item.className = `gsf-item ${variant}`;
  item.innerHTML = `
    <span class="gsf-badge">${badgeText}</span>
    <div class="gsf-body">
      <div class="gsf-title">${title}</div>
      ${reason ? `<div class="gsf-reason">${reason}</div>` : ''}
    </div>
  `;

  feed.prepend(item);
  while (feed.children.length > 3) {
    feed.removeChild(feed.lastChild);
  }

  setTimeout(() => {
    item.classList.add('gsf-out');
    setTimeout(() => {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 360);
  }, durationMs);
}

function triggerScoreDeltaPop(deltaText, isNegative = true) {
  const el = document.getElementById('stat-score-delta');
  const tile = document.getElementById('es-tile-score');
  if (el) {
    el.textContent = deltaText;
    el.className = 'score-delta-pop';
    void el.offsetWidth;
    el.classList.add(isNegative ? 'show-neg' : 'show-pos');
  }
  if (tile && isNegative) {
    tile.classList.remove('flash-hit');
    void tile.offsetWidth;
    tile.classList.add('flash-hit');
    setTimeout(() => tile.classList.remove('flash-hit'), 900);
  }
}

export function showPositiveReactionToast(title, reason = '') {
  pushGameFeedItem({
    badgeText: '✓ OK',
    title,
    reason,
    variant: 'success',
    durationMs: 2800,
  });
}

export function showViolationToast(violation) {
  if (!violation) return;
  const pts = violation.penaltyPoints || 10;
  const reason = violation.description || '';
  pushGameFeedItem({
    badgeText: `-${pts}`,
    title: violation.title || 'Rule Violation',
    reason,
    variant: pts >= 20 ? 'penalty' : 'warning',
    durationMs: 4200,
  });
  triggerScoreDeltaPop(`-${pts} pts`, true);
  logRecentEvent('🚨', `${violation.title} (-${pts} pts)${reason ? ` · ${reason}` : ''}`, 'High');
}

export function updateCameraModeLabel(mode) {
  // 5. Update `updateCameraModeLabel` to keep buttons crisp
  const btn = document.getElementById('btn-toggle-camera-view');
  if (btn) {
    btn.textContent = mode === 'CHASE' ? 'Chase [V]' : 'Cockpit [V]';
    btn.classList.toggle('is-active', mode === 'CHASE');
  }
}

export function updateVoiceButtonState(isMuted) {
  const btn = document.getElementById('btn-toggle-voice');
  if (btn) {
    btn.textContent = isMuted ? 'Voice Off' : 'Voice On';
    btn.classList.toggle('is-active', !isMuted);
  }
}

