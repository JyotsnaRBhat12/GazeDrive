// GazeDrive Hazards Module (Multi-Class Road Hazards: Vehicles, Pedestrians, Cones, Construction Barriers, & 3D Scenario Hazards)

import * as THREE from 'three';
import { CONFIG } from './config.js';
import { logEvent } from './telemetry.js';
import { applyCollisionImpact, getSpeedKmh } from './car.js';
import { recordViolation } from './ruleEngine.js';
import { scenarioEngine } from './scenarioEngine.js';
import { loadRealCarModel } from './assetLoader.js';

let glbSpawnCounter = 0;

const registeredHazards = [];
let sceneRef = null;

let collisionsCount = 0;
let hazardsAvoidedCount = 0;
let lastCollisionTime = 0;
const COLLISION_COOLDOWN_MS = 1800;

// Sequential 5-Scenario 3D Driving Course (Indian LHT: player lane = +2.2, oncoming = -2.2)
const SIM_SCENARIO_SEQUENCE = [
  {
    id: 'pedestrian_crossing_1',
    name: 'Crossing Pedestrian',
    hazardType: 'PEDESTRIAN',
    requiredAction: 'BRAKE',
    spawnDist: 44,
    triggerDist: 38,
    voiceCue: 'Pedestrian crossing ahead. Slow down and yield.',
  },
  {
    id: 'traffic_lead_sedan',
    name: 'Emergency Braking Car',
    hazardType: 'VEHICLE_AHEAD',
    requiredAction: 'BRAKE_OR_STEER',
    spawnDist: 46,
    triggerDist: 38,
    voiceCue: 'Vehicle braking abruptly ahead in your lane.',
  },
  {
    id: 'construction_barrier',
    name: 'Road Construction Barrier',
    hazardType: 'BARRIER',
    requiredAction: 'BRAKE_OR_STEER',
    spawnDist: 48,
    triggerDist: 38,
    voiceCue: 'Road construction barrier blocking your lane.',
  },
  {
    id: 'scenario_cyclist',
    name: 'Blind-Corner Cyclist',
    hazardType: 'CYCLIST',
    requiredAction: 'BRAKE_OR_STEER',
    spawnDist: 46,
    triggerDist: 38,
    voiceCue: 'Cyclist entering your lane ahead.',
  },
  {
    id: 'construction_cones',
    name: 'Traffic Cones Work Zone',
    hazardType: 'CONES',
    requiredAction: 'BRAKE_OR_STEER',
    spawnDist: 46,
    triggerDist: 38,
    voiceCue: 'Traffic cones ahead in your lane.',
  },
];

let simScenarioIndex = 0;
let simScenarioCompletedCount = 0;
let simScenarioAnnouncedIdx = -1;
let simScenarioCourseDone = false;

// 3D Sim Hazard Reaction Challenge State
let activeSimChallenge = null;
let lastSimChallengeEndTime = 0;
const SIM_CHALLENGE_COOLDOWN_MS = 2200;
const SIM_REACTION_WINDOW_MS = 3400;
const warnedCooldownById = new Map();
let simCallbacks = {
  onScenarioActivated: null,
  onWarningStart: null,
  onWarningUpdate: null,
  onWarningClear: null,
  onHazardResolved: null,
  onHazardFailure: null,
  onAllScenariosDone: null,
};

export function setSimHazardCallbacks(callbacks = {}) {
  simCallbacks = {
    onScenarioActivated: callbacks.onScenarioActivated || null,
    onWarningStart: callbacks.onWarningStart || null,
    onWarningUpdate: callbacks.onWarningUpdate || null,
    onWarningClear: callbacks.onWarningClear || null,
    onHazardResolved: callbacks.onHazardResolved || null,
    onHazardFailure: callbacks.onHazardFailure || null,
    onAllScenariosDone: callbacks.onAllScenariosDone || null,
  };
}

export function getActiveSimScenarioInfo() {
  const scn = SIM_SCENARIO_SEQUENCE[simScenarioIndex] || null;
  return {
    index: simScenarioIndex + 1,
    total: SIM_SCENARIO_SEQUENCE.length,
    completed: simScenarioCompletedCount,
    done: simScenarioCourseDone,
    scenario: scn,
  };
}

function hideAllCourseHazards() {
  const courseIds = new Set(SIM_SCENARIO_SEQUENCE.map((s) => s.id));
  registeredHazards.forEach((h) => {
    if (courseIds.has(h.id) && h.mesh) {
      h.mesh.visible = false;
      h.active = false;
    }
  });
  if (scenarioCarObj) scenarioCarObj.mesh.visible = false;
  if (scenarioPedMesh) scenarioPedMesh.visible = false;
  if (scenarioCyclistMesh) scenarioCyclistMesh.visible = false;
}

function spawnActiveSimScenario(carZ = 0) {
  hideAllCourseHazards();
  if (simScenarioIndex >= SIM_SCENARIO_SEQUENCE.length) {
    simScenarioCourseDone = true;
    if (simCallbacks.onAllScenariosDone) {
      simCallbacks.onAllScenariosDone({
        completed: simScenarioCompletedCount,
        total: SIM_SCENARIO_SEQUENCE.length,
      });
    }
    return;
  }

  const scn = SIM_SCENARIO_SEQUENCE[simScenarioIndex];
  const spawnZ = carZ + scn.spawnDist;

  if (scn.id === 'scenario_cyclist') {
    if (scenarioHazardGroup) scenarioHazardGroup.visible = true;
    if (scenarioCyclistMesh) {
      scenarioCyclistMesh.visible = true;
      scenarioCyclistMesh.position.set(4.1, 0, spawnZ);
    }
    return;
  }

  const h = registeredHazards.find((item) => item.id === scn.id);
  if (!h || !h.mesh) return;

  h.mesh.visible = true;
  h.active = true;
  h.triggered = true;
  h.collided = false;
  h.passedSafely = false;
  h.spottedByDriver = false;
  h.reactionTimeMs = 0;
  h.spawnTimeMs = performance.now();

  if (scn.id === 'pedestrian_crossing_1') {
    h.mesh.position.set(4.2, 0, spawnZ);
    h.speed = -1.45; // Walks from left kerb into player's lane (+2.2)
  } else if (scn.id === 'traffic_lead_sedan') {
    h.mesh.position.set(2.2, 0, spawnZ);
    h.speed = 4.5; // Slow braking car right in player's lane!
    if (h.setBraking) h.setBraking(true);
  } else if (scn.id === 'construction_barrier') {
    h.mesh.position.set(2.2, 0, spawnZ);
    h.laneX = 2.2;
  } else if (scn.id === 'construction_cones') {
    h.mesh.position.set(2.2, 0, spawnZ);
    h.laneX = 2.2;
  }
}

