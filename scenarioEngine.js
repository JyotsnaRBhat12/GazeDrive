// GazeDrive Scenario Execution & Hazard Fixation Evaluation Engine
// Strict separation between:
//   - Reaction Detection (newly initiated keyboard input after hazard onset)
//   - Physical Reaction Validation (actual deceleration, speed drop, stopping distance, lateral clearance)
//   - Attention Evaluation (MediaPipe first-fixation latency & secondary dwell)
//
// Explicit 9-State Lifecycle:
//   WAITING_FOR_HAZARD -> HAZARD_ACTIVE -> RESPONSE_DETECTED -> RESPONSE_VALIDATING
//     -> RESPONSE_SUCCESS -> HAZARD_CLEARED -> TRIAL_COMPLETED
//   Any active/validating state may transition to:
//     -> COLLISION -> TRIAL_COMPLETED
//     -> RESPONSE_FAILED -> TRIAL_COMPLETED

import { esp32Haptics } from './esp32Haptics.js';
import { CONFIG } from './config.js';
import {
  computeLateralClearance,
  computeLongitudinalGap,
  computeStoppingDistance,
  computeTimeToCollision,
} from './collision.js';

export const SCENARIO_STATES = {
  WAITING_FOR_HAZARD: 'WAITING_FOR_HAZARD',
  HAZARD_ACTIVE: 'HAZARD_ACTIVE',
  RESPONSE_DETECTED: 'RESPONSE_DETECTED',
  RESPONSE_VALIDATING: 'RESPONSE_VALIDATING',
  RESPONSE_SUCCESS: 'RESPONSE_SUCCESS',
  HAZARD_CLEARED: 'HAZARD_CLEARED',
  RESPONSE_FAILED: 'RESPONSE_FAILED',
  COLLISION: 'COLLISION',
  TRIAL_COMPLETED: 'TRIAL_COMPLETED',
};

function resolveCandidateId() {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('gazedrive_candidate_id');
      if (saved && saved.trim()) return saved.trim();
      const generated = `DRV-${Math.floor(1000 + Math.random() * 9000)}`;
      localStorage.setItem('gazedrive_candidate_id', generated);
      return generated;
    }
  } catch (e) {
    // Ignore storage errors in restricted/node contexts
  }
  return `SESSION-${Date.now().toString(36).toUpperCase()}`;
}

export class ScenarioEngine {
  constructor() {
    this.scenarios = [];
    this.activeScenario = null;
    this.scenarioIndex = 0;
    this.candidateId = resolveCandidateId();

    // Simulation clock (only advances when effectiveDt > 0)
    this.clockMs = 0;
    this.postTrialTimerMs = 0;
    this.postTrialAdvanceDelayMs = 3500;
    this.isRunning = false;
    this.state = SCENARIO_STATES.WAITING_FOR_HAZARD;
    this.isAlertActive = false;
    this.isFrozen = false;

    // Fixation / Attention Metrics (strictly separated from driving response)
    this.firstFixationLatencyMs = null;
    this.isLatencyPass = false;
    this.secondaryDwellMs = 0;
    this.isDwellPass = false;
    this.isGazeCurrentlyInside = false;

    // Genuine rolling eyes-open average (no hardcoded values)
    this.eyesOpenSum = 0;
    this.eyesOpenSamples = 0;

    // Input transition tracking (ignores pre-held inputs at hazard onset)
    this.prevRawBrake = false;
    this.prevRawHandbrake = false;
    this.prevSteerDir = 'NONE'; // 'NONE' | 'SWERVE_LEFT' | 'SWERVE_RIGHT'
    this.brakeHeldAtOnset = false;
    this.handbrakeHeldAtOnset = false;
    this.steerHeldAtOnset = 'NONE';

    // Reaction & Physical Validation Metrics
    this.reactionInput = 'NONE';
    this.reactionTimeMs = null;
    this.reactionDetectedClockMs = null;
    this.invalidActionAttempted = null;
    this.ignoredPreHeldInput = false;

    this.initialSpeedMs = 0;
    this.initialDistanceM = 0;
    this.initialPlayerX = CONFIG.LANES.leftCenterX;
    this.speedAfterBrakingMs = 0;
    this.minSpeedDuringValidationMs = Infinity;
    this.maxDecelMs2 = 0;
    this.decelSampleSum = 0;
    this.decelSampleCount = 0;
    this.minLongitudinalGapM = Infinity;
    this.minLateralClearanceM = Infinity;
    this.maxLateralDisplacementM = 0;
    this.stoppingDistanceM = 0;
    this.minTtcSeconds = Infinity;
    this.alternatePathClear = true;
    this.hasCollided = false;
    this.collisionDetails = null;
    this.failureReason = null;

    this.outcome = 'PENDING'; // 'PENDING' | 'SUCCESS' | 'COLLISION' | 'FAILED'
    this.drivingOutcome = 'PENDING';
    this.attentionOutcome = 'PENDING';
    this.finalTrialResult = null;
    this.hasConcluded = false;

    // Current hazard box (either projected from world-space or fallback keyframes)
    this.currentHazardBox = null;

    // Hazard Occurrence Tolerance & Multi-Trial Tracking
    this.maxAcceptableHazards = 99; // Allow continuing through the full 45s driving test
    this.failThreshold = 99;
    this.totalHazardOccurrences = 0;
    this.failedHazardOccurrences = 0;
    this.occurrenceHistory = [];
    this.isTestDisqualified = false;
    this.waitingForUserContinue = false; // True while real-world missed-hazard warning modal is shown

    // Callbacks
    this.onTrialCompleted = null;
    this.onScenarioTick = null;
    this.onAlertOnset = null;
    this.onHazardMissedWarning = null; // Fired on FAILED or COLLISION to show real-world warning + Continue button
    this.onTestFailedDueToHazards = null;
    this.onStateChange = null;

    if (typeof fetch !== 'undefined') {
      this.loadScenarios();
    }
  }

  transitionTo(newState) {
    if (this.state === newState) return;
    const prev = this.state;
    this.state = newState;
    if (this.onStateChange) {
      this.onStateChange({ from: prev, to: newState, clockMs: Math.round(this.clockMs) });
    }
  }

