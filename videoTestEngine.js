// GazeDrive Driving License Reaction Test & Contextual "Why?" Quiz Engine
// Turns real pre-recorded Indian & urban dashcam videos into an official
// hazard-perception license exam (similar to UK DVSA / Parivahan RTO tests).
//
// Flow:
//   1. Plays real road video (Bengaluru, Mumbai, City Bridge, Highways, or user-uploaded Indian clip).
//   2. Detects real crossings/pedestrians/signs via COCO-SSD (or timed route checkpoints).
//   3. Opens a crisp reaction window: "PEDESTRIAN / SIGN AHEAD — Press [SPACE] or [S] to Stop".
//   4. Evaluates candidate reaction (STOPPED in time vs MISSED).
//   5. Pauses the video and redirects to a targeted "WHY did you take that action?" quiz
//      with IRC:67 / Motor Vehicles Act 2019 citations, then resumes cleanly on Continue!

import { esp32Haptics } from './esp32Haptics.js';

export const CONTEXTUAL_QUIZ_BANK = {
  PEDESTRIAN: [
    {
      title: 'Pedestrian / Zebra Crossing Priority',
      citation: 'MVA 2019 · IRC:67 Rule 11',
      question: 'Why must you brake and come to a complete stop when a pedestrian is near or crossing the road?',
      options: [
        'Pedestrians have legal right-of-way at crossings and sudden lateral movement leaves minimal stopping margin',
        'Honking loudly gives cars priority so pedestrians must run across',
        'Only heavy vehicles like buses are required to yield to pedestrians',
        'Stopping is optional if you are driving under 50 km/h',
      ],
      correctIdx: 0,
      explanation: 'At pedestrian crossings and busy Indian urban streets, pedestrians hold absolute right-of-way. Braking early prevents fatal collisions and requires a quick left-right curb scan before moving again.',
    },
    {
      title: 'Post-Stop Verification Scan',
      citation: 'Defensive Driving Standard · IRC:67',
      question: 'After stopping for a crossing pedestrian, what must you check before accelerating again?',
      options: [
        'Accelerate immediately as soon as the pedestrian touches the curb',
        'Check both sides of the crosswalk, rearview mirror, and blind spots for secondary pedestrians or two-wheelers',
        'Only look straight ahead at the bumper in front of you',
        'Flash headlights and pass closely behind the pedestrian',
      ],
      correctIdx: 1,
      explanation: 'Secondary pedestrians, children, or scooters often follow from behind parked vehicles or enter blind spots. Always verify both sides and mirrors before releasing the brake.',
    },
  ],
  STOP_SIGN: [
    {
      title: 'Mandatory STOP Sign Compliance',
      citation: 'Section 119 · MVA 2019 / IRC:67',
      question: 'What is the legally required reason for coming to a full halt at an octagonal STOP sign?',
      options: [
        'Slowing to 20 km/h is sufficient if the road looks empty',
        'A full standstill behind the stop line ensures clear sightlines and safe gap evaluation of cross traffic',
        'STOP signs apply only at night when traffic lights blink',
        'Only learners must stop; licensed drivers may roll through',
      ],
      correctIdx: 1,
      explanation: 'An octagonal red STOP sign mandates a complete standstill behind the stop line before proceeding only when cross traffic and pedestrians are completely clear.',
    },
  ],
  TRAFFIC_LIGHT: [
    {
      title: 'Traffic Signal & Stop Line Discipline',
      citation: 'Section 119 / 177 · MVA 2019',
      question: 'Why did you need to stop behind the solid white stop line on an approaching red or amber signal?',
      options: [
        'To keep the pedestrian crosswalk clear and prevent blocking perpendicular cross traffic',
        'To save fuel while waiting in neutral',
        'Because stopping inside the crosswalk is permitted during peak hours',
        'Red signals apply only when traffic police are present',
      ],
      correctIdx: 0,
      explanation: 'Overrunning the stop line endangers pedestrians using the zebra crossing and risks T-bone collisions with cross traffic. On amber, stop safely if distance allows.',
    },
  ],
  TWO_WHEELER: [
    {
      title: 'Cyclist & Two-Wheeler Safety Margin',
      citation: 'IRC:67 · Mixed Indian Traffic Rules',
      question: 'Why should you slow down or pause when a cyclist or motorcycle merges close ahead?',
      options: [
        'Two-wheelers can dodge potholes or swerve suddenly without turn indicators and lack protective crumple zones',
        'Cars are wider so two-wheelers must always yield onto the sidewalk',
        'Accelerating quickly forces cyclists out of your lane safely',
        'No lateral clearance is required on urban streets',
      ],
      correctIdx: 0,
      explanation: 'On mixed Indian roads, two-wheelers and cyclists frequently adjust for surface hazards and have high injury vulnerability. Maintain a generous stopping gap and ≥ 1.5 m clearance.',
    },
  ],
  VEHICLE: [
    {
      title: 'Safe Following Distance & Lead Braking',
      citation: '3-Second Rule · Defensive Driving',
      question: 'Why is early braking essential when a vehicle ahead slows down, stops, or merges in your lane?',
      options: [
        'To maintain the 3-second stopping buffer and prevent rear-end collisions during sudden stops',
        'To tailgate closely so other cars cannot merge into your lane',
        'Hard braking at the last meter is better than progressive braking',
        'ABS eliminates stopping distance completely',
      ],
      correctIdx: 0,
      explanation: 'Maintaining a 3-second gap absorbs perception-reaction time (~1.2 s) plus braking distance. Progressive early braking also alerts following vehicles via your brake lights.',
    },
  ],
  SIGN_ZONE: [
    {
      title: 'Cautionary Zone & Speed Reduction',
      citation: 'IRC:67 Cautionary Signs · School / Junction Zone',
      question: 'Why must you reduce speed and be prepared to brake when entering a busy urban zone or curve?',
      options: [
        'Lower speed drastically cuts stopping distance and improves reaction time for unseen pedestrians or turning traffic',
        'Speed limits are advisory suggestions for highways only',
        'Maintaining constant high speed keeps traffic moving faster',
        'Horn usage replaces the need to reduce speed',
      ],
      correctIdx: 0,
      explanation: 'At 30 km/h stopping distance is roughly half of 50 km/h (~13 m vs ~27 m), dramatically increasing survival chances if a pedestrian steps onto the road unexpectedly.',
    },
  ],
  POTHOLE: [
    {
      title: 'Pothole & Road Surface Hazard',
      citation: 'Defensive Driving · IRC Road Safety Guidelines',
      question: 'Why should you slow down smoothly before hitting a pothole instead of swerving suddenly?',
      options: [
        'Swerving abruptly risks hitting adjacent vehicles or two-wheelers; slowing early maintains steering control and protects suspension',
        'Accelerating quickly jumps cleanly over deep potholes',
        'Slamming the brake while inside the pothole locks the wheels safely',
        'Potholes only affect heavy trucks and buses',
      ],
      correctIdx: 0,
      explanation: 'Slow down before reaching the pothole and release hard braking right before impact so the suspension can absorb the shock safely without losing control or swerving into traffic.',
    },
  ],
};