function advanceToNextSimScenario(carZ = 0) {
  activeSimChallenge = null;
  lastSimChallengeEndTime = performance.now();
  simScenarioAnnouncedIdx = -1;
  simScenarioCompletedCount++;
  simScenarioIndex++;
  if (simCallbacks.onWarningClear) simCallbacks.onWarningClear();
  spawnActiveSimScenario(carZ);
}

/**
 * Clears a collided/missed hazard AND immediately advances the 3D driving course
 * to the next distinct scenario so resuming never repeats the same hazard.
 */
export function clearCollidedHazard(hazardId, carZ = 0) {
  if (!hazardId) return;

  // Ambient oncoming car hit (wrong-side driving) -> simply push it safely ahead
  if (hazardId === 'traffic_oncoming_sedan') {
    const h = registeredHazards.find((item) => item.id === 'traffic_oncoming_sedan');
    if (h && h.mesh) {
      h.collided = false;
      h.mesh.position.set(-2.2, 0, carZ + 95);
    }
    warnedCooldownById.set(hazardId, performance.now() + 5000);
    return;
  }

  const activeScn = SIM_SCENARIO_SEQUENCE[simScenarioIndex];
  if (activeScn && hazardId === activeScn.id) {
    advanceToNextSimScenario(carZ);
    return;
  }

  warnedCooldownById.set(hazardId, performance.now() + 4000);
}

// Dedicated 3D Scenario Hazard Group (synchronized with offline scenarios.json)
let scenarioHazardGroup = null;
let scenarioCarObj = null;
let scenarioPedMesh = null;
let scenarioCyclistMesh = null;

/**
 * Creates a high-fidelity, realistically proportioned 3D Traffic Sedan/SUV.
 * Features bodywork, sloped hood, glass cabin, bright headlights, glowing taillights,
 * brake lights, alloy wheels, and a dynamic setBraking(state) method.
 */
export function createTrafficCarMesh({ color = 0xdc2626, isOncoming = false, isBraking = false } = {}) {
  const carGroup = new THREE.Group();

  // Automotive Paint Material
  const paintMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.22,
    metalness: 0.65,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x111318,
    roughness: 0.85,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x09101d,
    roughness: 0.08,
    metalness: 0.92,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.9,
    roughness: 0.2,
  });

  // 1. Lower Chassis & Underbody Tub
  const underbodyGeo = new THREE.BoxGeometry(1.52, 0.22, 3.7);
  const underbody = new THREE.Mesh(underbodyGeo, darkTrimMat);
  underbody.position.y = 0.22;
  underbody.castShadow = true;
  carGroup.add(underbody);

  // 2. Main Car Body Beltline
  const bodyGeo = new THREE.BoxGeometry(1.50, 0.44, 3.5);
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat);
  bodyMesh.position.y = 0.44;
  bodyMesh.castShadow = true;
  carGroup.add(bodyMesh);

  // 3. Aerodynamic Sloped Hood
  const hoodGeo = new THREE.BoxGeometry(1.42, 0.08, 1.15);
  const hoodMesh = new THREE.Mesh(hoodGeo, paintMat);
  hoodMesh.position.set(0, 0.52, 1.05);
  hoodMesh.rotation.x = 0.125;
  hoodMesh.castShadow = true;
  carGroup.add(hoodMesh);

  // Front Radiator Grille
  const grilleGeo = new THREE.BoxGeometry(0.85, 0.14, 0.04);
  const grille = new THREE.Mesh(grilleGeo, darkTrimMat);
  grille.position.set(0, 0.38, 1.76);
  carGroup.add(grille);

  // 4. Modern Headlights (Xenon White / Light Cyan)
  const hlMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xa5f3fc,
    emissiveIntensity: isOncoming ? 2.8 : 1.2,
    roughness: 0.1,
  });
  const hlGeo = new THREE.BoxGeometry(0.28, 0.09, 0.1);
  const hlL = new THREE.Mesh(hlGeo, hlMat);
  hlL.position.set(-0.52, 0.44, 1.74);
  const hlR = new THREE.Mesh(hlGeo, hlMat);
  hlR.position.set(0.52, 0.44, 1.74);
  carGroup.add(hlL, hlR);

  // 5. Cabin & Glass Greenhouse
  const cabinGeo = new THREE.BoxGeometry(1.24, 0.48, 1.95);
  const cabinMesh = new THREE.Mesh(cabinGeo, glassMat);
  cabinMesh.position.set(0, 0.88, -0.15);
  cabinMesh.castShadow = true;
  carGroup.add(cabinMesh);

  // Roof
  const roofGeo = new THREE.BoxGeometry(1.12, 0.035, 1.25);
  const roofMesh = new THREE.Mesh(roofGeo, paintMat);
  roofMesh.position.set(0, 1.13, -0.32);
  roofMesh.castShadow = true;
  carGroup.add(roofMesh);

  // 6. Taillights & Brake Lights
  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xff0000,
    emissive: 0xff0000,
    emissiveIntensity: isBraking ? 2.8 : 0.45,
    roughness: 0.2,
  });
  const tlGeo = new THREE.BoxGeometry(0.36, 0.08, 0.06);
  const tlL = new THREE.Mesh(tlGeo, taillightMat);
  tlL.position.set(-0.52, 0.50, -1.74);
  const tlR = new THREE.Mesh(tlGeo, taillightMat);
  tlR.position.set(0.52, 0.50, -1.74);

  // Center High-Mounted Brake Light (CHMSL)
  const chmslGeo = new THREE.BoxGeometry(0.38, 0.03, 0.04);
  const chmsl = new THREE.Mesh(chmslGeo, taillightMat);
  chmsl.position.set(0, 1.12, -0.96);
  carGroup.add(tlL, tlR, chmsl);

  // Rear Lip Spoiler
  const spoilerGeo = new THREE.BoxGeometry(1.36, 0.035, 0.12);
  const spoiler = new THREE.Mesh(spoilerGeo, darkTrimMat);
  spoiler.position.set(0, 0.65, -1.72);
  carGroup.add(spoiler);

  // Dual Exhaust Tips
  const exGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12);
  exGeo.rotateX(Math.PI / 2);
  const exL = new THREE.Mesh(exGeo, chromeMat);
  exL.position.set(-0.38, 0.22, -1.78);
  const exR = new THREE.Mesh(exGeo, chromeMat);
  exR.position.set(0.38, 0.22, -1.78);
  carGroup.add(exL, exR);

  // 7. Wheels & Tires
  const wheelRadius = 0.30;
  const wheelWidth = 0.20;
  const tireGeo = new THREE.CylinderGeometry(wheelRadius, wheelRadius, wheelWidth, 16);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.9 });
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, wheelWidth + 0.01, 12);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xa1a1aa, metalness: 0.8, roughness: 0.2 });

  const createWheel = (x, z) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, tireMat);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    tire.castShadow = true;
    wg.add(tire, rim);
    wg.position.set(x, wheelRadius, z);
    return wg;
  };

  const wFL = createWheel(-0.76, 1.1);
  const wFR = createWheel(0.76, 1.1);
  const wRL = createWheel(-0.76, -1.1);
  const wRR = createWheel(0.76, -1.1);
  carGroup.add(wFL, wFR, wRL, wRR);

  // Upgrade blocky procedural car seamlessly to a real detailed .glb vehicle model once loaded
  const variant = (glbSpawnCounter++ % 2 === 0) ? 'ferrari' : 'concept';
  const fallbackChildren = [...carGroup.children];
  loadRealCarModel(variant, color, (realCar) => {
    // Keep brake light bars visible at rear for clear braking signals
    fallbackChildren.forEach((child) => {
      if (child !== tlL && child !== tlR && child !== chmsl) {
        child.visible = false;
      }
    });
    tlL.position.set(-0.62, 0.72, -1.98);
    tlR.position.set(0.62, 0.72, -1.98);
    chmsl.position.set(0, 1.08, -1.32);
    carGroup.add(realCar);
  });

  // Oncoming vehicles face towards player (+Z)
  if (isOncoming) {
    carGroup.rotation.y = Math.PI;
  }

  // Dynamic method to toggle intense red brake lights & forward brake dip
  const setBraking = (brakingState) => {
    const active = Boolean(brakingState);
    taillightMat.emissiveIntensity = active ? 2.8 : 0.45;
    carGroup.rotation.x = active ? -0.025 : 0;
  };

  return {
    mesh: carGroup,
    setBraking,
    wheels: [wFL, wFR, wRL, wRR],
  };
}