  async loadScenarios() {
    try {
      const res = await fetch('/scenarios.json');
      if (res.ok) {
        const data = await res.json();
        this.scenarios = data.scenarios || [];
        if (this.scenarios.length > 0 && !this.activeScenario) {
          this.setScenario(0);
        }
      }
    } catch (e) {
      console.warn('[ScenarioEngine] Could not load scenarios.json, retrying via FastAPI:', e);
      try {
        const res2 = await fetch('http://localhost:8000/api/scenarios');
        if (res2.ok) {
          const data = await res2.json();
          this.scenarios = data.scenarios || [];
          if (this.scenarios.length > 0 && !this.activeScenario) this.setScenario(0);
        }
      } catch (err) {
        console.error('[ScenarioEngine] Failed to load scenarios:', err);
      }
    }
  }

  setScenariosList(list) {
    this.scenarios = Array.isArray(list) ? list : [];
    if (this.scenarios.length > 0) {
      this.setScenario(0);
    }
  }

  setScenario(index) {
    if (index >= 0 && index < this.scenarios.length) {
      this.scenarioIndex = index;
      this.activeScenario = this.scenarios[index];
      this.resetTrial();
    }
  }

  nextScenario() {
    if (this.scenarios.length === 0) return;
    const nextIdx = (this.scenarioIndex + 1) % this.scenarios.length;
    this.setScenario(nextIdx);
  }

  resetTrial() {
    this.clockMs = 0;
    this.postTrialTimerMs = 0;
    this.isRunning = true;
    this.state = SCENARIO_STATES.WAITING_FOR_HAZARD;
    this.isAlertActive = false;
    this.isFrozen = false;

    this.firstFixationLatencyMs = null;
    this.isLatencyPass = false;
    this.secondaryDwellMs = 0;
    this.isDwellPass = false;
    this.isGazeCurrentlyInside = false;

    this.eyesOpenSum = 0;
    this.eyesOpenSamples = 0;

    this.prevRawBrake = false;
    this.prevRawHandbrake = false;
    this.prevSteerDir = 'NONE';
    this.brakeHeldAtOnset = false;
    this.handbrakeHeldAtOnset = false;
    this.steerHeldAtOnset = 'NONE';

    this.reactionInput = 'NONE';
    this.reactionTimeMs = null;
    this.reactionDetectedClockMs = null;
    this.invalidActionAttempted = null;
    this.ignoredPreHeldInput = false;

    this.initialSpeedMs = 0;
    this.initialDistanceM = 0;
    this.initialPlayerX = CONFIG.LANES.leftCenterX;
    this.speedAfterBrakingMs = 0;
    this.minSpeedDuringValidationMs = Infinity;
    this.maxDecelMs2 = 0;
    this.decelSampleSum = 0;
    this.decelSampleCount = 0;
    this.minLongitudinalGapM = Infinity;
    this.minLateralClearanceM = Infinity;
    this.maxLateralDisplacementM = 0;
    this.stoppingDistanceM = 0;
    this.minTtcSeconds = Infinity;
    this.alternatePathClear = true;
    this.hasCollided = false;
    this.collisionDetails = null;
    this.failureReason = null;

    this.outcome = 'PENDING';
    this.drivingOutcome = 'PENDING';
    this.attentionOutcome = 'PENDING';
    this.finalTrialResult = null;
    this.hasConcluded = false;
    this.currentHazardBox = null;
    this.waitingForUserContinue = false;
  }

  /**
   * Called when user clicks "Continue Test" on the missed-hazard warning modal.
   * Advances cleanly to the next scenario hazard so the candidate finishes the 45s test.
   */
  advanceAfterWarning() {
    this.waitingForUserContinue = false;
    this.nextScenario();
  }

  /**
   * Determines raw discrete inputs from the input object, distinguishing left/right steering
   * and foot brake vs handbrake.
   * Convention (LHT looking down +Z): steer < 0 => SWERVE_LEFT (+X), steer > 0 => SWERVE_RIGHT (-X).
   */
  extractRawInputs(input) {
    if (!input) {
      return { brake: false, handbrake: false, steerDir: 'NONE' };
    }
    const rawBrake = input.rawBrake !== undefined ? input.rawBrake > 0.05 : input.brake > 0.08;
    const rawHandbrake = input.rawHandbrake !== undefined ? input.rawHandbrake > 0.05 : input.handbrake > 0.08;
    const steerVal = input.rawSteer !== undefined ? input.rawSteer : (input.steer || 0);
    let steerDir = 'NONE';
    if (steerVal < -0.35) steerDir = 'SWERVE_LEFT';
    else if (steerVal > 0.35) steerDir = 'SWERVE_RIGHT';

    return { brake: rawBrake, handbrake: rawHandbrake, steerDir };
  }

  /**
   * Strict allowed action check (fixes the old logical OR bug).
   */
  isActionStrictlyAllowed(action, allowedActions) {
    if (!Array.isArray(allowedActions) || allowedActions.length === 0) return false;
    return allowedActions.includes(action);
  }

  /**
   * Called directly by hazards.js unified collision system when the player vehicle
   * collides with the active scenario hazard.
   */
  notifyCollision(hazardInfo = null) {
    if (!this.isRunning || !this.activeScenario || this.hasConcluded) return;
    if (this.state === SCENARIO_STATES.WAITING_FOR_HAZARD) return;

    this.hasCollided = true;
    this.collisionDetails = hazardInfo;
    this.outcome = 'COLLISION';
    this.drivingOutcome = 'COLLISION';
    this.failureReason = `Collided with ${hazardInfo ? hazardInfo.name : this.activeScenario.name}`;
    this.transitionTo(SCENARIO_STATES.COLLISION);
    this.isFrozen = true;
    esp32Haptics.triggerHaptic('COLLISION', 650, 100);
    this.concludeTrial();
  }