// Pure observation-only checkpoints (NEVER tell the driver the action/answer!)
export const CLIP_CHECKPOINTS = {
  city_dashcam_long: [
    { timeSec: 10, type: 'TRAFFIC_LIGHT', label: 'Traffic signal ahead' },
    { timeSec: 26, type: 'PEDESTRIAN', label: 'Pedestrian crossing ahead' },
    { timeSec: 44, type: 'SIGN_ZONE', label: 'Caution zone ahead' },
  ],
  highway: [
    { timeSec: 10, type: 'VEHICLE', label: 'Vehicle close ahead' },
    { timeSec: 25, type: 'SIGN_ZONE', label: 'Sharp turn ahead' },
    { timeSec: 40, type: 'VEHICLE', label: 'Merging traffic ahead' },
  ],
  mountain_pass: [
    { timeSec: 10, type: 'SIGN_ZONE', label: 'Blind sharp turn ahead' },
    { timeSec: 26, type: 'VEHICLE', label: 'Oncoming curve traffic ahead' },
    { timeSec: 39, type: 'SIGN_ZONE', label: 'Steep bend ahead' },
  ],
  city: [
    { timeSec: 9, type: 'VEHICLE', label: 'Lane merge ahead' },
    { timeSec: 20, type: 'SIGN_ZONE', label: 'Sharp curve ahead' },
  ],
  city_bridge: [
    { timeSec: 6, type: 'TRAFFIC_LIGHT', label: 'Junction signal ahead' },
    { timeSec: 13, type: 'VEHICLE', label: 'Bridge merge ahead' },
  ],
  shaded_road: [
    { timeSec: 7, type: 'SIGN_ZONE', label: 'Shaded curve ahead' },
  ],
  pothole_road: [
    { timeSec: 5, type: 'POTHOLE', label: 'Potholes ahead' },
    { timeSec: 11, type: 'POTHOLE', label: 'Damaged road surface ahead' },
  ],
  traffic_lights: [
    { timeSec: 4, type: 'TRAFFIC_LIGHT', label: 'Traffic signal ahead' },
  ],
};