/**
 * Creates 3D Bicycle with Rider for Cyclist Hazards (SCN_03).
 */
export function createBicycleHazardMesh() {
  const bikeGroup = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.7, roughness: 0.3 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 });
  const spokeMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.9 });

  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.05, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wFront = new THREE.Mesh(wheelGeo, tireMat);
  wFront.position.set(0, 0.32, 0.65);
  const wRear = new THREE.Mesh(wheelGeo, tireMat);
  wRear.position.set(0, 0.32, -0.65);
  bikeGroup.add(wFront, wRear);

  // Frame Tube
  const frameGeo = new THREE.BoxGeometry(0.04, 0.04, 1.25);
  const frame = new THREE.Mesh(frameGeo, frameMat);
  frame.position.set(0, 0.55, 0);
  bikeGroup.add(frame);

  // Handlebars
  const barGeo = new THREE.BoxGeometry(0.55, 0.04, 0.04);
  const bar = new THREE.Mesh(barGeo, spokeMat);
  bar.position.set(0, 0.88, 0.55);
  bikeGroup.add(bar);

  // Rider Figure
  const riderTorso = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.48, 0.22),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })
  );
  riderTorso.position.set(0, 0.95, -0.05);
  riderTorso.rotation.x = 0.25;

  const riderHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 }) // Helmet
  );
  riderHead.position.set(0, 1.32, 0.05);
  bikeGroup.add(riderTorso, riderHead);

  return bikeGroup;
}

/**
 * Creates low-poly Pedestrian Mesh with distinct shirt colors.
 */
function createPedestrianMesh(shirtColor = 0xffcc00) {
  const pedGroup = new THREE.Group();

  // Torso / Shirt
  const bodyGeo = new THREE.BoxGeometry(0.5, 0.7, 0.35);
  const bodyMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.4 });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.y = 0.9;
  bodyMesh.castShadow = true;
  pedGroup.add(bodyMesh);

  // Pants
  const pantsGeo = new THREE.BoxGeometry(0.48, 0.55, 0.32);
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1f2633, roughness: 0.8 });
  const pantsMesh = new THREE.Mesh(pantsGeo, pantsMat);
  pantsMesh.position.y = 0.35;
  pantsMesh.castShadow = true;
  pedGroup.add(pantsMesh);

  // Head & Hair
  const headGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
  const headMat = new THREE.MeshStandardMaterial({ color: 0xd89a74, roughness: 0.5 });
  const headMesh = new THREE.Mesh(headGeo, headMat);
  headMesh.position.y = 1.42;
  headMesh.castShadow = true;
  pedGroup.add(headMesh);

  return pedGroup;
}

/**
 * Creates Orange Traffic Cones Cluster.
 */
function createTrafficConeCluster() {
  const clusterGroup = new THREE.Group();
  const coneMat = new THREE.MeshStandardMaterial({ color: 0xff6600, roughness: 0.3 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });

  [-0.6, 0, 0.6].forEach((xOffset, idx) => {
    const coneGroup = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(0.45, 0.06, 0.45);
    const baseMesh = new THREE.Mesh(baseGeo, coneMat);
    baseMesh.position.y = 0.03;
    coneGroup.add(baseMesh);

    const coneGeo = new THREE.ConeGeometry(0.18, 0.65, 12);
    const coneMesh = new THREE.Mesh(coneGeo, coneMat);
    coneMesh.position.y = 0.38;
    coneMesh.castShadow = true;
    coneGroup.add(coneMesh);

    const stripeGeo = new THREE.CylinderGeometry(0.1, 0.14, 0.15, 12);
    const stripeMesh = new THREE.Mesh(stripeGeo, stripeMat);
    stripeMesh.position.y = 0.42;
    coneGroup.add(stripeMesh);

    coneGroup.position.set(xOffset, 0, (idx % 2 === 0 ? 0.3 : -0.3));
    clusterGroup.add(coneGroup);
  });

  return clusterGroup;
}

/**
 * Creates Construction Road Warning Barrier.
 */