  /**
   * Single-clock simulation update. Completely freezes when dt <= 0.
   *
   * @param {number} dt Delta time in seconds (0 when paused!)
   * @param {object} gaze { x, y, valid }
   * @param {object} input { steer, throttle, brake, handbrake, rawSteer, rawBrake }
   * @param {number} screenW Canvas width in pixels
   * @param {number} screenH Canvas height in pixels
   * @param {object|null} vehicleState Real physical world state from main/car/hazards/rules
   */
  update(dt, gaze, input, screenW, screenH, vehicleState = null) {
    // STRICT PAUSE FREEZE: do NOT advance clock, deadlines, gaze dwell, or post-trial timer!
    if (!this.isRunning || !this.activeScenario || !dt || dt <= 0) {
      return this.getState();
    }

    // Handle post-trial auto-advance on the simulation clock (never while waiting for user Continue!)
    if (this.state === SCENARIO_STATES.TRIAL_COMPLETED || this.isFrozen) {
      if (!this.waitingForUserContinue && !this.isTestDisqualified) {
        this.postTrialTimerMs += dt * 1000;
        if (this.postTrialTimerMs >= this.postTrialAdvanceDelayMs) {
          this.nextScenario();
        }
      }
      return this.getState();
    }

    const raw = this.extractRawInputs(input);

    // Record genuine real-time eye openness samples when provided
    if (vehicleState && typeof vehicleState.eyesOpen === 'number' && Number.isFinite(vehicleState.eyesOpen)) {
      this.eyesOpenSum += vehicleState.eyesOpen;
      this.eyesOpenSamples++;
    }

    this.clockMs += dt * 1000;
    const { alertOnsetMs, freezeWindowMs, keyframes, allowedActions } = this.activeScenario;
    const physicsCfg = CONFIG.PHYSICS;

    // Use real projected world-space hazard box (including real 3D red traffic signal!).
    // Never fall back to mismatched keyframe distances when real world state exists!
    const policyType = this.activeScenario.policyType || this.activeScenario.hazardType || 'VEHICLE';
    const hazardWorld = vehicleState ? vehicleState.hazardWorld : null;
    if (hazardWorld && hazardWorld.screenBox) {
      this.currentHazardBox = hazardWorld.screenBox;
    } else if (policyType === 'RED_SIGNAL' && vehicleState && vehicleState.upcomingIntersection && vehicleState.carPos) {
      const realDist = Math.max(
        0,
        Math.round(vehicleState.upcomingIntersection.stopLineZ - (vehicleState.carPos.z + CONFIG.VEHICLE_DIMS.halfLength))
      );
      this.currentHazardBox = {
        minX: Math.round(screenW * 0.44),
        minY: Math.round(screenH * 0.14),
        maxX: Math.round(screenW * 0.56),
        maxY: Math.round(screenH * 0.34),
        boxW: Math.round(screenW * 0.12),
        boxH: Math.round(screenH * 0.20),
        centerX: Math.round(screenW * 0.50),
        centerY: Math.round(screenH * 0.24),
        distanceM: realDist,
        confidence: 0.99,
        type: 'RED_SIGNAL',
        name: 'RED TRAFFIC SIGNAL',
      };
    } else {
      this.currentHazardBox = this.interpolateBox(this.clockMs, keyframes, screenW, screenH);
    }

    // 1. WAITING_FOR_HAZARD -> HAZARD_ACTIVE
    if (this.state === SCENARIO_STATES.WAITING_FOR_HAZARD) {
      if (this.clockMs >= alertOnsetMs) {
        this.isAlertActive = true;
        this.transitionTo(SCENARIO_STATES.HAZARD_ACTIVE);

        // Snapshot pre-held inputs at hazard onset so they CANNOT count as a new reaction
        this.brakeHeldAtOnset = raw.brake;
        this.handbrakeHeldAtOnset = raw.handbrake;
        this.steerHeldAtOnset = raw.steerDir;

        // Snapshot initial physical state
        this.initialSpeedMs = vehicleState ? Math.max(0, vehicleState.speedMs || 0) : 0;
        this.initialPlayerX = vehicleState && vehicleState.carPos ? vehicleState.carPos.x : CONFIG.LANES.leftCenterX;
        this.initialDistanceM = this.computeCurrentGapM(vehicleState);
        this.minSpeedDuringValidationMs = this.initialSpeedMs;
        this.stoppingDistanceM = computeStoppingDistance(this.initialSpeedMs, physicsCfg.nominalBrakeDecelMs2, 0);

        esp32Haptics.triggerHaptic('ALERT', 300, 75);
        if (this.onAlertOnset) {
          this.onAlertOnset(this.activeScenario, {
            initialSpeedMs: this.initialSpeedMs,
            initialDistanceM: this.initialDistanceM,
            carPos: vehicleState ? vehicleState.carPos : null,
          });
        }
      }

      // Track pre-onset edges
      this.prevRawBrake = raw.brake;
      this.prevRawHandbrake = raw.handbrake;
      this.prevSteerDir = raw.steerDir;

      if (this.onScenarioTick) this.onScenarioTick(this.getState());
      return this.getState();
    }

    // 2. Check Release of Pre-Held Inputs
    if (!raw.brake) this.brakeHeldAtOnset = false;
    if (!raw.handbrake) this.handbrakeHeldAtOnset = false;
    if (raw.steerDir !== this.steerHeldAtOnset) this.steerHeldAtOnset = 'NONE';

    // 3. Attention Tracking (Gaze inside hazard bounding box — strictly separate from driving response)
    if (this.currentHazardBox && gaze && gaze.valid) {
      const margin = 35;
      const inside =
        gaze.x >= this.currentHazardBox.minX - margin &&
        gaze.x <= this.currentHazardBox.maxX + margin &&
        gaze.y >= this.currentHazardBox.minY - margin &&
        gaze.y <= this.currentHazardBox.maxY + margin;

      this.isGazeCurrentlyInside = inside;
      if (inside) {
        if (this.firstFixationLatencyMs === null) {
          this.firstFixationLatencyMs = Math.max(0, Math.round(this.clockMs - alertOnsetMs));
          this.isLatencyPass = this.firstFixationLatencyMs <= 1200;
          if (!this.isLatencyPass) {
            esp32Haptics.triggerHaptic('WARNING', 200, 60);
          }
        }
        this.secondaryDwellMs += dt * 1000;
        if (this.secondaryDwellMs >= 150) {
          this.isDwellPass = true;
        }
      }
    } else {
      this.isGazeCurrentlyInside = false;
    }

    // 4. Continuously sample physical metrics during HAZARD_ACTIVE / RESPONSE_DETECTED / RESPONSE_VALIDATING
    if (vehicleState) {
      const currSpeedMs = Math.max(0, vehicleState.speedMs || 0);
      const currDecel = Math.max(0, vehicleState.measuredDecelMs2 || 0);
      const gapM = this.computeCurrentGapM(vehicleState);
      const latClearM = this.computeCurrentLateralClearanceM(vehicleState);
      const latDisp = vehicleState.carPos ? (vehicleState.carPos.x - this.initialPlayerX) : 0;

      if (currSpeedMs < this.minSpeedDuringValidationMs) this.minSpeedDuringValidationMs = currSpeedMs;
      if (gapM < this.minLongitudinalGapM) this.minLongitudinalGapM = gapM;
      if (latClearM < this.minLateralClearanceM) this.minLateralClearanceM = latClearM;
      if (Math.abs(latDisp) > Math.abs(this.maxLateralDisplacementM)) {
        this.maxLateralDisplacementM = latDisp;
      }

      if (currDecel > this.maxDecelMs2) this.maxDecelMs2 = currDecel;
      if (this.state === SCENARIO_STATES.RESPONSE_DETECTED || this.state === SCENARIO_STATES.RESPONSE_VALIDATING) {
        this.decelSampleSum += currDecel;
        this.decelSampleCount++;
        this.speedAfterBrakingMs = currSpeedMs;
      }

      // Compute TTC against moving hazard
      if (hazardWorld && hazardWorld.velocity) {
        const closing = currSpeedMs - (hazardWorld.velocity.z || 0);
        const ttc = computeTimeToCollision(gapM, closing);
        if (ttc < this.minTtcSeconds) this.minTtcSeconds = ttc;
      }

      // Check collision directly from unified hazard state
      if (hazardWorld && hazardWorld.collided) {
        this.notifyCollision(hazardWorld);
        return this.getState();
      }
    }

    // 5. Detect Newly Initiated Reaction (strict edge detection + strict allowedActions)
    if (this.state === SCENARIO_STATES.HAZARD_ACTIVE) {
      const newBrakePressed = raw.brake && !this.brakeHeldAtOnset && !this.prevRawBrake;
      const newHandbrakePressed = raw.handbrake && !this.handbrakeHeldAtOnset && !this.prevRawHandbrake;
      const newSteerPressed =
        raw.steerDir !== 'NONE' &&
        raw.steerDir !== this.steerHeldAtOnset &&
        raw.steerDir !== this.prevSteerDir;

      // Note if driver only kept holding pre-hazard input
      if ((raw.brake && this.brakeHeldAtOnset) || (raw.handbrake && this.handbrakeHeldAtOnset)) {
        this.ignoredPreHeldInput = true;
      }

      let detectedAction = null;
      if (newBrakePressed) detectedAction = 'BRAKE';
      else if (newHandbrakePressed) detectedAction = 'HANDBRAKE';
      else if (newSteerPressed) detectedAction = raw.steerDir;

      if (detectedAction) {
        if (this.isActionStrictlyAllowed(detectedAction, allowedActions)) {
          this.reactionInput = detectedAction;
          this.reactionTimeMs = Math.max(0, Math.round(this.clockMs - alertOnsetMs));
          this.reactionDetectedClockMs = this.clockMs;
          // Note: DO NOT mark SUCCESS here! Transition to RESPONSE_DETECTED for physical validation!
          this.transitionTo(SCENARIO_STATES.RESPONSE_DETECTED);
        } else {
          // Record disallowed action attempt (e.g., Space when only BRAKE allowed, or wrong steer direction)
          this.invalidActionAttempted = detectedAction;
          this.reactionInput = detectedAction;
          this.reactionTimeMs = Math.max(0, Math.round(this.clockMs - alertOnsetMs));
          if (detectedAction === 'SWERVE_LEFT' || detectedAction === 'SWERVE_RIGHT') {
            this.failureReason = `Disallowed steering manoeuvre (${detectedAction}); required: ${allowedActions.join(' / ')}`;
          } else if (detectedAction === 'HANDBRAKE') {
            this.failureReason = `Used handbrake (SPACE) instead of required service brake (S)`;
          }
        }
      }

      // Deadline exceeded without a valid newly-initiated reaction
      if (this.clockMs >= freezeWindowMs && this.state === SCENARIO_STATES.HAZARD_ACTIVE) {
        this.outcome = 'FAILED';
        this.drivingOutcome = 'FAILED';
        if (!this.failureReason) {
          this.failureReason = this.ignoredPreHeldInput
            ? 'Brake was already held before hazard onset; no new braking reaction initiated.'
            : 'No valid defensive reaction within the permitted reaction window.';
        }
        this.transitionTo(SCENARIO_STATES.RESPONSE_FAILED);
        this.isFrozen = true;
        esp32Haptics.triggerHaptic('WARNING', 450, 85);
        this.concludeTrial();
        return this.getState();
      }
    }

    // 6. RESPONSE_DETECTED -> RESPONSE_VALIDATING (after brief physical ramp-up grace)
    if (this.state === SCENARIO_STATES.RESPONSE_DETECTED) {
      if (this.clockMs - this.reactionDetectedClockMs >= physicsCfg.reactionGraceMs) {
        this.transitionTo(SCENARIO_STATES.RESPONSE_VALIDATING);
      }
    }

    // 7. RESPONSE_VALIDATING: Physically verify actual vehicle response according to hazard policy
    if (this.state === SCENARIO_STATES.RESPONSE_VALIDATING) {
      const validation = this.evaluatePhysicalResponse(policyType, vehicleState, raw);
      if (validation.status === 'SUCCESS') {
        this.outcome = 'SUCCESS';
        this.drivingOutcome = 'SUCCESS';
        this.transitionTo(SCENARIO_STATES.RESPONSE_SUCCESS);
        esp32Haptics.triggerHaptic('BRAKE', 300, 55);
        this.transitionTo(SCENARIO_STATES.HAZARD_CLEARED);
        this.isFrozen = true;
        this.concludeTrial();
        return this.getState();
      } else if (validation.status === 'FAIL') {
        this.outcome = 'FAILED';
        this.drivingOutcome = 'FAILED';
        this.failureReason = validation.reason;
        this.transitionTo(SCENARIO_STATES.RESPONSE_FAILED);
        this.isFrozen = true;
        esp32Haptics.triggerHaptic('WARNING', 450, 85);
        this.concludeTrial();
        return this.getState();
      }
      // If deadline expires while still validating, perform final evaluation
      if (this.clockMs >= freezeWindowMs) {
        const finalCheck = this.evaluatePhysicalResponse(policyType, vehicleState, raw, true);
        if (finalCheck.status === 'SUCCESS') {
          this.outcome = 'SUCCESS';
          this.drivingOutcome = 'SUCCESS';
          this.transitionTo(SCENARIO_STATES.RESPONSE_SUCCESS);
          this.transitionTo(SCENARIO_STATES.HAZARD_CLEARED);
        } else {
          this.outcome = 'FAILED';
          this.drivingOutcome = 'FAILED';
          this.failureReason = finalCheck.reason || 'Vehicle did not achieve a safe physical response before deadline.';
          this.transitionTo(SCENARIO_STATES.RESPONSE_FAILED);
        }
        this.isFrozen = true;
        this.concludeTrial();
        return this.getState();
      }
    }

    this.prevRawBrake = raw.brake;
    this.prevRawHandbrake = raw.handbrake;
    this.prevSteerDir = raw.steerDir;

    if (this.onScenarioTick) {
      this.onScenarioTick(this.getState());
    }

    return this.getState();
  }

