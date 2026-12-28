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
};

// Predictable timed checkpoints per clip so even quieter stretches test license decision-making
export const CLIP_CHECKPOINTS = {
  bengaluru: [
    { timeSec: 8, type: 'SIGN_ZONE', label: 'Dense Indian Traffic / Speed Zone' },
    { timeSec: 22, type: 'PEDESTRIAN', label: 'Pedestrian / Mixed Crossing Ahead' },
  ],
  mumbai: [
    { timeSec: 6, type: 'PEDESTRIAN', label: 'Busy Urban Crossing / Pedestrians' },
    { timeSec: 18, type: 'TWO_WHEELER', label: 'Mixed Two-Wheeler & Auto Lane' },
  ],
  city_bridge: [
    { timeSec: 7, type: 'TRAFFIC_LIGHT', label: 'Junction / Signal Approach' },
    { timeSec: 18, type: 'VEHICLE', label: 'Bridge Merge / Lead Vehicle' },
  ],
  highway: [
    { timeSec: 10, type: 'VEHICLE', label: 'Lead Vehicle Following Buffer' },
    { timeSec: 26, type: 'SIGN_ZONE', label: 'Curve Speed Caution' },
  ],
  city: [
    { timeSec: 8, type: 'VEHICLE', label: 'Lane Merge Hazard' },
  ],
  expressway: [
    { timeSec: 9, type: 'SIGN_ZONE', label: 'Curved Expressway · Slow Down' },
  ],
  white_lane: [
    { timeSec: 7, type: 'VEHICLE', label: 'Preceding Vehicle Gap Check' },
  ],
  shaded_road: [
    { timeSec: 8, type: 'SIGN_ZONE', label: 'Low-Contrast Shaded Curve' },
  ],
  mountain_pass: [
    { timeSec: 9, type: 'SIGN_ZONE', label: 'Blind Curve & Steep Gradient' },
  ],
};

const REACTION_WINDOW_MS = 3800;
const AUTO_DETECT_COOLDOWN_MS = 10000;

let isTestEnabled = true;
let activeChallenge = null; // { type, label, startTime, durationMs, source }
let lastChallengeEndTime = 0;
let triggeredTimedKeys = new Set();
let activeClipId = 'bengaluru';
let quizHistory = []; // { label, type, reactedInTime, reactionMs, quizCorrect, timestamp }
let activeQuizItem = null;
let lastOutcome = null; // { reactedInTime, reactionMs, label, type }

let onPauseVideo = null;
let onResumeVideo = null;
let onScoreEvent = null;

export function initVideoTestEngine(callbacks = {}) {
  onPauseVideo = callbacks.onPauseVideo || null;
  onResumeVideo = callbacks.onResumeVideo || null;
  onScoreEvent = callbacks.onScoreEvent || null;
  bindQuizEvents();
}

export function setTestClip(clipId) {
  activeClipId = clipId || 'custom';
  activeChallenge = null;
  triggeredTimedKeys.clear();
  lastChallengeEndTime = performance.now() - 4000;
  hideReactionBanner();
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

  // 2. Check live COCO-SSD detections for close real hazards (works on ANY Indian or uploaded video!)
  if (detections && detections.length > 0) {
    const closest = detections[0];
    if (closest.name === 'PERSON' && closest.distanceM <= 32) {
      triggerChallenge('PEDESTRIAN', `Pedestrian Detected (${closest.distanceM}m) — Stop Now`, 'AI');
      return;
    }
    if (closest.name === 'STOP SIGN' && closest.distanceM <= 40) {
      triggerChallenge('STOP_SIGN', `STOP Sign Ahead (${closest.distanceM}m) — Halt Behind Line`, 'AI');
      return;
    }
    if (closest.name === 'TRAFFIC LIGHT' && closest.distanceM <= 42) {
      triggerChallenge('TRAFFIC_LIGHT', `Traffic Signal Ahead (${closest.distanceM}m) — Prepare to Stop`, 'AI');
      return;
    }
    if ((closest.name === 'BICYCLE' || closest.name === 'MOTORCYCLE') && closest.distanceM <= 26) {
      triggerChallenge('TWO_WHEELER', `Two-Wheeler Close Ahead (${closest.distanceM}m) — Slow/Stop`, 'AI');
      return;
    }
  }

  // 3. Check predictable timed checkpoints for built-in clips
  const list = CLIP_CHECKPOINTS[activeClipId];
  if (list) {
    for (const cp of list) {
      const key = `${activeClipId}_${cp.timeSec}`;
      if (!triggeredTimedKeys.has(key) && Math.abs(videoTimeSec - cp.timeSec) < 0.6) {
        triggeredTimedKeys.add(key);
        triggerChallenge(cp.type, `${cp.label} — Press [Space] or [S] to Stop`, 'CHECKPOINT');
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
  };

  // Pause the real dashcam video immediately & redirect to reasoning quiz
  if (onPauseVideo) onPauseVideo();
  openContextualQuiz(lastOutcome);
}

function openContextualQuiz(outcome) {
  const bank = CONTEXTUAL_QUIZ_BANK[outcome.type] || CONTEXTUAL_QUIZ_BANK.VEHICLE;
  const q = bank[Math.floor(Math.random() * bank.length)];
  activeQuizItem = { ...q, answered: false, outcome };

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

  if (badge) {
    badge.className = `rq-verdict-badge ${outcome.reactedInTime ? 'pass' : 'fail'}`;
    badge.textContent = outcome.reactedInTime
      ? `Stopped in ${outcome.reactionMs} ms`
      : 'Missed Stop — Hazard Passed';
  }
  if (sub) sub.textContent = `${outcome.label} · Reasoning Check`;
  if (title) title.textContent = q.title;
  if (qText) qText.textContent = q.question;
  if (citation) citation.textContent = q.citation;
  if (expBox) expBox.style.display = 'none';
  if (expText) expText.textContent = q.explanation;
  if (contBtn) contBtn.disabled = true;

  if (optsEl) {
    optsEl.innerHTML = q.options.map((opt, idx) => `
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

  const isCorrect = selectedIdx === activeQuizItem.correctIdx;
  const optsEl = document.getElementById('rq-options-list');
  if (optsEl) {
    optsEl.querySelectorAll('.rq-option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === activeQuizItem.correctIdx) btn.classList.add('correct');
      else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    });
  }

  const expBox = document.getElementById('rq-explanation-box');
  if (expBox) expBox.style.display = 'block';

  const contBtn = document.getElementById('btn-rq-continue');
  if (contBtn) contBtn.disabled = false;

  quizHistory.push({
    label: activeQuizItem.outcome.label,
    type: activeQuizItem.outcome.type,
    reactedInTime: activeQuizItem.outcome.reactedInTime,
    reactionMs: activeQuizItem.outcome.reactionMs,
    quizCorrect: isCorrect,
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
  if (onResumeVideo) onResumeVideo();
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