function createConstructionBarrier() {
  const barrierGroup = new THREE.Group();
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff5500, roughness: 0.4 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x22252e, roughness: 0.8 });

  const legGeo = new THREE.BoxGeometry(0.08, 0.9, 0.6);
  const legL = new THREE.Mesh(legGeo, legMat);
  legL.position.set(-1.0, 0.45, 0);
  const legR = new THREE.Mesh(legGeo, legMat);
  legR.position.set(1.0, 0.45, 0);
  barrierGroup.add(legL, legR);

  const plankGeo = new THREE.BoxGeometry(2.1, 0.35, 0.08);
  const plankMesh = new THREE.Mesh(plankGeo, orangeMat);
  plankMesh.position.set(0, 0.65, 0);
  plankMesh.castShadow = true;
  barrierGroup.add(plankMesh);

  const stripeGeo = new THREE.BoxGeometry(0.35, 0.37, 0.09);
  [-0.6, 0, 0.6].forEach((x) => {
    const st = new THREE.Mesh(stripeGeo, whiteMat);
    st.position.set(x, 0.65, 0);
    barrierGroup.add(st);
  });

  return barrierGroup;
}

/**
 * Registers a hazard object into the scene.
 */
export function registerHazard({ id, name, type, mesh, setBraking = null, spawnDistance = 60, speed = 0, laneX = 0, updateFn = null }) {
  const hazardObj = {
    id,
    name: name || id,
    type: type || 'vehicle',
    mesh,
    setBraking,
    spawnDistance,
    speed,
    laneX,
    updateFn,
    active: true,
    triggered: false,
    spottedByDriver: false,
    collided: false,
    passedSafely: false,
    spawnTimeMs: performance.now(),
    reactionTimeMs: 0,
  };

  registeredHazards.push(hazardObj);
  if (sceneRef && mesh) {
    sceneRef.add(mesh);
  }
  return hazardObj;
}

/**
 * Initializes hazards system with realistic, visible 3D vehicles and pedestrians.
 */
export function init(scene) {
  sceneRef = scene;
  registeredHazards.length = 0;
  collisionsCount = 0;
  hazardsAvoidedCount = 0;

  // 1. SETUP DEDICATED 3D SCENARIO HAZARDS (Synchronized with scenarioEngine / scenarios.json)
  scenarioHazardGroup = new THREE.Group();

  // Scenario Lead Vehicle (Silver SUV / Sedan)
  scenarioCarObj = createTrafficCarMesh({ color: 0xd1d5db, isOncoming: false, isBraking: false });
  scenarioHazardGroup.add(scenarioCarObj.mesh);

  // Scenario Pedestrian
  scenarioPedMesh = createPedestrianMesh(0xffcc00);
  scenarioHazardGroup.add(scenarioPedMesh);

  // Scenario Cyclist
  scenarioCyclistMesh = createBicycleHazardMesh();
  scenarioHazardGroup.add(scenarioCyclistMesh);

  // Initially hide scenario hazards until an offline scenario runs
  scenarioCarObj.mesh.visible = false;
  scenarioPedMesh.visible = false;
  scenarioCyclistMesh.visible = false;
  scene.add(scenarioHazardGroup);

  // 2. SCENARIO 2: Lead Red Sports Car (Emergency Braking Vehicle in player lane x = +2.2)
  const leadCarObj = createTrafficCarMesh({ color: 0xdc2626, isOncoming: false, isBraking: true });
  leadCarObj.mesh.position.set(2.2, 0, 46);
  leadCarObj.mesh.visible = false;
  registerHazard({
    id: 'traffic_lead_sedan',
    name: 'Emergency Braking Car',
    type: 'vehicle',
    mesh: leadCarObj.mesh,
    setBraking: leadCarObj.setBraking,
    spawnDistance: 70,
    speed: 4.5,
    laneX: 2.2,
    updateFn: updateLeadVehicle,
  });

  // 3. AMBIENT TRAFFIC: Oncoming Black Executive Sedan strictly in OPPOSITE lane (x = -2.2, Indian LHT!)
  // Sweeps harmlessly past on the driver's RIGHT side unless the driver swerves onto the wrong side.
  const oncomingCarObj = createTrafficCarMesh({ color: 0x18181b, isOncoming: true, isBraking: false });
  oncomingCarObj.mesh.position.set(-2.2, 0, 88);
  registerHazard({
    id: 'traffic_oncoming_sedan',
    name: 'Oncoming Black Executive Sedan',
    type: 'vehicle',
    mesh: oncomingCarObj.mesh,
    setBraking: oncomingCarObj.setBraking,
    spawnDistance: 80,
    speed: -12.5,
    laneX: -2.2,
    updateFn: updateOncomingVehicle,
  });

  // 4. SCENARIO 1: Crossing Pedestrian (Left kerb -> across player lane)
  const ped1Mesh = createPedestrianMesh(0xffa500);
  ped1Mesh.position.set(4.2, 0, 44);
  registerHazard({
    id: 'pedestrian_crossing_1',
    name: 'Crossing Pedestrian',
    type: 'pedestrian',
    mesh: ped1Mesh,
    spawnDistance: 60,
    speed: -1.45,
    updateFn: updateCrossingPedestrian,
  });

  // 5. Ambient Right-Lane SUV (kept hidden during structured 5-scenario course to avoid visual clutter)
  const rightSuvObj = createTrafficCarMesh({ color: 0xf8fafc, isOncoming: false, isBraking: false });
  rightSuvObj.mesh.position.set(-2.2, 0, 120);
  rightSuvObj.mesh.visible = false;
  registerHazard({
    id: 'traffic_right_suv',
    name: 'White SUV',
    type: 'vehicle',
    mesh: rightSuvObj.mesh,
    setBraking: rightSuvObj.setBraking,
    spawnDistance: 70,
    speed: 10.0,
    laneX: -2.2,
    updateFn: updateRightLaneVehicle,
  });

  // 6. SCENARIO 5: Construction Cones Cluster (Player lane x = +2.2)
  const conesMesh = createTrafficConeCluster();
  conesMesh.position.set(2.2, 0, 46);
  conesMesh.visible = false;
  registerHazard({
    id: 'construction_cones',
    name: 'Traffic Cones Work Zone',
    type: 'obstacle',
    mesh: conesMesh,
    spawnDistance: 65,
    speed: 0,
    laneX: 2.2,
    updateFn: updateStaticObstacle,
  });

  // 7. SCENARIO 3: Construction Road Barrier (Player lane x = +2.2)
  const barrierMesh = createConstructionBarrier();
  barrierMesh.position.set(2.2, 0, 48);
  barrierMesh.visible = false;
  registerHazard({
    id: 'construction_barrier',
    name: 'Road Construction Barrier',
    type: 'obstacle',
    mesh: barrierMesh,
    spawnDistance: 70,
    speed: 0,
    laneX: 2.2,
    updateFn: updateStaticObstacle,
  });

  // Launch Scenario 1 cleanly at start
  simScenarioIndex = 0;
  simScenarioCompletedCount = 0;
  simScenarioAnnouncedIdx = -1;
  simScenarioCourseDone = false;
  spawnActiveSimScenario(0);
}