  /**
   * Hazard-specific physical validation policy (Part C, E, F).
   * Never trusts keypress alone; verifies actual speed drop, deceleration, gap, or clear lateral shift.
   */
  evaluatePhysicalResponse(policyType, vehicleState, raw, isDeadline = false) {
    const physicsCfg = CONFIG.PHYSICS;
    const speedMs = vehicleState ? Math.max(0, vehicleState.speedMs || 0) : 0;
    const hazardWorld = vehicleState ? vehicleState.hazardWorld : null;
    const hazardSpeedZ = hazardWorld && hazardWorld.velocity ? Math.max(0, hazardWorld.velocity.z || 0) : 0;
    const avgDecel = this.decelSampleCount > 0 ? this.decelSampleSum / this.decelSampleCount : 0;
    const gapM = this.computeCurrentGapM(vehicleState);
    const speedDropMs = Math.max(0, this.initialSpeedMs - speedMs);
    const effectiveDecel = Math.max(avgDecel, this.maxDecelMs2);
    const isStopped = speedMs <= 0.6;
    const decelConfirmed = effectiveDecel >= physicsCfg.brakeDecelThresholdMs2 || speedDropMs >= 2.0 || isStopped;
    const hasSignificantInitialSpeed = this.initialSpeedMs > 1.5;

    // A. Steering Validation Branch (SWERVE_LEFT / SWERVE_RIGHT)
    if (this.reactionInput === 'SWERVE_LEFT' || this.reactionInput === 'SWERVE_RIGHT') {
      const expectedSign = this.reactionInput === 'SWERVE_LEFT' ? 1 : -1; // +X is LEFT, -X is RIGHT
      const actualSignedShift = expectedSign * this.maxLateralDisplacementM;

      // Reject if wrong-direction displacement or insufficient lane shift
      if (actualSignedShift < physicsCfg.swerveMinDisplacementM) {
        if (!isDeadline) return { status: 'PENDING' };
        return {
          status: 'FAIL',
          reason: `Insufficient lateral displacement (${actualSignedShift.toFixed(2)} m) for ${this.reactionInput}; required ≥ ${physicsCfg.swerveMinDisplacementM} m.`,
        };
      }

      // Check alternate path safety against other physical hazards
      if (vehicleState && typeof vehicleState.isPathClear === 'function' && vehicleState.carPos) {
        const carX = vehicleState.carPos.x;
        const carZ = vehicleState.carPos.z;
        const clear = vehicleState.isPathClear(carX - 0.8, carX + 0.8, carZ - 2.0, carZ + 12.0, hazardWorld ? hazardWorld.id : null);
        this.alternatePathClear = clear;
        if (!clear) {
          return {
            status: 'FAIL',
            reason: `Unsafe evasive manoeuvre (${this.reactionInput}): alternate lane was obstructed by another vehicle/hazard.`,
          };
        }
      }

      // Check if player safely cleared the hazard longitudinally or has clear lateral separation
      const lateralClearM = this.computeCurrentLateralClearanceM(vehicleState);
      if (lateralClearM >= physicsCfg.minSafeLateralClearanceM) {
        if (gapM < -1.0 || isDeadline || lateralClearM >= 0.8) {
          return { status: 'SUCCESS' };
        }
      }

      if (!isDeadline) return { status: 'PENDING' };
      return {
        status: 'FAIL',
        reason: `Swerve manoeuvre did not achieve safe lateral clearance (${lateralClearM.toFixed(2)} m).`,
      };
    }

    // B. Braking Validation Branch (Policy-specific requirements!)
    if (this.reactionInput === 'BRAKE') {
      // Did the player actually decelerate?
      if (hasSignificantInitialSpeed && !decelConfirmed) {
        if (!isDeadline) return { status: 'PENDING' };
        return {
          status: 'FAIL',
          reason: `Brake pressed, but insufficient deceleration measured (peak ${effectiveDecel.toFixed(1)} m/s², speed drop ${(speedDropMs * 3.6).toFixed(1)} km/h).`,
        };
      }

      // Policy 1: Lead Vehicle Sudden Braking
      if (policyType === 'LEAD_VEHICLE_BRAKE' || policyType === 'VEHICLE') {
        const safeGap = physicsCfg.safeFollowingGapM;
        const matchingLead = speedMs <= hazardSpeedZ + 0.8;
        const enoughGap = gapM >= safeGap;
        if (enoughGap && (isStopped || matchingLead)) {
          return { status: 'SUCCESS' };
        }
        // Check if player physically cannot stop before impact at deadline
        if (isDeadline) {
          if (gapM > 1.5 && speedMs <= hazardSpeedZ + 2.0 && decelConfirmed) {
            return { status: 'SUCCESS' };
          }
          return {
            status: 'FAIL',
            reason: `Failed to stop safely behind lead vehicle (gap: ${gapM.toFixed(1)} m, speed: ${(speedMs * 3.6).toFixed(0)} km/h vs lead ${(hazardSpeedZ * 3.6).toFixed(0)} km/h).`,
          };
        }
        return { status: 'PENDING' };
      }

      // Policy 2: Pedestrian Crossing / Blind-Corner Pedestrian
      if (policyType === 'PEDESTRIAN_CROSSING' || policyType === 'BLIND_CORNER_PEDESTRIAN' || policyType === 'PEDESTRIAN') {
        const stopBuffer = physicsCfg.stoppingBufferM;
        if (isStopped && gapM >= stopBuffer) {
          return { status: 'SUCCESS' };
        }
        // Check if pedestrian has already walked clear of the player's lane while player slowed down safely
        if (hazardWorld && Math.abs(hazardWorld.position.x - (vehicleState?.carPos?.x || 2.2)) > 2.2 && gapM >= 0 && decelConfirmed) {
          return { status: 'SUCCESS' };
        }
        if (isDeadline) {
          if (gapM >= stopBuffer && (isStopped || speedDropMs >= 0.65 * this.initialSpeedMs)) {
            return { status: 'SUCCESS' };
          }
          return {
            status: 'FAIL',
            reason: `Failed to stop before pedestrian crossing path (remaining gap: ${gapM.toFixed(1)} m, speed: ${(speedMs * 3.6).toFixed(0)} km/h).`,
          };
        }
        return { status: 'PENDING' };
      }

      // Policy 3: Red Traffic Signal Stop
      if (policyType === 'RED_SIGNAL') {
        const inter = vehicleState ? vehicleState.upcomingIntersection : null;
        if (inter) {
          const frontBumperZ = (vehicleState.carPos ? vehicleState.carPos.z : 0) + CONFIG.VEHICLE_DIMS.halfLength;
          const distToStopLine = inter.stopLineZ - frontBumperZ;
          if (distToStopLine < -0.5) {
            return {
              status: 'FAIL',
              reason: `Overran red signal stop line by ${Math.abs(distToStopLine).toFixed(1)} m.`,
            };
          }
          if (isStopped && distToStopLine >= 0) {
            return { status: 'SUCCESS' };
          }
          if (isDeadline) {
            return {
              status: 'FAIL',
              reason: `Failed to halt before red signal stop line (speed: ${(speedMs * 3.6).toFixed(0)} km/h, distance: ${distToStopLine.toFixed(1)} m).`,
            };
          }
          return { status: 'PENDING' };
        }
      }

      // Policy 4: Cyclist Emerging / Motorcycle Merge / Road Obstruction
      if (isStopped && gapM >= physicsCfg.stoppingBufferM) {
        return { status: 'SUCCESS' };
      }
      const speedReductionRatio = this.initialSpeedMs > 0.5 ? speedDropMs / this.initialSpeedMs : 1.0;
      if (decelConfirmed && speedReductionRatio >= 0.6 && gapM >= 3.0) {
        return { status: 'SUCCESS' };
      }
      if (isDeadline) {
        if (gapM >= physicsCfg.stoppingBufferM && decelConfirmed && (isStopped || speedReductionRatio >= 0.45)) {
          return { status: 'SUCCESS' };
        }
        return {
          status: 'FAIL',
          reason: `Insufficient braking response for ${policyType} (speed ${(speedMs * 3.6).toFixed(0)} km/h, gap ${gapM.toFixed(1)} m).`,
        };
      }
      return { status: 'PENDING' };
    }

    return { status: isDeadline ? 'FAIL' : 'PENDING', reason: 'No valid braking or evasive response completed.' };
  }