const MISSED_HAZARD_REASONS = [
  'I was distracted or not scanning far enough ahead on the road',
  'I did not recognize the road sign, signal, or hazard in time',
  'My speed was too high to react and brake comfortably',
  'I assumed it was safe to keep moving without braking',
];

const REACTION_WINDOW_MS = 3800;
const AUTO_DETECT_COOLDOWN_MS = 10000;

let isTestEnabled = true;
let activeChallenge = null; // { type, label, startTime, durationMs, source }
let lastChallengeEndTime = 0;
let triggeredTimedKeys = new Set();
let activeClipId = 'city_dashcam_long';
let activeClipLabel = 'City Long';
let quizHistory = []; // { label, clipLabel, type, reactedInTime, reactionMs, quizCorrect, explanation, timestamp }
let activeQuizItem = null;
let lastOutcome = null; // { reactedInTime, reactionMs, label, type, clipLabel }

let onPauseVideo = null;
let onResumeVideo = null;
let onScoreEvent = null;
let onHazardMissedPenalty = null;
let onAdvanceScenario = null;

export function initVideoTestEngine(callbacks = {}) {
  onPauseVideo = callbacks.onPauseVideo || null;
  onResumeVideo = callbacks.onResumeVideo || null;
  onScoreEvent = callbacks.onScoreEvent || null;
  onHazardMissedPenalty = callbacks.onHazardMissedPenalty || null;
  onAdvanceScenario = callbacks.onAdvanceScenario || null;
  bindQuizEvents();
}

export function setTestClip(clipId, clipLabel = '') {
  activeClipId = clipId || 'custom';
  activeClipLabel = clipLabel || activeClipId.replace(/_/g, ' ');
  activeChallenge = null;
  triggeredTimedKeys.clear();
  lastChallengeEndTime = performance.now() - 4000;
  hideReactionBanner();
}

export function resetVideoTestHistory() {
  quizHistory = [];
  triggeredTimedKeys.clear();
  activeChallenge = null;
  updateLicenseStatsBadge();
}

export function setLicenseTestEnabled(enabled) {
  isTestEnabled = Boolean(enabled);
  if (!isTestEnabled) {
    activeChallenge = null;
    hideReactionBanner();
  }
}

export function isLicenseTestEnabled() {
  return isTestEnabled;
}

export function isQuizModalOpen() {
  const modal = document.getElementById('reaction-quiz-modal');
  return Boolean(modal && modal.classList.contains('active'));
}

export function getVideoTestSummary() {
  const total = quizHistory.length;
  const stopsOk = quizHistory.filter((q) => q.reactedInTime).length;
  const quizOk = quizHistory.filter((q) => q.quizCorrect).length;
  return { total, stopsOk, quizOk, history: [...quizHistory] };
}

export function triggerAutoAdvanceTest() {
  if (onAdvanceScenario) onAdvanceScenario();
}

/**
 * Triggered manually by user ("Stop & Quiz") OR automatically by live COCO-SSD detections / route checkpoints.
 */
export function triggerChallenge(type, label, source = 'AUTO') {
  if (activeChallenge || isQuizModalOpen()) return;
  activeChallenge = {
    type: CONTEXTUAL_QUIZ_BANK[type] ? type : 'VEHICLE',
    label: label || 'Road Hazard Ahead',
    startTime: performance.now(),
    durationMs: REACTION_WINDOW_MS,
    source,
  };
  showReactionBanner(activeChallenge.label, 100);
  esp32Haptics.triggerHaptic('WARNING', 220, 60);
}

/**
 * Called from dashcamVideo.js loop to check timed checkpoints, live detections, and countdown.
 */