/**
 * Lead Vehicle Update Logic (Scenario 2 — Emergency Braking Car in player lane x = +2.2).
 */
function updateLeadVehicle(dt, carPos, hazardObj, playerSpeedMs = 0) {
  const mesh = hazardObj.mesh;
  if (!mesh.visible) return;
  const distZ = mesh.position.z - carPos.z;

  // Brakes slowly inside player's lane so the driver genuinely must brake or steer around!
  const targetSpeed = distZ < 30 ? 1.5 : 5.5;
  hazardObj.speed = lerp(hazardObj.speed, targetSpeed, Math.min(dt * 3.0, 1.0));
  mesh.position.z += hazardObj.speed * dt;
  mesh.position.x = 2.2;

  if (hazardObj.setBraking) {
    hazardObj.setBraking(true);
  }
}

/**
 * Oncoming Vehicle Update Logic (Ambient traffic strictly in opposite right lane x = -2.2!).
 */
function updateOncomingVehicle(dt, carPos, hazardObj) {
  const mesh = hazardObj.mesh;
  mesh.position.z += hazardObj.speed * dt; // speed is negative (-12.5 m/s)
  mesh.position.x = -2.2; // Indian LHT opposite oncoming lane!

  // When oncoming vehicle passes 25m behind the player, respawn 95m ahead in opposite lane
  if (mesh.position.z < carPos.z - 25) {
    mesh.position.z = carPos.z + 90 + Math.random() * 40;
    hazardObj.triggered = false;
    hazardObj.active = true;
    hazardObj.spottedByDriver = false;
    hazardObj.collided = false;
    hazardObj.passedSafely = false;
  }
}

/**
 * Right Lane Vehicle Update Logic:
 * Travels forward in the right lane ahead of the player.
 */
function updateRightLaneVehicle(dt, carPos, hazardObj, playerSpeedMs = 0) {
  const mesh = hazardObj.mesh;
  const distZ = mesh.position.z - carPos.z;

  let targetSpeed = Math.max(playerSpeedMs + 1.0, 11.0);
  if (distZ > 55) {
    targetSpeed = Math.max(0, playerSpeedMs - 1.5);
  }

  hazardObj.speed = lerp(hazardObj.speed, targetSpeed, Math.min(dt * 2.0, 1.0));
  mesh.position.z += hazardObj.speed * dt;
  mesh.position.x = 2.2;

  if (distZ < -20) {
    mesh.position.z = carPos.z + 60 + Math.random() * 25;
  }
}

/**
 * Crossing Pedestrian update logic (Scenario 1 — walks from left kerb into player's lane).
 */
function updateCrossingPedestrian(dt, carPos, hazardObj) {
  const mesh = hazardObj.mesh;
  if (!mesh.visible) return;
  const distZ = mesh.position.z - carPos.z;

  if (distZ < 42 && distZ > -4) {
    if (mesh.position.x > 0.2) {
      mesh.position.x -= Math.abs(hazardObj.speed || 1.45) * dt;
      mesh.position.y = Math.abs(Math.sin(performance.now() * 0.012)) * 0.1;
    }
  }
}

/**
 * Static Obstacle update logic (Cones, Barriers — managed by sequential 3D scenario course).
 */
function updateStaticObstacle() {
  // Handled directly by spawnActiveSimScenario / advanceToNextSimScenario
}

/**
 * Main update function called every animation frame.
 */
export function update(dt, carPos, speedKmh = 0, input = null) {
  const playerSpeedMs = (speedKmh || 0) / 3.6;

  // 1. Update Ambient & Active Course Hazards
  registeredHazards.forEach((h) => {
    if (h.updateFn && h.mesh && h.mesh.visible) {
      h.updateFn(dt, carPos, h, playerSpeedMs);
    }
  });

  // 2. Animate Blind-Corner Cyclist (Scenario 4) emerging from left kerb into player's lane
  if (scenarioCyclistMesh && scenarioCyclistMesh.visible) {
    const cDist = scenarioCyclistMesh.position.z - carPos.z;
    if (cDist < 42 && cDist > -4 && scenarioCyclistMesh.position.x > 2.0) {
      scenarioCyclistMesh.position.x -= 1.8 * dt;
    }
  }

  checkBrakingReaction(carPos, speedKmh, input);
  if (dt > 0) {
    evaluateSimHazardReaction(carPos, speedKmh, input);
    checkCollisions(carPos, speedKmh);
  }
}

/**
 * Maps a 3D hazard object or scenario hazard into a reaction challenge descriptor.
 */
function classifySimHazard(hId, hName, hType, distM) {
  if (hId === 'traffic_oncoming_sedan') {
    return {
      hazardType: 'ONCOMING_CAR',
      requiredAction: 'BRAKE_OR_STEER',
      bannerText: `Oncoming vehicle in your lane (${distM}m) · Brake or steer clear`,
    };
  }
  if (hType === 'pedestrian' || hId === 'scenario_pedestrian') {
    return {
      hazardType: 'PEDESTRIAN',
      requiredAction: 'BRAKE',
      bannerText: `Pedestrian crossing ahead (${distM}m) · Brake to yield`,
    };
  }
  if (hId === 'scenario_cyclist' || hType === 'cyclist') {
    return {
      hazardType: 'CYCLIST',
      requiredAction: 'BRAKE_OR_STEER',
      bannerText: `Cyclist ahead (${distM}m) · Brake or give clearance`,
    };
  }
  if (hType === 'obstacle') {
    return {
      hazardType: hId === 'construction_barrier' ? 'BARRIER' : 'CONES',
      requiredAction: 'BRAKE_OR_STEER',
      bannerText: `${hName} ahead (${distM}m) · Steer around or brake`,
    };
  }
  return {
    hazardType: 'VEHICLE_AHEAD',
    requiredAction: 'BRAKE_OR_STEER',
    bannerText: `Vehicle ahead (${distM}m) · Slow down or change lane`,
  };
}

/**
 * Collects all visible 3D hazards (ambient + active scenarioEngine meshes).
 */