  computeCurrentGapM(vehicleState) {
    if (!vehicleState) return 0;
    const carPos = vehicleState.carPos;
    const hazardWorld = vehicleState.hazardWorld;
    if (carPos && hazardWorld && hazardWorld.position && hazardWorld.dimensions) {
      return computeLongitudinalGap(carPos, CONFIG.VEHICLE_DIMS, hazardWorld.position, hazardWorld.dimensions);
    }
    if (vehicleState.upcomingIntersection && carPos) {
      return vehicleState.upcomingIntersection.stopLineZ - (carPos.z + CONFIG.VEHICLE_DIMS.halfLength);
    }
    return this.currentHazardBox ? this.currentHazardBox.distanceM : 0;
  }

  computeCurrentLateralClearanceM(vehicleState) {
    if (!vehicleState || !vehicleState.carPos || !vehicleState.hazardWorld) return Infinity;
    const hw = vehicleState.hazardWorld;
    if (!hw.position || !hw.dimensions) return Infinity;
    return computeLateralClearance(vehicleState.carPos, CONFIG.VEHICLE_DIMS, hw.position, hw.dimensions);
  }

  interpolateBox(clockMs, keyframes, screenW, screenH) {
    if (!keyframes || keyframes.length === 0) return null;
    if (clockMs < keyframes[0].timeMs) {
      return this.keyframeToPixelBox(keyframes[0], screenW, screenH);
    }
    if (clockMs >= keyframes[keyframes.length - 1].timeMs) {
      return this.keyframeToPixelBox(keyframes[keyframes.length - 1], screenW, screenH);
    }
    for (let i = 0; i < keyframes.length - 1; i++) {
      const k0 = keyframes[i];
      const k1 = keyframes[i + 1];
      if (clockMs >= k0.timeMs && clockMs <= k1.timeMs) {
        const span = k1.timeMs - k0.timeMs || 1;
        const alpha = (clockMs - k0.timeMs) / span;
        const boxX = k0.box.x + (k1.box.x - k0.box.x) * alpha;
        const boxY = k0.box.y + (k1.box.y - k0.box.y) * alpha;
        const boxW = k0.box.w + (k1.box.w - k0.box.w) * alpha;
        const boxH = k0.box.h + (k1.box.h - k0.box.h) * alpha;
        const dist = Math.round(k0.distanceM + (k1.distanceM - k0.distanceM) * alpha);
        const conf = k0.conf + (k1.conf - k0.conf) * alpha;

        const pxW = boxW * screenW;
        const pxH = boxH * screenH;
        const pxMinX = (boxX - boxW / 2) * screenW;
        const pxMinY = (boxY - boxH / 2) * screenH;

        return {
          minX: Math.round(pxMinX),
          minY: Math.round(pxMinY),
          maxX: Math.round(pxMinX + pxW),
          maxY: Math.round(pxMinY + pxH),
          boxW: Math.round(pxW),
          boxH: Math.round(pxH),
          centerX: Math.round(boxX * screenW),
          centerY: Math.round(boxY * screenH),
          distanceM: dist,
          confidence: Math.round(conf * 100) / 100,
          type: this.activeScenario.hazardType,
          name: this.activeScenario.targetClass.toUpperCase(),
        };
      }
    }
    return null;
  }