export function tickVideoTest({ videoTimeSec, detections, brakePressed, isVideoPaused }) {
  if (!isTestEnabled || isQuizModalOpen()) return;
  const now = performance.now();

  // 1. If a challenge is active, evaluate candidate braking reaction & countdown
  if (activeChallenge) {
    const elapsed = now - activeChallenge.startTime;
    const pctLeft = Math.max(0, 100 - (elapsed / activeChallenge.durationMs) * 100);
    showReactionBanner(activeChallenge.label, pctLeft);

    if (brakePressed) {
      finishChallenge(true, Math.round(elapsed));
      return;
    }

    if (elapsed >= activeChallenge.durationMs) {
      finishChallenge(false, null);
      return;
    }
    return;
  }

  // Respect cooldown between scenarios so playback feels natural
  if (isVideoPaused || now - lastChallengeEndTime < AUTO_DETECT_COOLDOWN_MS) return;

  // 2. Check live COCO-SSD detections (observation ONLY — never tell the driver what key to press!)
  if (detections && detections.length > 0) {
    const closest = detections[0];
    if (closest.name === 'PERSON' && closest.distanceM <= 32) {
      triggerChallenge('PEDESTRIAN', `Pedestrian ahead (${closest.distanceM}m)`, 'AI');
      return;
    }
    if (closest.name === 'STOP SIGN' && closest.distanceM <= 40) {
      triggerChallenge('STOP_SIGN', `Stop sign ahead (${closest.distanceM}m)`, 'AI');
      return;
    }
    if (closest.name === 'TRAFFIC LIGHT' && closest.distanceM <= 42) {
      triggerChallenge('TRAFFIC_LIGHT', `Traffic signal ahead (${closest.distanceM}m)`, 'AI');
      return;
    }
    if ((closest.name === 'BICYCLE' || closest.name === 'MOTORCYCLE') && closest.distanceM <= 26) {
      triggerChallenge('TWO_WHEELER', `Two-wheeler ahead (${closest.distanceM}m)`, 'AI');
      return;
    }
  }

  // 3. Check predictable timed checkpoints for built-in clips (condition only!)
  const list = CLIP_CHECKPOINTS[activeClipId];
  if (list) {
    for (const cp of list) {
      const key = `${activeClipId}_${cp.timeSec}`;
      if (!triggeredTimedKeys.has(key) && Math.abs(videoTimeSec - cp.timeSec) < 0.6) {
        triggeredTimedKeys.add(key);
        triggerChallenge(cp.type, cp.label, 'CHECKPOINT');
        return;
      }
    }
  }
}

/**
 * Allows direct user press of Space / S during an active challenge even between video ticks.
 */
export function notifyBrakeAction() {
  if (activeChallenge && !isQuizModalOpen()) {
    const elapsed = Math.round(performance.now() - activeChallenge.startTime);
    finishChallenge(true, elapsed);
  }
}

function finishChallenge(reactedInTime, reactionMs) {
  const ch = activeChallenge;
  activeChallenge = null;
  lastChallengeEndTime = performance.now();
  hideReactionBanner();

  lastOutcome = {
    reactedInTime,
    reactionMs,
    label: ch.label.replace(/ —.*$/, ''),
    type: ch.type,
    clipLabel: activeClipLabel,
  };

  // Pause the real dashcam video immediately & redirect to reasoning quiz
  if (onPauseVideo) onPauseVideo();

  // Deduct marks IMMEDIATELY when a hazard is missed (don't wait for quiz click!)
  if (!reactedInTime && onHazardMissedPenalty) {
    esp32Haptics.triggerHaptic('ALERT', 380, 85);
    onHazardMissedPenalty(lastOutcome);
  }

  openContextualQuiz(lastOutcome);
}

function openContextualQuiz(outcome) {
  const bank = CONTEXTUAL_QUIZ_BANK[outcome.type] || CONTEXTUAL_QUIZ_BANK.VEHICLE;
  const q = bank[Math.floor(Math.random() * bank.length)];
  const isBraked = Boolean(outcome.reactedInTime);

  const modal = document.getElementById('reaction-quiz-modal');
  if (!modal) return;

  const badge = document.getElementById('rq-verdict-badge');
  const sub = document.getElementById('rq-context-label');
  const title = document.getElementById('rq-question-title');
  const qText = document.getElementById('rq-question-text');
  const citation = document.getElementById('rq-citation');
  const optsEl = document.getElementById('rq-options-list');
  const expBox = document.getElementById('rq-explanation-box');
  const expText = document.getElementById('rq-explanation-text');
  const contBtn = document.getElementById('btn-rq-continue');

  // Fisher-Yates shuffle options so the correct answer is NEVER stuck at Option A!
  const rawOpts = isBraked ? q.options : MISSED_HAZARD_REASONS;
  const taggedOpts = rawOpts.map((text, idx) => ({ text, isRight: isBraked && idx === q.correctIdx }));
  for (let i = taggedOpts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [taggedOpts[i], taggedOpts[j]] = [taggedOpts[j], taggedOpts[i]];
  }
  const displayOptions = taggedOpts.map((t) => t.text);
  const shuffledCorrectIdx = isBraked ? taggedOpts.findIndex((t) => t.isRight) : -1;

  const displayQuestion = isBraked
    ? q.question
    : `There was a hazard here (${outcome.label}) and you did NOT brake. Why did you not notice this?`;

  activeQuizItem = {
    ...q,
    isBraked,
    options: displayOptions,
    correctIdx: shuffledCorrectIdx,
    answered: false,
    outcome,
  };

  if (badge) {
    badge.className = `rq-verdict-badge ${isBraked ? 'pass' : 'fail'}`;
    badge.textContent = isBraked
      ? `Braked in ${outcome.reactionMs} ms`
      : 'Hazard Missed · -15 marks deducted';
  }
  if (sub) {
    sub.textContent = isBraked
      ? `${outcome.label} · Driver Justification`
      : `${outcome.label} · Missed Hazard Review`;
  }
  if (title) {
    title.textContent = isBraked
      ? 'Why did you brake here?'
      : 'There was a hazard here — why did you not notice this?';
  }
  if (qText) qText.textContent = displayQuestion;
  if (citation) citation.textContent = q.citation;
  if (expBox) expBox.style.display = 'none';
  if (expText) {
    expText.textContent = isBraked
      ? q.explanation
      : `Required action: Brake immediately for "${outcome.label}". ${q.explanation}`;
  }
  if (contBtn) contBtn.disabled = true;

  if (optsEl) {
    optsEl.innerHTML = displayOptions.map((opt, idx) => `
      <button class="rq-option-btn" data-opt-idx="${idx}">
        <span class="rq-opt-key">${String.fromCharCode(65 + idx)}</span>
        <span>${opt}</span>
      </button>
    `).join('');

    optsEl.querySelectorAll('.rq-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleQuizAnswer(Number(btn.getAttribute('data-opt-idx'))));
    });
  }

  modal.classList.add('active');
}