function getAllCollisionCandidates() {
  const list = [];

  for (let i = 0; i < registeredHazards.length; i++) {
    const h = registeredHazards[i];
    if (!h.mesh || !h.mesh.visible) continue;
    let hWidth = 1.52;
    let hLength = 3.6;
    if (h.type === 'pedestrian') {
      hWidth = 0.85;
      hLength = 0.85;
    } else if (h.type === 'obstacle') {
      hWidth = h.id === 'construction_barrier' ? 2.1 : 1.4;
      hLength = 1.0;
    }
    list.push({
      id: h.id,
      name: h.name,
      type: h.type,
      speed: h.speed || 0,
      pos: h.mesh.position,
      width: hWidth,
      length: hLength,
      isScenario: false,
      raw: h,
    });
  }

  if (scenarioHazardGroup && scenarioHazardGroup.visible) {
    if (scenarioCarObj && scenarioCarObj.mesh && scenarioCarObj.mesh.visible) {
      list.push({
        id: 'scenario_car',
        name: 'Lead Braking Vehicle',
        type: 'vehicle',
        speed: 0,
        pos: scenarioCarObj.mesh.position,
        width: 1.52,
        length: 3.6,
        isScenario: true,
        raw: null,
      });
    }
    if (scenarioPedMesh && scenarioPedMesh.visible) {
      list.push({
        id: 'scenario_pedestrian',
        name: 'Jaywalking Pedestrian',
        type: 'pedestrian',
        speed: 0,
        pos: scenarioPedMesh.position,
        width: 0.85,
        length: 0.85,
        isScenario: true,
        raw: null,
      });
    }
    if (scenarioCyclistMesh && scenarioCyclistMesh.visible) {
      list.push({
        id: 'scenario_cyclist',
        name: 'Blind-Corner Cyclist',
        type: 'cyclist',
        speed: 0,
        pos: scenarioCyclistMesh.position,
        width: 0.9,
        length: 1.8,
        isScenario: true,
        raw: null,
      });
    }
  }

  return list;
}

/**
 * Proactive 3D Sim Hazard Reaction Check:
 * Warns while approaching a hazard in the player's path.
 * - If user presses the right control (brake / steer clear): continues smoothly with green toast!
 * - If user ignores it until the window closes: deducts marks and triggers the "Why didn't you...?" popup!
 */
function evaluateSimHazardReaction(carPos, speedKmh, input) {
  const now = performance.now();
  const brakePressed = Boolean(input && (input.brake > 0.1 || input.handbrake > 0.1));
  const steerAbs = input ? Math.abs(input.steer || 0) : 0;

  if (activeSimChallenge) {
    const ch = activeSimChallenge;
    const elapsed = now - ch.startTime;
    const pctLeft = Math.max(0, 100 - (elapsed / ch.durationMs) * 100);

    const candidates = getAllCollisionCandidates();
    const target = candidates.find((c) => c.id === ch.hazardId);

    // Passed cleanly behind player -> advance to next scenario!
    if (!target || target.pos.z - carPos.z < -2.0) {
      activeSimChallenge = null;
      lastSimChallengeEndTime = now;
      if (simCallbacks.onWarningClear) simCallbacks.onWarningClear();
      advanceToNextSimScenario(carPos.z);
      return;
    }

    const distM = Math.max(1, Math.round(target.pos.z - carPos.z));
    const lateralGap = Math.abs(carPos.x - target.pos.x);
    const steeredAway = Math.abs(carPos.x - ch.initialX) >= 0.85 && lateralGap >= 1.65;
    const activelySteeredClear = steerAbs > 0.25 && lateralGap >= 1.55;
    const slowedDownSignificantly = speedKmh <= Math.max(6, ch.initialSpeedKmh * 0.45);

    const reactedCorrectly = ch.requiredAction === 'BRAKE'
      ? (brakePressed || slowedDownSignificantly)
      : (brakePressed || steeredAway || activelySteeredClear || slowedDownSignificantly);

    if (reactedCorrectly) {
      const actionUsed = brakePressed || slowedDownSignificantly ? 'BRAKE' : 'STEER';
      const stepNum = simScenarioIndex + 1;
      const totalNum = SIM_SCENARIO_SEQUENCE.length;
      if (target.raw) {
        target.raw.spottedByDriver = true;
        target.raw.reactionTimeMs = Math.round(elapsed);
      }
      hazardsAvoidedCount++;
      if (simCallbacks.onWarningClear) simCallbacks.onWarningClear();
      if (simCallbacks.onHazardResolved) {
        simCallbacks.onHazardResolved({
          hazardId: ch.hazardId,
          hazardName: ch.hazardName,
          hazardType: ch.hazardType,
          action: actionUsed,
          reactionMs: Math.round(elapsed),
          distM,
          stepNum,
          totalNum,
        });
      }
      // Move straight to the NEXT distinct 3D scenario!
      advanceToNextSimScenario(carPos.z);
      return;
    }

    if (simCallbacks.onWarningUpdate) {
      simCallbacks.onWarningUpdate({
        text: `Scenario ${simScenarioIndex + 1}/${SIM_SCENARIO_SEQUENCE.length} · ${ch.hazardName} (${distM}m) · ${ch.requiredAction === 'BRAKE' ? 'Brake to yield' : 'Brake or steer clear'}`,
        pctLeft,
        hazardType: ch.hazardType,
      });
    }

    // Window expired without correct reaction while still heading into hazard
    if (elapsed >= ch.durationMs) {
      const stillInDanger = lateralGap < (ch.hazardType === 'PEDESTRIAN' ? 3.8 : 2.35) && speedKmh > 5;
      activeSimChallenge = null;
      lastSimChallengeEndTime = now;
      if (simCallbacks.onWarningClear) simCallbacks.onWarningClear();

      if (stillInDanger) {
        recordViolation('HAZARD_MISSED', {
          title: `Failed to React: ${ch.hazardName}`,
          penaltyPoints: 15,
          speedKmh,
          position: { x: carPos.x, y: 0, z: carPos.z },
          description: `Did not ${ch.requiredAction === 'BRAKE' ? 'brake for' : 'brake or steer clear of'} ${ch.hazardName} at ${Math.round(speedKmh)} km/h (${distM}m ahead).`,
        });

        if (simCallbacks.onHazardFailure) {
          simCallbacks.onHazardFailure({
            outcomeType: 'MISSED',
            hazardId: ch.hazardId,
            hazardName: ch.hazardName,
            hazardType: ch.hazardType,
            requiredAction: ch.requiredAction,
            speedKmh: Math.round(speedKmh),
            distM,
            penaltyPoints: 15,
          });
        }
      } else {
        // Safely avoided anyway -> advance to next scenario!
        advanceToNextSimScenario(carPos.z);
      }
    }
    return;
  }

  // Only monitor the ACTIVE sequential 3D scenario (ambient oncoming traffic stays in opposite lane x=-2.2)
  if (simScenarioCourseDone || simScenarioIndex >= SIM_SCENARIO_SEQUENCE.length) return;
  if (speedKmh < 5 || now - lastSimChallengeEndTime < SIM_CHALLENGE_COOLDOWN_MS) return;

  const activeScn = SIM_SCENARIO_SEQUENCE[simScenarioIndex];
  const candidates = getAllCollisionCandidates();
  const target = candidates.find((c) => c.id === activeScn.id);
  if (!target) return;

  const distZ = target.pos.z - carPos.z;
  // If player drove cleanly past it off-center, move smoothly to next scenario
  if (distZ < -6) {
    advanceToNextSimScenario(carPos.z);
    return;
  }

  if (distZ >= 4 && distZ <= activeScn.triggerDist) {
    const distM = Math.max(1, Math.round(distZ));
    activeSimChallenge = {
      hazardId: activeScn.id,
      hazardName: activeScn.name,
      hazardType: activeScn.hazardType,
      requiredAction: activeScn.requiredAction,
      startTime: now,
      durationMs: SIM_REACTION_WINDOW_MS,
      initialX: carPos.x,
      initialSpeedKmh: speedKmh,
    };

    if (simScenarioAnnouncedIdx !== simScenarioIndex) {
      simScenarioAnnouncedIdx = simScenarioIndex;
      if (simCallbacks.onScenarioActivated) {
        simCallbacks.onScenarioActivated({
          index: simScenarioIndex + 1,
          total: SIM_SCENARIO_SEQUENCE.length,
          hazardName: activeScn.name,
          hazardType: activeScn.hazardType,
          voiceCue: activeScn.voiceCue,
        });
      }
    }

    if (simCallbacks.onWarningStart) {
      simCallbacks.onWarningStart({
        text: `Scenario ${simScenarioIndex + 1}/${SIM_SCENARIO_SEQUENCE.length} · ${activeScn.name} (${distM}m) · ${activeScn.requiredAction === 'BRAKE' ? 'Brake to yield' : 'Brake or steer clear'}`,
        pctLeft: 100,
        hazardType: activeScn.hazardType,
      });
    }
  }
}