  keyframeToPixelBox(k, screenW, screenH) {
    const pxW = k.box.w * screenW;
    const pxH = k.box.h * screenH;
    const pxMinX = (k.box.x - k.box.w / 2) * screenW;
    const pxMinY = (k.box.y - k.box.h / 2) * screenH;
    return {
      minX: Math.round(pxMinX),
      minY: Math.round(pxMinY),
      maxX: Math.round(pxMinX + pxW),
      maxY: Math.round(pxMinY + pxH),
      boxW: Math.round(pxW),
      boxH: Math.round(pxH),
      centerX: Math.round(k.box.x * screenW),
      centerY: Math.round(k.box.y * screenH),
      distanceM: k.distanceM,
      confidence: k.conf,
      type: this.activeScenario.hazardType,
      name: this.activeScenario.targetClass.toUpperCase(),
    };
  }

  concludeTrial() {
    if (this.hasConcluded) return;
    this.hasConcluded = true;

    const fixLatency = this.firstFixationLatencyMs; // null if driver never fixated
    const dwell = Math.round(this.secondaryDwellMs);
    const passLatency = fixLatency !== null && fixLatency <= 1200;
    const passDwell = dwell >= 150;
    const attentionPass = passLatency && passDwell;
    this.attentionOutcome = fixLatency === null ? 'NOT_FIXATED' : (attentionPass ? 'PASS' : 'FAIL');

    const isDrivingSuccess = this.outcome === 'SUCCESS';
    this.drivingOutcome = isDrivingSuccess ? 'SUCCESS' : (this.outcome === 'COLLISION' ? 'COLLISION' : 'FAILED');

    // Overall pass requires BOTH safe physical driving AND genuine gaze attention
    const isPass = isDrivingSuccess && attentionPass;

    this.totalHazardOccurrences++;
    if (!isDrivingSuccess || !attentionPass) {
      this.failedHazardOccurrences++;
    }

    const avgDecel = this.decelSampleCount > 0 ? this.decelSampleSum / this.decelSampleCount : 0;
    const eyesOpenAvg = this.eyesOpenSamples > 0
      ? Math.round((this.eyesOpenSum / this.eyesOpenSamples) * 10) / 10
      : null;

    // Separate scoring components (Attention: 40 pts, Physical Driving: 60 pts)
    let attentionScore = 0;
    if (passLatency) attentionScore += 25;
    if (passDwell) attentionScore += 15;

    let drivingScore = 0;
    if (this.outcome === 'SUCCESS') {
      drivingScore = 60;
    } else if (this.outcome === 'FAILED') {
      drivingScore = 15;
    } else if (this.outcome === 'COLLISION') {
      drivingScore = 0;
    }
    const score = attentionScore + drivingScore;

    const occurrenceRecord = {
      occurrenceIndex: this.totalHazardOccurrences,
      scenarioId: this.activeScenario ? this.activeScenario.id : 'SCN_UNKNOWN',
      scenarioName: this.activeScenario ? this.activeScenario.name : 'Hazard Encounter',
      hazardType: this.activeScenario ? this.activeScenario.hazardType : 'UNKNOWN',
      outcome: this.outcome,
      drivingOutcome: this.drivingOutcome,
      attentionOutcome: this.attentionOutcome,
      fixationLatencyMs: fixLatency,
      isLatencyPass: passLatency,
      secondaryDwellMs: dwell,
      isDwellPass: passDwell,
      reactionInput: this.reactionInput,
      reactionTimeMs: this.reactionTimeMs,
      initialSpeedKmh: Math.round(this.initialSpeedMs * 3.6 * 10) / 10,
      speedAfterBrakingKmh: Math.round(this.speedAfterBrakingMs * 3.6 * 10) / 10,
      measuredDecelMs2: Math.round(Math.max(avgDecel, this.maxDecelMs2) * 100) / 100,
      collided: this.hasCollided,
      failureReason: this.failureReason,
      isPass,
    };
    this.occurrenceHistory.push(occurrenceRecord);

    const shouldFailTest =
      this.failedHazardOccurrences >= this.failThreshold ||
      (this.totalHazardOccurrences >= this.maxAcceptableHazards && this.failedHazardOccurrences > 0);

    this.finalTrialResult = {
      sessionId: `GD-${Date.now().toString(36).toUpperCase()}`,
      candidateId: this.candidateId,
      timestamp: Date.now(),
      scenarioId: this.activeScenario.id,
      scenarioName: this.activeScenario.name,
      hazardType: this.activeScenario.hazardType,
      hazardActivationMs: this.activeScenario.alertOnsetMs,
      firstFixationLatencyMs: fixLatency !== null ? fixLatency : -1,
      isLatencyPass: passLatency,
      secondaryDwellMs: dwell,
      isDwellPass: passDwell,
      attentionOutcome: this.attentionOutcome,
      drivingOutcome: this.drivingOutcome,
      reactionInput: this.reactionInput,
      reactionTimeMs: this.reactionTimeMs !== null ? this.reactionTimeMs : -1,
      initialSpeedKmh: Math.round(this.initialSpeedMs * 3.6 * 10) / 10,
      speedAfterBrakingKmh: Math.round(this.speedAfterBrakingMs * 3.6 * 10) / 10,
      measuredDecelMs2: Math.round(Math.max(avgDecel, this.maxDecelMs2) * 100) / 100,
      minGapM: Number.isFinite(this.minLongitudinalGapM) ? Math.round(this.minLongitudinalGapM * 100) / 100 : null,
      minLateralClearanceM: Number.isFinite(this.minLateralClearanceM) ? Math.round(this.minLateralClearanceM * 100) / 100 : null,
      lateralDisplacementM: Math.round(this.maxLateralDisplacementM * 100) / 100,
      stoppingDistanceM: Math.round(this.stoppingDistanceM * 100) / 100,
      minTtcSeconds: Number.isFinite(this.minTtcSeconds) ? Math.round(this.minTtcSeconds * 100) / 100 : null,
      collided: this.hasCollided,
      failureReason: this.failureReason,
      outcome: this.outcome,
      score,
      attentionScore,
      drivingScore,
      eyesOpenAvg,
      alertOnsetMs: this.activeScenario.alertOnsetMs,
      freezeWindowMs: this.activeScenario.freezeWindowMs,
      totalHazardOccurrences: this.totalHazardOccurrences,
      failedHazardOccurrences: this.failedHazardOccurrences,
      maxAcceptableHazards: this.maxAcceptableHazards,
      isTestDisqualified: shouldFailTest,
    };

    this.transitionTo(SCENARIO_STATES.TRIAL_COMPLETED);
    this.postTrialTimerMs = 0;

    if (typeof fetch !== 'undefined') {
      this.persistResult(this.finalTrialResult);
    }

    if (this.onTrialCompleted) {
      this.onTrialCompleted(this.finalTrialResult);
    }

    // Whenever the user misses a hazard (FAILED or COLLISION), pause and show
    // the real-world warning modal with exact missed details & "Continue Test" option!
    if (!isDrivingSuccess && this.onHazardMissedWarning) {
      this.waitingForUserContinue = true;
      this.onHazardMissedWarning(this.finalTrialResult);
    } else if (shouldFailTest && !this.isTestDisqualified) {
      this.isTestDisqualified = true;
      if (this.onTestFailedDueToHazards) {
        this.onTestFailedDueToHazards({
          totalOccurrences: this.totalHazardOccurrences,
          failedOccurrences: this.failedHazardOccurrences,
          maxAcceptable: this.maxAcceptableHazards,
          history: this.occurrenceHistory,
          lastTrial: this.finalTrialResult,
          reason: `Failed ${this.failedHazardOccurrences} of ${this.totalHazardOccurrences} hazard encounters (${occurrenceRecord.scenarioName})`,
        });
      }
    }
  }