function handleQuizAnswer(selectedIdx) {
  if (!activeQuizItem || activeQuizItem.answered) return;
  activeQuizItem.answered = true;

  const isBraked = activeQuizItem.isBraked;
  const isCorrect = isBraked && selectedIdx === activeQuizItem.correctIdx;
  const optsEl = document.getElementById('rq-options-list');
  if (optsEl) {
    optsEl.querySelectorAll('.rq-option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (isBraked) {
        if (idx === activeQuizItem.correctIdx) btn.classList.add('correct');
        else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
      } else if (idx === selectedIdx) {
        btn.classList.add('wrong');
      }
    });
  }

  const expBox = document.getElementById('rq-explanation-box');
  if (expBox) expBox.style.display = 'block';

  const contBtn = document.getElementById('btn-rq-continue');
  if (contBtn) contBtn.disabled = false;

  quizHistory.push({
    label: activeQuizItem.outcome.label,
    clipLabel: activeQuizItem.outcome.clipLabel || activeClipLabel,
    type: activeQuizItem.outcome.type,
    reactedInTime: activeQuizItem.outcome.reactedInTime,
    reactionMs: activeQuizItem.outcome.reactionMs,
    quizCorrect: isCorrect,
    explanation: activeQuizItem.explanation || '',
    timestamp: Date.now(),
  });

  updateLicenseStatsBadge();

  if (onScoreEvent) {
    onScoreEvent({
      title: activeQuizItem.outcome.label,
      reactedInTime: activeQuizItem.outcome.reactedInTime,
      reactionMs: activeQuizItem.outcome.reactionMs,
      quizCorrect: isCorrect,
    });
  }
}

function closeQuizAndResume() {
  const modal = document.getElementById('reaction-quiz-modal');
  if (modal) modal.classList.remove('active');
  activeQuizItem = null;
  lastChallengeEndTime = performance.now();
  // Automatically advance to the next scenario (Scenario 1 -> Scenario 2 -> ... -> Scorecard!)
  if (onAdvanceScenario) {
    onAdvanceScenario();
  } else if (onResumeVideo) {
    onResumeVideo();
  }
}

function bindQuizEvents() {
  const contBtn = document.getElementById('btn-rq-continue');
  const closeBtn = document.getElementById('btn-rq-skip');
  if (contBtn) contBtn.addEventListener('click', closeQuizAndResume);
  if (closeBtn) closeBtn.addEventListener('click', closeQuizAndResume);
}

function showReactionBanner(text, pctLeft) {
  const banner = document.getElementById('video-reaction-banner');
  const lbl = document.getElementById('vr-banner-text');
  const bar = document.getElementById('vr-banner-bar');
  if (!banner) return;
  banner.style.display = 'flex';
  if (lbl) lbl.textContent = text;
  if (bar) bar.style.width = `${Math.max(0, Math.min(100, pctLeft))}%`;
}

function hideReactionBanner() {
  const banner = document.getElementById('video-reaction-banner');
  if (banner) banner.style.display = 'none';
}

function updateLicenseStatsBadge() {
  const el = document.getElementById('dc-test-stats');
  if (!el) return;
  const s = getVideoTestSummary();
  el.textContent = `Test ${s.quizOk}/${s.total}`;
}