/**
 * Checks if the driver slows down or brakes upon spotting an approaching hazard.
 */
function checkBrakingReaction(carPos, speedKmh, input) {
  const isBrakingInput = input ? (input.brake > 0.08 || input.handbrake > 0.08) : false;

  for (let i = 0; i < registeredHazards.length; i++) {
    const h = registeredHazards[i];
    if (!h.mesh || !h.active || !h.triggered || h.collided || h.passedSafely) continue;

    const distZ = h.mesh.position.z - carPos.z;
    if (distZ > 4 && distZ < 55) {
      if (isBrakingInput && h.reactionTimeMs === 0) {
        h.reactionTimeMs = Math.round(performance.now() - h.spawnTimeMs);
        h.spottedByDriver = true;

        logEvent('HAZARD_BRAKE_REACTION_CONFIRMED', {
          id: h.id,
          name: h.name,
          speedKmh: Math.round(speedKmh),
          reactionTimeMs: h.reactionTimeMs,
          distanceM: Math.round(distZ),
        });
      }
    }
  }
}

/**
 * Checks 3D Bounding Box collisions for all hazard types.
 */
function checkCollisions(carPos, speedKmh = 0) {
  const now = performance.now();
  if (now - lastCollisionTime < COLLISION_COOLDOWN_MS) return;

  const carWidth = 1.46;
  const carLength = 3.6;
  const candidates = getAllCollisionCandidates();

  for (let i = 0; i < candidates.length; i++) {
    const c = candidates[i];
    if (c.raw && c.raw.collided) continue;

    const dx = Math.abs(carPos.x - c.pos.x);
    const dz = Math.abs(carPos.z - c.pos.z);

    const isColliding = dx < (carWidth + c.width) * 0.46 && dz < (carLength + c.length) * 0.44;

    if (isColliding) {
      if (c.raw) c.raw.collided = true;
      collisionsCount++;
      lastCollisionTime = now;
      lastSimChallengeEndTime = now;

      if (activeSimChallenge) {
        activeSimChallenge = null;
        if (simCallbacks.onWarningClear) simCallbacks.onWarningClear();
      }

      const impactSpeed = Math.round(speedKmh || getSpeedKmh());
      const meta = classifySimHazard(c.id, c.name, c.type, 0);

      applyCollisionImpact();

      recordViolation('COLLISION', {
        title: `Collision: ${c.name}`,
        penaltyPoints: 30,
        speedKmh: impactSpeed,
        position: { x: carPos.x, y: 0, z: carPos.z },
        description: `Hit ${c.name} at ${impactSpeed} km/h without braking or steering clear.`,
      });

      logEvent('HAZARD_COLLISION', {
        hazardId: c.id,
        hazardName: c.name,
        type: c.type,
        carPos: [carPos.x, carPos.z],
        totalCollisions: collisionsCount,
      });

      if (simCallbacks.onHazardFailure) {
        simCallbacks.onHazardFailure({
          outcomeType: 'COLLISION',
          hazardId: c.id,
          hazardName: c.name,
          hazardType: meta.hazardType,
          requiredAction: meta.requiredAction,
          speedKmh: impactSpeed,
          distM: 0,
          penaltyPoints: 30,
        });
      }

      break;
    }
  }
}

/**
 * Driver Webcam Eye Gaze Fixation Check.
 */