  triggerInstantFailure() {
    this.failedHazardOccurrences = Math.max(2, this.failedHazardOccurrences + 1);
    this.totalHazardOccurrences = Math.max(this.failedHazardOccurrences, this.totalHazardOccurrences + 1);
    this.hasCollided = true;
    this.outcome = 'COLLISION';
    this.drivingOutcome = 'COLLISION';
    this.failureReason = 'Manually triggered test failure.';
    this.transitionTo(SCENARIO_STATES.COLLISION);
    this.isFrozen = true;
    this.concludeTrial();
  }

  resetSession() {
    this.totalHazardOccurrences = 0;
    this.failedHazardOccurrences = 0;
    this.occurrenceHistory = [];
    this.isTestDisqualified = false;
    this.setScenario(0);
  }

  async persistResult(result) {
    try {
      await fetch('http://localhost:8000/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result),
      });
    } catch (e) {
      console.warn('[ScenarioEngine] Could not persist to backend:', e);
    }
  }

  getState() {
    const avgDecel = this.decelSampleCount > 0 ? this.decelSampleSum / this.decelSampleCount : 0;
    return {
      candidateId: this.candidateId,
      activeScenario: this.activeScenario,
      scenarioIndex: this.scenarioIndex,
      totalScenarios: this.scenarios.length,
      state: this.state,
      isRunning: this.isRunning,
      clockMs: Math.round(this.clockMs),
      isAlertActive: this.isAlertActive,
      isFrozen: this.isFrozen,
      currentHazardBox: this.currentHazardBox,
      firstFixationLatencyMs: this.firstFixationLatencyMs,
      isLatencyPass: this.isLatencyPass,
      secondaryDwellMs: Math.round(this.secondaryDwellMs),
      isDwellPass: this.isDwellPass,
      isGazeInside: this.isGazeCurrentlyInside,
      attentionOutcome: this.attentionOutcome,
      drivingOutcome: this.drivingOutcome,
      reactionInput: this.reactionInput,
      reactionTimeMs: this.reactionTimeMs,
      initialSpeedKmh: Math.round(this.initialSpeedMs * 3.6 * 10) / 10,
      speedAfterBrakingKmh: Math.round(this.speedAfterBrakingMs * 3.6 * 10) / 10,
      measuredDecelMs2: Math.round(Math.max(avgDecel, this.maxDecelMs2) * 100) / 100,
      minGapM: Number.isFinite(this.minLongitudinalGapM) ? Math.round(this.minLongitudinalGapM * 100) / 100 : null,
      minLateralClearanceM: Number.isFinite(this.minLateralClearanceM) ? Math.round(this.minLateralClearanceM * 100) / 100 : null,
      lateralDisplacementM: Math.round(this.maxLateralDisplacementM * 100) / 100,
      stoppingDistanceM: Math.round(this.stoppingDistanceM * 100) / 100,
      collided: this.hasCollided,
      failureReason: this.failureReason,
      invalidActionAttempted: this.invalidActionAttempted,
      ignoredPreHeldInput: this.ignoredPreHeldInput,
      outcome: this.outcome,
      finalTrialResult: this.finalTrialResult,
      totalHazardOccurrences: this.totalHazardOccurrences,
      failedHazardOccurrences: this.failedHazardOccurrences,
      maxAcceptableHazards: this.maxAcceptableHazards,
      isTestDisqualified: this.isTestDisqualified,
      occurrenceHistory: this.occurrenceHistory,
      waitingForUserContinue: this.waitingForUserContinue,
      eyesOpenAvg: this.eyesOpenSamples > 0 ? Math.round((this.eyesOpenSum / this.eyesOpenSamples) * 10) / 10 : null,
    };
  }
}

export const scenarioEngine = new ScenarioEngine();