export function checkGazeFixation(gazeX, gazeY, camera, width, height) {
  if (!camera || !gazeX || !gazeY) return null;

  const activeTarget = getPrimaryTargetHazard(camera, width, height);
  if (!activeTarget || !activeTarget.isVisible) return null;

  const bboxLeft = activeTarget.screenX - 55;
  const bboxRight = activeTarget.screenX + 55;
  const bboxTop = activeTarget.screenY - 65;
  const bboxBottom = activeTarget.screenY + 65;

  const isInsideBBox = gazeX >= bboxLeft && gazeX <= bboxRight && gazeY >= bboxTop && gazeY <= bboxBottom;

  if (isInsideBBox && !activeTarget.spottedByDriver) {
    activeTarget.hazardRef.spottedByDriver = true;
    activeTarget.hazardRef.reactionTimeMs = Math.round(performance.now() - activeTarget.hazardRef.spawnTimeMs);

    logEvent('HAZARD_GAZE_FIXATION_CONFIRMED', {
      id: activeTarget.id,
      name: activeTarget.name,
      type: activeTarget.hazardRef.type,
      reactionTimeMs: activeTarget.hazardRef.reactionTimeMs,
      gazeX,
      gazeY,
      hazardScreenPos: [activeTarget.screenX, activeTarget.screenY],
    });
  }

  return {
    id: activeTarget.id,
    name: activeTarget.name,
    spotted: activeTarget.hazardRef.spottedByDriver,
    reactionTimeMs: activeTarget.hazardRef.reactionTimeMs,
    screenX: activeTarget.screenX,
    screenY: activeTarget.screenY,
  };
}

/**
 * Returns primary hazard closest to player's view direction.
 */
function getPrimaryTargetHazard(camera, width, height) {
  let closestTarget = null;
  let minScreenDist = Infinity;
  const tempV = new THREE.Vector3();

  for (let i = 0; i < registeredHazards.length; i++) {
    const h = registeredHazards[i];
    if (!h.mesh || !h.mesh.visible) continue;

    tempV.copy(h.mesh.position);
    tempV.y += (h.type === 'pedestrian' ? 0.9 : 0.65);
    tempV.project(camera);

    const isVisible = tempV.z < 1.0 && Math.abs(tempV.x) < 1.1 && Math.abs(tempV.y) < 1.1;
    if (!isVisible) continue;

    const x = (tempV.x * 0.5 + 0.5) * width;
    const y = (-(tempV.y * 0.5) + 0.5) * height;
    const screenDist = Math.hypot(x - width / 2, y - height / 2);

    if (screenDist < minScreenDist) {
      minScreenDist = screenDist;
      closestTarget = {
        id: h.id,
        name: h.name,
        type: h.type,
        worldPos: h.mesh.position,
        screenX: Math.round(x),
        screenY: Math.round(y),
        isVisible: true,
        active: h.active,
        spottedByDriver: h.spottedByDriver,
        collided: h.collided,
        reactionTimeMs: h.reactionTimeMs,
        hazardRef: h,
      };
    }
  }

  return closestTarget;
}

export function getHazardDebugInfo(camera, width, height) {
  const target = getPrimaryTargetHazard(camera, width, height);
  const isCollisionActive = performance.now() - lastCollisionTime < COLLISION_COOLDOWN_MS;

  if (!target) {
    return {
      isVisible: false,
      collisionsCount,
      hazardsAvoidedCount,
      isCollisionActive,
    };
  }

  return {
    ...target,
    collisionsCount,
    hazardsAvoidedCount,
    isCollisionActive,
  };
}

/**
 * Returns all active hazards within 70m of the vehicle, projecting tight 2D bounding boxes.
 */
export function getAllActiveHazards(camera, width, height, carZ = 0) {
  const visible = [];
  const tempV = new THREE.Vector3();

  for (const h of registeredHazards) {
    if (!h.active || !h.mesh || !h.mesh.visible) continue;

    const distM = Math.round(h.mesh.position.z - carZ);
    // Strict range filter: Only detect real hazards within 70m ahead (excludes distant floating boxes)
    if (distM > 70 || distM < 2) continue;

    tempV.copy(h.mesh.position);
    const isPed = h.type === 'pedestrian' || h.id.startsWith('pedestrian');
    tempV.y += (isPed ? 0.9 : 0.65);
    tempV.project(camera);

    // Frustum check: Must be in front of the camera and within viewport bounds
    if (tempV.z >= 1.0 || Math.abs(tempV.x) > 1.15 || Math.abs(tempV.y) > 1.15) continue;

    const screenX = (tempV.x * 0.5 + 0.5) * width;
    const screenY = (-(tempV.y * 0.5) + 0.5) * height;

    // Accurate perspective bounding box sizing matching the 3D mesh dimensions
    const scaleFactor = 32.0 / Math.max(6, distM);
    const boxW = Math.round((isPed ? 38 : 72) * scaleFactor);
    const boxH = Math.round((isPed ? 84 : 54) * scaleFactor);

    visible.push({
      id: h.id,
      name: isPed ? 'PEDESTRIAN' : (h.type === 'vehicle' ? 'VEHICLE' : 'HAZARD'),
      type: isPed ? 'PEDESTRIAN' : 'VEHICLE',
      distanceM: Math.max(1, distM),
      screenX: Math.round(screenX),
      screenY: Math.round(screenY),
      boxW,
      boxH,
      minX: Math.round(screenX - boxW / 2),
      maxX: Math.round(screenX + boxW / 2),
      minY: Math.round(screenY - boxH / 2),
      maxY: Math.round(screenY + boxH / 2),
      spotted: h.spottedByDriver,
      reactionTimeMs: h.reactionTimeMs,
      rawHazard: h,
    });
  }

  return visible.sort((a, b) => a.distanceM - b.distanceM);
}

/**
 * Resets all hazards to their starting positions relative to carZ.
 */
export function resetHazards(carZ = 0) {
  collisionsCount = 0;
  hazardsAvoidedCount = 0;
  lastCollisionTime = 0;
  activeSimChallenge = null;
  lastSimChallengeEndTime = 0;
  warnedCooldownById.clear();
  simScenarioIndex = 0;
  simScenarioCompletedCount = 0;
  simScenarioAnnouncedIdx = -1;
  simScenarioCourseDone = false;
  if (simCallbacks.onWarningClear) simCallbacks.onWarningClear();

  const oncoming = registeredHazards.find((h) => h.id === 'traffic_oncoming_sedan');
  if (oncoming && oncoming.mesh) {
    oncoming.mesh.position.set(-2.2, 0, carZ + 88);
    oncoming.speed = -12.5;
    oncoming.mesh.visible = true;
    oncoming.active = true;
    oncoming.collided = false;
    oncoming.passedSafely = false;
  }

  const rightSuv = registeredHazards.find((h) => h.id === 'traffic_right_suv');
  if (rightSuv && rightSuv.mesh) {
    rightSuv.mesh.visible = false;
    rightSuv.active = false;
  }

  spawnActiveSimScenario(carZ);
}

function lerp(start, end, amt) {
  return start + (end - start) * amt;
}
