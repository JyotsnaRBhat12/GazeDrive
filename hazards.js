// GazeDrive Unified Hazards & Collision System
// Single physical hazard registry containing ALL ambient and scenario hazards:
//   - Ambient vehicles (lead car, oncoming sedan, ahead SUV)
//   - Ambient crossing pedestrian & static road obstacles (cones, barrier)
//   - Scenario lead vehicle, pedestrian, cyclist, motorcycle, and road obstruction
//
// Coordinate System (Indian Left-Hand Traffic, looking down +Z with +Y up):
//   +X = LEFT (player travel lane center: +2.2 m, left curb: +4.4 m)
//   -X = RIGHT (oncoming lane center: -2.2 m, right curb: -4.4 m)

import * as THREE from 'three';
import { CONFIG } from './config.js';
import { logEvent } from './telemetry.js';
import {
  applyCollisionImpact,
  getSpeedKmh,
  getSpeedMs,
  getPreviousPosition,
  getMeasuredDecelMs2,
  CAR_DIMENSIONS,
} from './car.js';
import { recordViolation } from './ruleEngine.js';
import { scenarioEngine } from './scenarioEngine.js';
import { loadRealCarModel } from './assetLoader.js';
import {
  getHazardDimensions,
  sweptAABBTest,
  computeLateralClearance,
  computeLongitudinalGap,
} from './collision.js';

let glbSpawnCounter = 0;

// SINGLE unified registry for ALL physical hazards (ambient + scenario)
const physicalHazards = [];
let sceneRef = null;

// Simulation-only clock (freezes completely when paused!)
let simTimeMs = 0;

let collisionsCount = 0;
let hazardsAvoidedCount = 0;
let lastAnyCollisionSimMs = -Infinity;

// Active scenario hazard binding
let activeScenarioHazardId = null;
let spawnedForScenarioKey = null;
let scenarioHazardActivated = false;
let onAmbientCollisionCallback = null;

export function setOnAmbientCollision(cb) {
  onAmbientCollisionCallback = typeof cb === 'function' ? cb : null;
}

// =========================================================================
// 3D MESH FACTORIES
// =========================================================================

export function createTrafficCarMesh({ color = 0xdc2626, isOncoming = false, isBraking = false } = {}) {
  const carGroup = new THREE.Group();

  const paintMat = new THREE.MeshStandardMaterial({ color, roughness: 0.22, metalness: 0.65 });
  const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.85 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x09101d, roughness: 0.08, metalness: 0.92 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });

  const underbody = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.22, 3.7), darkTrimMat);
  underbody.position.y = 0.22;
  underbody.castShadow = true;
  carGroup.add(underbody);

  const bodyMesh = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.44, 3.5), paintMat);
  bodyMesh.position.y = 0.44;
  bodyMesh.castShadow = true;
  carGroup.add(bodyMesh);

  const hoodMesh = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 1.15), paintMat);
  hoodMesh.position.set(0, 0.52, 1.05);
  hoodMesh.rotation.x = 0.125;
  hoodMesh.castShadow = true;
  carGroup.add(hoodMesh);

  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 0.04), darkTrimMat);
  grille.position.set(0, 0.38, 1.76);
  carGroup.add(grille);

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

  const cabinMesh = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.48, 1.95), glassMat);
  cabinMesh.position.set(0, 0.88, -0.15);
  cabinMesh.castShadow = true;
  carGroup.add(cabinMesh);

  const roofMesh = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.035, 1.25), paintMat);
  roofMesh.position.set(0, 1.13, -0.32);
  roofMesh.castShadow = true;
  carGroup.add(roofMesh);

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

  const chmsl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.04), taillightMat);
  chmsl.position.set(0, 1.12, -0.96);
  carGroup.add(tlL, tlR, chmsl);

  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.035, 0.12), darkTrimMat);
  spoiler.position.set(0, 0.65, -1.72);
  carGroup.add(spoiler);

  const exGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.08, 12);
  exGeo.rotateX(Math.PI / 2);
  const exL = new THREE.Mesh(exGeo, chromeMat);
  exL.position.set(-0.38, 0.22, -1.78);
  const exR = new THREE.Mesh(exGeo, chromeMat);
  exR.position.set(0.38, 0.22, -1.78);
  carGroup.add(exL, exR);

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

  const variant = (glbSpawnCounter++ % 2 === 0) ? 'ferrari' : 'concept';
  const fallbackChildren = [...carGroup.children];
  loadRealCarModel(variant, color, (realCar) => {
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

  if (isOncoming) {
    carGroup.rotation.y = Math.PI;
  }

  const setBraking = (brakingState) => {
    const active = Boolean(brakingState);
    taillightMat.emissiveIntensity = active ? 2.8 : 0.45;
    carGroup.rotation.x = active ? -0.025 : 0;
  };

  return { mesh: carGroup, setBraking, wheels: [wFL, wFR, wRL, wRR] };
}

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

  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 1.25), frameMat);
  frame.position.set(0, 0.55, 0);
  bikeGroup.add(frame);

  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.04), spokeMat);
  bar.position.set(0, 0.88, 0.55);
  bikeGroup.add(bar);

  const riderTorso = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.48, 0.22),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5 })
  );
  riderTorso.position.set(0, 0.95, -0.05);
  riderTorso.rotation.x = 0.25;

  const riderHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.18, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  riderHead.position.set(0, 1.32, 0.05);
  bikeGroup.add(riderTorso, riderHead);
  return bikeGroup;
}

export function createMotorcycleHazardMesh() {
  const motoGroup = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.6 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, metalness: 0.5 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111115, roughness: 0.9 });

  const wheelGeo = new THREE.CylinderGeometry(0.30, 0.30, 0.14, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wFront = new THREE.Mesh(wheelGeo, tireMat);
  wFront.position.set(0, 0.30, 0.72);
  const wRear = new THREE.Mesh(wheelGeo, tireMat);
  wRear.position.set(0, 0.30, -0.72);
  motoGroup.add(wFront, wRear);

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 1.45), accentMat);
  body.position.set(0, 0.62, 0);
  body.castShadow = true;
  motoGroup.add(body);

  const riderTorso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.30), bodyMat);
  riderTorso.position.set(0, 1.05, -0.1);
  riderTorso.rotation.x = 0.2;
  const riderHelmet = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.4 })
  );
  riderHelmet.position.set(0, 1.42, -0.02);
  motoGroup.add(riderTorso, riderHelmet);

  return motoGroup;
}

function createPedestrianMesh(shirtColor = 0xffcc00) {
  const pedGroup = new THREE.Group();
  const bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.7, 0.35),
    new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.4 })
  );
  bodyMesh.position.y = 0.9;
  bodyMesh.castShadow = true;
  pedGroup.add(bodyMesh);

  const pantsMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.55, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x1f2633, roughness: 0.8 })
  );
  pantsMesh.position.y = 0.35;
  pantsMesh.castShadow = true;
  pedGroup.add(pantsMesh);

  const headMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.32, 0.32),
    new THREE.MeshStandardMaterial({ color: 0xd89a74, roughness: 0.5 })
  );
  headMesh.position.y = 1.42;
  headMesh.castShadow = true;
  pedGroup.add(headMesh);
  return pedGroup;
}

function createTrafficConeCluster() {
  const clusterGroup = new THREE.Group();
  const coneMat = new THREE.MeshStandardMaterial({ color: 0xff6600, roughness: 0.3 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });

  [-0.6, 0, 0.6].forEach((xOffset, idx) => {
    const coneGroup = new THREE.Group();
    const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.45), coneMat);
    baseMesh.position.y = 0.03;
    coneGroup.add(baseMesh);

    const coneMesh = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.65, 12), coneMat);
    coneMesh.position.y = 0.38;
    coneMesh.castShadow = true;
    coneGroup.add(coneMesh);

    const stripeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.15, 12), stripeMat);
    stripeMesh.position.y = 0.42;
    coneGroup.add(stripeMesh);

    coneGroup.position.set(xOffset, 0, idx % 2 === 0 ? 0.3 : -0.3);
    clusterGroup.add(coneGroup);
  });
  return clusterGroup;
}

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

  const plankMesh = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.35, 0.08), orangeMat);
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

// =========================================================================
// UNIFIED HAZARD REGISTRATION
// =========================================================================

export function registerHazard({
  id,
  name,
  type,
  mesh,
  dimensions = null,
  setBraking = null,
  spawnDistance = 60,
  speed = 0,
  laneX = CONFIG.LANES.leftCenterX,
  updateFn = null,
  isScenarioHazard = false,
  visible = true,
  active = true,
}) {
  const dims = dimensions ? { ...dimensions } : getHazardDimensions(type, id);
  const pos = mesh ? mesh.position : new THREE.Vector3(laneX, 0, 0);

  if (mesh) {
    mesh.visible = visible;
  }

  const hazardObj = {
    id,
    name: name || id,
    type: type || 'vehicle',
    mesh,
    dimensions: dims,
    position: pos,
    prevPosition: new THREE.Vector3(pos.x, pos.y, pos.z),
    velocity: { x: 0, z: speed },
    setBraking,
    spawnDistance,
    speed,
    laneX,
    updateFn,
    isScenarioHazard,
    // State & per-object collision tracking
    active,
    triggered: false,
    spottedByDriver: false,
    collided: false,
    inContact: false,
    collisionCount: 0,
    lastCollisionSimMs: -Infinity,
    passedSafely: false,
    // Assessment & reaction tracking (driven purely by simTimeMs!)
    activationSimMs: 0,
    initialDistanceM: 0,
    initialPlayerSpeedMs: 0,
    reactionTimeMs: 0,
    reactionInput: 'NONE',
    measuredDecelMs2: 0,
    minLateralClearanceM: Infinity,
    outcome: 'PENDING',
    // World config for scenario hazard motion
    worldConfig: null,
  };

  physicalHazards.push(hazardObj);
  if (sceneRef && mesh) {
    sceneRef.add(mesh);
  }
  return hazardObj;
}

/**
 * Initializes the unified physical hazards registry (ambient + scenario hazards).
 */
export function init(scene) {
  sceneRef = scene;
  physicalHazards.length = 0;
  simTimeMs = 0;
  collisionsCount = 0;
  hazardsAvoidedCount = 0;
  lastAnyCollisionSimMs = -Infinity;
  activeScenarioHazardId = null;
  spawnedForScenarioKey = null;
  scenarioHazardActivated = false;

  const leftLane = CONFIG.LANES.leftCenterX;   // +2.2 (player's LHT lane)
  const rightLane = CONFIG.LANES.rightCenterX; // -2.2 (oncoming lane)

  // --- SCENARIO HAZARDS (ALL registered in the SAME unified collision system!) ---
  const scenarioCarObj = createTrafficCarMesh({ color: 0xd1d5db, isOncoming: false, isBraking: false });
  registerHazard({
    id: 'scenario_lead_vehicle',
    name: 'Scenario Lead SUV',
    type: 'vehicle',
    mesh: scenarioCarObj.mesh,
    setBraking: scenarioCarObj.setBraking,
    laneX: leftLane,
    isScenarioHazard: true,
    visible: false,
    active: false,
  });

  const scenarioPedMesh = createPedestrianMesh(0xfacc15);
  registerHazard({
    id: 'scenario_pedestrian',
    name: 'Scenario Crossing Pedestrian',
    type: 'pedestrian',
    mesh: scenarioPedMesh,
    laneX: CONFIG.LANES.leftCurbX,
    isScenarioHazard: true,
    visible: false,
    active: false,
  });

  const scenarioCyclistMesh = createBicycleHazardMesh();
  registerHazard({
    id: 'scenario_cyclist',
    name: 'Scenario Emerging Cyclist',
    type: 'cyclist',
    mesh: scenarioCyclistMesh,
    laneX: CONFIG.LANES.leftCurbX,
    isScenarioHazard: true,
    visible: false,
    active: false,
  });

  const scenarioMotoMesh = createMotorcycleHazardMesh();
  registerHazard({
    id: 'scenario_motorcycle',
    name: 'Scenario Merging Motorcycle',
    type: 'motorcycle',
    mesh: scenarioMotoMesh,
    laneX: rightLane,
    isScenarioHazard: true,
    visible: false,
    active: false,
  });

  const scenarioBarrierMesh = createConstructionBarrier();
  registerHazard({
    id: 'scenario_obstruction',
    name: 'Scenario Road Obstruction',
    type: 'obstacle',
    mesh: scenarioBarrierMesh,
    dimensions: getHazardDimensions('obstacle', 'barrier'),
    laneX: leftLane,
    isScenarioHazard: true,
    visible: false,
    active: false,
  });

  // --- AMBIENT TRAFFIC HAZARDS (Correctly aligned to Indian LHT coordinates!) ---
  // 1. Lead Red Sports Car in PLAYER'S LEFT lane (x = +2.2)
  const leadCarObj = createTrafficCarMesh({ color: 0xdc2626, isOncoming: false, isBraking: false });
  leadCarObj.mesh.position.set(leftLane, 0, 32);
  registerHazard({
    id: 'traffic_lead_sedan',
    name: 'Lead Red Sports Car',
    type: 'vehicle',
    mesh: leadCarObj.mesh,
    setBraking: leadCarObj.setBraking,
    spawnDistance: 70,
    speed: 10.0,
    laneX: leftLane,
    updateFn: updateLeadVehicle,
  });

  // 2. Oncoming Black Executive Sedan in OPPOSITE RIGHT lane (x = -2.2)
  const oncomingCarObj = createTrafficCarMesh({ color: 0x18181b, isOncoming: true, isBraking: false });
  oncomingCarObj.mesh.position.set(rightLane, 0, 88);
  registerHazard({
    id: 'traffic_oncoming_sedan',
    name: 'Oncoming Black Executive Sedan',
    type: 'vehicle',
    mesh: oncomingCarObj.mesh,
    setBraking: oncomingCarObj.setBraking,
    spawnDistance: 80,
    speed: -12.5,
    laneX: rightLane,
    updateFn: updateOncomingVehicle,
  });

  // 3. White SUV ahead in PLAYER'S LEFT lane (x = +2.2, spaced safely ahead of lead car)
  const aheadSuvObj = createTrafficCarMesh({ color: 0xf8fafc, isOncoming: false, isBraking: false });
  aheadSuvObj.mesh.position.set(leftLane, 0, 84);
  registerHazard({
    id: 'traffic_ahead_suv',
    name: 'White SUV Ahead',
    type: 'vehicle',
    mesh: aheadSuvObj.mesh,
    setBraking: aheadSuvObj.setBraking,
    spawnDistance: 75,
    speed: 11.5,
    laneX: leftLane,
    updateFn: updateAheadLaneVehicle,
  });

  // 4. Crossing Pedestrian (from Left Curb +4.4 across toward Right Curb -4.4)
  const ped1Mesh = createPedestrianMesh(0xffa500);
  ped1Mesh.position.set(4.2, 0, 68);
  registerHazard({
    id: 'pedestrian_crossing_1',
    name: 'Crossing Pedestrian Hazard',
    type: 'pedestrian',
    mesh: ped1Mesh,
    spawnDistance: 52,
    speed: 1.65,
    laneX: 4.2,
    updateFn: updateCrossingPedestrian,
  });

  // 5. Construction Cones Cluster (in Left Lane +2.2 further ahead)
  const conesMesh = createTrafficConeCluster();
  conesMesh.position.set(leftLane, 0, 128);
  registerHazard({
    id: 'construction_cones',
    name: 'Traffic Cones Hazard',
    type: 'obstacle',
    mesh: conesMesh,
    dimensions: getHazardDimensions('obstacle', 'cones'),
    spawnDistance: 65,
    speed: 0,
    laneX: leftLane,
    updateFn: updateStaticObstacle,
  });

  // 6. Construction Road Barrier (in Right Lane -2.2)
  const barrierMesh = createConstructionBarrier();
  barrierMesh.position.set(rightLane, 0, 165);
  registerHazard({
    id: 'construction_barrier',
    name: 'Road Construction Barrier',
    type: 'obstacle',
    mesh: barrierMesh,
    dimensions: getHazardDimensions('obstacle', 'barrier'),
    spawnDistance: 70,
    speed: 0,
    laneX: rightLane,
    updateFn: updateStaticObstacle,
  });
}

// =========================================================================
// AMBIENT HAZARD WORLD-SPACE PHYSICS
// =========================================================================

function updateLeadVehicle(dt, carPos, h, playerSpeedMs = 0) {
  const mesh = h.mesh;
  const distZ = mesh.position.z - carPos.z;
  let targetSpeed = 10.0; // Independent cruising speed (~36 km/h)
  let isBrakingActive = false;

  // Keep ambient lead vehicle moving smoothly so it never traps the player at 0 km/h permanently
  if (distZ > 45 && playerSpeedMs > 2) {
    targetSpeed = Math.max(5.0, playerSpeedMs - 2.0);
    isBrakingActive = true;
  } else if (distZ < 14 && playerSpeedMs < 1.0) {
    // Player is stopped very close: smoothly pull forward to clear the intersection/lane
    targetSpeed = 6.5;
    isBrakingActive = false;
  } else if (distZ < 18 && distZ > 0) {
    targetSpeed = 8.0;
    isBrakingActive = true;
  }

  h.speed = lerp(h.speed, targetSpeed, Math.min(dt * 2.5, 1.0));
  h.velocity.x = 0;
  h.velocity.z = h.speed;
  mesh.position.z += h.speed * dt;
  mesh.position.x = CONFIG.LANES.leftCenterX;

  if (h.setBraking) h.setBraking(isBrakingActive);

  // Track ambient hazard activation when inside threat range
  trackAmbientActivation(h, carPos, playerSpeedMs);

  // Recycle only after player has passed well beyond
  if (distZ < -22) {
    finalizeAmbientHazard(h, carPos);
    mesh.position.z = Math.max(carPos.z + 65, carPos.z + 55);
    h.speed = 10.0;
    resetHazardAttemptState(h);
  }
}

function updateOncomingVehicle(dt, carPos, h, playerSpeedMs = 0) {
  const mesh = h.mesh;
  h.velocity.x = 0;
  h.velocity.z = h.speed; // Negative (-12.5 m/s)
  mesh.position.z += h.speed * dt;
  mesh.position.x = CONFIG.LANES.rightCenterX;

  trackAmbientActivation(h, carPos, playerSpeedMs);

  if (mesh.position.z < carPos.z - 25) {
    finalizeAmbientHazard(h, carPos);
    mesh.position.z = carPos.z + 95 + Math.random() * 35;
    resetHazardAttemptState(h);
  }
}

function updateAheadLaneVehicle(dt, carPos, h, playerSpeedMs = 0) {
  const mesh = h.mesh;
  const distZ = mesh.position.z - carPos.z;
  const leadCar = physicalHazards.find((o) => o.id === 'traffic_lead_sedan');
  let targetSpeed = 11.5;

  // Keep realistic headway behind ambient lead car if ahead
  if (leadCar && leadCar.mesh.visible && leadCar.position.z > mesh.position.z) {
    const gapToLead = leadCar.position.z - mesh.position.z;
    if (gapToLead < 18) targetSpeed = Math.max(0, leadCar.speed - 2.0);
  }
  if (distZ > 75 && playerSpeedMs > 1.0) {
    targetSpeed = Math.max(6.0, playerSpeedMs - 1.5);
  }

  h.speed = lerp(h.speed, targetSpeed, Math.min(dt * 2.0, 1.0));
  h.velocity.x = 0;
  h.velocity.z = h.speed;
  mesh.position.z += h.speed * dt;
  mesh.position.x = CONFIG.LANES.leftCenterX;

  trackAmbientActivation(h, carPos, playerSpeedMs);

  if (distZ < -24) {
    finalizeAmbientHazard(h, carPos);
    const minAhead = leadCar ? Math.max(carPos.z + 75, leadCar.position.z + 32) : carPos.z + 75;
    mesh.position.z = minAhead + Math.random() * 20;
    resetHazardAttemptState(h);
  }
}

function updateCrossingPedestrian(dt, carPos, h, playerSpeedMs = 0) {
  const mesh = h.mesh;
  const distZ = mesh.position.z - carPos.z;

  if (!h.triggered && distZ < h.spawnDistance && distZ > 0) {
    h.triggered = true;
    h.active = true;
    h.activationSimMs = simTimeMs;
    h.initialDistanceM = Math.max(0, computeLongitudinalGap(carPos, CAR_DIMENSIONS, h.position, h.dimensions));
    h.initialPlayerSpeedMs = playerSpeedMs;
    logEvent('HAZARD_SPAWNED', { id: h.id, name: h.name, initialDistanceM: Number(h.initialDistanceM.toFixed(1)) });
  }

  if (h.active && h.triggered) {
    // Walk from left curb (+4.2) toward right curb (-4.4)
    h.velocity.x = -h.speed;
    h.velocity.z = 0;
    mesh.position.x += h.velocity.x * dt;
    mesh.position.y = Math.abs(Math.sin(simTimeMs * 0.012)) * 0.08;

    if (mesh.position.x < -4.6) {
      h.velocity.x = 0;
      h.active = false;
    }
  } else {
    h.velocity.x = 0;
    h.velocity.z = 0;
  }

  if (carPos.z > mesh.position.z + 18) {
    finalizeAmbientHazard(h, carPos);
    mesh.position.set(4.2, 0, carPos.z + 115 + Math.random() * 35);
    resetHazardAttemptState(h);
    h.active = true;
  }
}

function updateStaticObstacle(dt, carPos, h, playerSpeedMs = 0) {
  h.velocity.x = 0;
  h.velocity.z = 0;
  const distZ = h.position.z - carPos.z;

  if (!h.triggered && distZ < h.spawnDistance && distZ > 0) {
    h.triggered = true;
    h.active = true;
    h.activationSimMs = simTimeMs;
    h.initialDistanceM = Math.max(0, computeLongitudinalGap(carPos, CAR_DIMENSIONS, h.position, h.dimensions));
    h.initialPlayerSpeedMs = playerSpeedMs;
  }

  if (carPos.z > h.position.z + 18) {
    finalizeAmbientHazard(h, carPos);
    const lanes = [CONFIG.LANES.leftCenterX, CONFIG.LANES.rightCenterX];
    const newLane = lanes[Math.floor(Math.random() * lanes.length)];
    h.mesh.position.set(newLane, 0, carPos.z + 125 + Math.random() * 45);
    h.laneX = newLane;
    resetHazardAttemptState(h);
  }
}

function trackAmbientActivation(h, carPos, playerSpeedMs) {
  const distZ = h.position.z - carPos.z;
  if (!h.triggered && distZ > 0 && distZ < h.spawnDistance) {
    h.triggered = true;
    h.activationSimMs = simTimeMs;
    h.initialDistanceM = Math.max(0, computeLongitudinalGap(carPos, CAR_DIMENSIONS, h.position, h.dimensions));
    h.initialPlayerSpeedMs = playerSpeedMs;
  }
  if (h.triggered && !h.collided && distZ > -4 && distZ < 20) {
    const latClear = computeLateralClearance(carPos, CAR_DIMENSIONS, h.position, h.dimensions);
    if (latClear < h.minLateralClearanceM) h.minLateralClearanceM = latClear;
  }
}

function finalizeAmbientHazard(h, carPos) {
  if (!h.triggered || h.passedSafely) return;
  const minSafeLat = (CONFIG.PHYSICS && CONFIG.PHYSICS.minSafeLateralClearanceM) || 0.35;
  const clearedSafely = !h.collided && h.minLateralClearanceM >= minSafeLat;
  h.passedSafely = true;
  if (clearedSafely) {
    hazardsAvoidedCount++;
    h.outcome = 'CLEARED_SAFELY';
  } else if (h.collided) {
    h.outcome = 'COLLISION';
  } else {
    h.outcome = 'NEAR_MISS';
  }
}

function resetHazardAttemptState(h) {
  h.triggered = false;
  h.active = true;
  h.spottedByDriver = false;
  h.collided = false;
  h.inContact = false;
  h.passedSafely = false;
  h.reactionTimeMs = 0;
  h.reactionInput = 'NONE';
  h.measuredDecelMs2 = 0;
  h.minLateralClearanceM = Infinity;
  h.outcome = 'PENDING';
  h.activationSimMs = 0;
  h.initialDistanceM = 0;
  h.initialPlayerSpeedMs = 0;
}

// =========================================================================
// WORLD-SPACE SCENARIO HAZARD SPAWN & INDEPENDENT PHYSICS
// =========================================================================

function getScenarioHazardIdForType(hType) {
  const t = (hType || '').toUpperCase();
  if (t === 'VEHICLE' || t === 'CAR') return 'scenario_lead_vehicle';
  if (t === 'PEDESTRIAN' || t === 'PERSON') return 'scenario_pedestrian';
  if (t === 'CYCLIST' || t === 'BICYCLE') return 'scenario_cyclist';
  if (t === 'MOTORCYCLE' || t === 'MOTORBIKE') return 'scenario_motorcycle';
  if (t === 'OBSTACLE' || t === 'BARRIER') return 'scenario_obstruction';
  return null;
}

function hideAllScenarioHazards() {
  for (const h of physicalHazards) {
    if (h.isScenarioHazard) {
      h.active = false;
      if (h.mesh) h.mesh.visible = false;
      h.velocity.x = 0;
      h.velocity.z = 0;
    }
  }
  activeScenarioHazardId = null;
}

function syncScenarioHazardWorld(dt, carPos, scnState) {
  if (!scnState || !scnState.isRunning || !scnState.activeScenario) {
    hideAllScenarioHazards();
    spawnedForScenarioKey = null;
    scenarioHazardActivated = false;
    const leadCar = physicalHazards.find((h) => h.id === 'traffic_lead_sedan');
    if (leadCar && leadCar.mesh) leadCar.mesh.visible = true;
    return;
  }

  const activeScn = scnState.activeScenario;
  const hId = getScenarioHazardIdForType(activeScn.hazardType || activeScn.targetClass);
  const scenarioKey = `${scnState.scenarioIndex}_${activeScn.id}_${scnState.totalHazardOccurrences}`;

  // Spawn ONCE in real world coordinates when this trial starts!
  if (scenarioKey !== spawnedForScenarioKey || (scnState.state === 'WAITING_FOR_HAZARD' && spawnedForScenarioKey === null)) {
    hideAllScenarioHazards();
    spawnedForScenarioKey = scenarioKey;
    scenarioHazardActivated = false;
    activeScenarioHazardId = hId;

    if (hId) {
      const h = physicalHazards.find((o) => o.id === hId);
      if (h && h.mesh) {
        const wc = activeScn.worldConfig || {};
        const initDist = wc.initialDistanceM !== undefined ? wc.initialDistanceM : 38;
        const initX = wc.initialX !== undefined ? wc.initialX : CONFIG.LANES.leftCenterX;

        h.worldConfig = { ...wc };
        h.mesh.position.set(initX, 0, carPos.z + initDist);
        h.prevPosition.copy(h.mesh.position);
        h.mesh.visible = true;
        h.active = true;
        h.triggered = true;
        h.collided = false;
        h.inContact = false;
        h.passedSafely = false;
        h.activationSimMs = simTimeMs;
        h.initialDistanceM = initDist;
        h.initialPlayerSpeedMs = getSpeedMs();
        h.velocity.x = 0;
        h.velocity.z = wc.cruiseSpeedMs || wc.forwardSpeedMs || 0;
        h.speed = h.velocity.z;
        if (h.setBraking) h.setBraking(false);
      }
    }

    // Keep the player's lane clear of unrelated ambient cars during ANY active scenario
    // so no random blue car blocks a Red Signal, Pedestrian, Cyclist, or Lead SUV test!
    for (const ambId of ['traffic_lead_sedan', 'traffic_ahead_suv']) {
      const amb = physicalHazards.find((o) => o.id === ambId);
      if (amb && amb.mesh) {
        amb.mesh.visible = false;
        amb.active = false;
      }
    }
  }

  // If no physical mesh for this scenario (e.g., RED_SIGNAL), keep unrelated lane cars out of view
  if (!activeScenarioHazardId) {
    return;
  }

  const h = physicalHazards.find((o) => o.id === activeScenarioHazardId);
  if (!h || !h.mesh || !h.active) return;

  const wc = h.worldConfig || {};
  const isAlert = Boolean(scnState.isAlertActive);
  if (isAlert && !scenarioHazardActivated) {
    scenarioHazardActivated = true;
    h.activationSimMs = simTimeMs;
  }

  // Integrate independent WORLD-SPACE velocity & braking (never glued to carPos.z + distM!)
  if (dt > 0) {
    if (h.id === 'scenario_lead_vehicle') {
      if (isAlert) {
        const decel = wc.decelMs2 || 9.0;
        const minSpd = wc.minSpeedMs !== undefined ? wc.minSpeedMs : 0;
        h.speed = Math.max(minSpd, h.speed - decel * dt);
        if (h.setBraking) h.setBraking(true);
      } else {
        h.speed = wc.cruiseSpeedMs !== undefined ? wc.cruiseSpeedMs : 12.0;
        if (h.setBraking) h.setBraking(false);
      }
      h.velocity.x = 0;
      h.velocity.z = h.speed;
    } else if (h.id === 'scenario_pedestrian') {
      if (isAlert) {
        const targetX = wc.targetX !== undefined ? wc.targetX : -1.8;
        const crossSpd = wc.crossSpeedMs || 1.65;
        const dir = targetX > h.mesh.position.x ? 1 : -1;
        if (Math.abs(targetX - h.mesh.position.x) > 0.08) {
          h.velocity.x = dir * crossSpd;
        } else {
          h.velocity.x = 0;
        }
        h.mesh.position.y = Math.abs(Math.sin(simTimeMs * 0.012)) * 0.08;
      } else {
        h.velocity.x = 0;
      }
      h.velocity.z = 0;
    } else if (h.id === 'scenario_cyclist') {
      if (isAlert) {
        const targetX = wc.targetX !== undefined ? wc.targetX : 1.6;
        const crossSpd = wc.crossSpeedMs || 2.4;
        const fwdSpd = wc.forwardSpeedMs || 3.0;
        const dir = targetX > h.mesh.position.x ? 1 : -1;
        h.velocity.x = Math.abs(targetX - h.mesh.position.x) > 0.08 ? dir * crossSpd : 0;
        h.velocity.z = fwdSpd;
      } else {
        h.velocity.x = 0;
        h.velocity.z = 0;
      }
    } else if (h.id === 'scenario_motorcycle') {
      if (isAlert) {
        const targetX = wc.targetX !== undefined ? wc.targetX : CONFIG.LANES.leftCenterX;
        const crossSpd = wc.crossSpeedMs || 2.2;
        const fwdSpd = wc.forwardSpeedMs || 6.5;
        const dir = targetX > h.mesh.position.x ? 1 : -1;
        h.velocity.x = Math.abs(targetX - h.mesh.position.x) > 0.08 ? dir * crossSpd : 0;
        h.velocity.z = fwdSpd;
      } else {
        h.velocity.x = 0;
        h.velocity.z = wc.forwardSpeedMs || 6.5;
      }
    } else {
      // Static road obstruction
      h.velocity.x = 0;
      h.velocity.z = 0;
    }

    h.mesh.position.x += h.velocity.x * dt;
    h.mesh.position.z += h.velocity.z * dt;
    h.speed = h.velocity.z;
  }
}

// =========================================================================
// MAIN UPDATE LOOP (STRICTLY FREEZES WHEN dt <= 0)
// =========================================================================

export function update(dt, carPos, speedKmh = 0, input = null) {
  // Record previous positions for every hazard BEFORE integrating motion
  for (let i = 0; i < physicalHazards.length; i++) {
    const h = physicalHazards[i];
    if (h.mesh) {
      h.prevPosition.copy(h.mesh.position);
    }
  }

  // STRICT PAUSE FREEZE
  if (!dt || dt <= 0) {
    return;
  }

  simTimeMs += dt * 1000;
  const playerSpeedMs = (speedKmh || 0) / 3.6;
  const scnState = scenarioEngine.getState();

  // 1. Update ambient traffic hazards
  for (let i = 0; i < physicalHazards.length; i++) {
    const h = physicalHazards[i];
    if (!h.isScenarioHazard && h.updateFn) {
      h.updateFn(dt, carPos, h, playerSpeedMs);
    }
  }

  // 2. Update active scenario hazard using independent world-space physics
  syncScenarioHazardWorld(dt, carPos, scnState);

  // 3. Track ambient driver reactions & measured deceleration
  trackAmbientReactions(carPos, speedKmh, input);

  // 4. UNIFIED swept-AABB collision detection & physical resolution for ALL hazards
  checkAllCollisions(carPos, getPreviousPosition());
}

function trackAmbientReactions(carPos, speedKmh, input) {
  const isBrakingInput = input ? (input.brake > 0.08 || input.handbrake > 0.08) : false;
  const decelNow = getMeasuredDecelMs2();

  for (let i = 0; i < physicalHazards.length; i++) {
    const h = physicalHazards[i];
    if (h.isScenarioHazard || !h.mesh || !h.mesh.visible || !h.active || !h.triggered || h.collided || h.passedSafely) {
      continue;
    }

    const distZ = h.mesh.position.z - carPos.z;
    if (distZ > 1 && distZ < 55) {
      if (isBrakingInput && h.reactionTimeMs === 0) {
        h.reactionTimeMs = Math.max(0, Math.round(simTimeMs - h.activationSimMs));
        h.reactionInput = input.handbrake > 0.08 ? 'HANDBRAKE' : 'BRAKE';
        h.spottedByDriver = true;
      }
      if (decelNow > h.measuredDecelMs2) {
        h.measuredDecelMs2 = decelNow;
      }
    }
  }
}

/**
 * UNIFIED Swept-AABB Collision Detection across ALL physical hazards (ambient + scenario).
 * Uses per-object contact state instead of a global cooldown, resolves penetration cleanly,
 * blocks lateral overlap, and records exactly one collision event per new contact.
 */
function checkAllCollisions(playerCurr, playerPrev) {
  const padding = (CONFIG.PHYSICS && CONFIG.PHYSICS.collisionPaddingM) || 0.02;

  for (let i = 0; i < physicalHazards.length; i++) {
    const h = physicalHazards[i];
    if (!h.mesh || !h.mesh.visible || !h.active) {
      h.inContact = false;
      continue;
    }

    const hit = sweptAABBTest(
      playerPrev || playerCurr,
      playerCurr,
      CAR_DIMENSIONS,
      h.prevPosition,
      h.position,
      h.dimensions,
      padding
    );

    if (!hit) {
      // Separated cleanly; clear active contact flag so a future impact can register
      h.inContact = false;
      continue;
    }

    // Physical separation & velocity response ALWAYS executes so car never passes through!
    applyCollisionImpact({
      safeX: hit.safeX,
      safeZ: hit.safeZ,
      normalX: hit.normalX,
      normalZ: hit.normalZ,
      otherSpeedZ: h.velocity ? h.velocity.z : 0,
    });

    // Only fire ONE collision event per continuous contact (per-object state, no global blindspot!)
    if (!h.inContact && !h.collided) {
      h.inContact = true;
      h.collided = true;
      h.collisionCount++;
      h.lastCollisionSimMs = simTimeMs;
      h.outcome = 'COLLISION';
      collisionsCount++;
      lastAnyCollisionSimMs = simTimeMs;

      recordViolation('COLLISION', {
        speedKmh: getSpeedKmh(),
        position: { x: playerCurr.x, y: 0, z: playerCurr.z },
        description: `Collided with ${h.name} (${h.type}) at ${Math.round(getSpeedKmh())} km/h.`,
      });

      logEvent('HAZARD_COLLISION', {
        hazardId: h.id,
        hazardName: h.name,
        type: h.type,
        isScenarioHazard: h.isScenarioHazard,
        carPos: [Number(playerCurr.x.toFixed(2)), Number(playerCurr.z.toFixed(2))],
        normal: [hit.normalX, hit.normalZ],
        totalCollisions: collisionsCount,
      });

      if (h.isScenarioHazard) {
        scenarioEngine.notifyCollision({
          id: h.id,
          name: h.name,
          type: h.type,
          position: { x: h.position.x, z: h.position.z },
          dimensions: h.dimensions,
          normal: { x: hit.normalX, z: hit.normalZ },
        });
      } else if (onAmbientCollisionCallback) {
        onAmbientCollisionCallback({
          scenarioId: h.id,
          scenarioName: h.name,
          hazardType: (h.type || 'VEHICLE').toUpperCase(),
          outcome: 'COLLISION',
          collided: true,
          initialSpeedKmh: Math.round(getSpeedKmh() * 10) / 10,
          speedAfterBrakingKmh: 0,
          measuredDecelMs2: Math.round(getMeasuredDecelMs2() * 10) / 10,
          reactionInput: h.reactionInput || 'NONE',
          reactionTimeMs: h.reactionTimeMs > 0 ? h.reactionTimeMs : -1,
          minGapM: 0,
          failureReason: `Collided with ${h.name} (${h.type}) in your lane.`,
          attentionOutcome: h.spottedByDriver ? 'PASS' : 'NOT_FIXATED',
          firstFixationLatencyMs: h.spottedByDriver ? h.reactionTimeMs : -1,
          secondaryDwellMs: 0,
        });
      }
    } else {
      h.inContact = true;
    }
  }
}

// =========================================================================
// QUERIES FOR SCENARIO ENGINE, GAZE, HUD & PATH CLEARANCE
// =========================================================================

/**
 * Checks whether a target world-space XZ corridor is clear of all physical hazards.
 * Used by ScenarioEngine to reject unsafe evasive swerves!
 */
export function isPathClear(minX, maxX, minZ, maxZ, excludeHazardId = null) {
  for (let i = 0; i < physicalHazards.length; i++) {
    const h = physicalHazards[i];
    if (!h.mesh || !h.mesh.visible || !h.active) continue;
    if (excludeHazardId && h.id === excludeHazardId) continue;

    const hw = h.dimensions.width * 0.5;
    const hl = h.dimensions.length * 0.5;
    const hMinX = h.position.x - hw;
    const hMaxX = h.position.x + hw;
    const hMinZ = h.position.z - hl;
    const hMaxZ = h.position.z + hl;

    const overlaps = minX < hMaxX && maxX > hMinX && minZ < hMaxZ && maxZ > hMinZ;
    if (overlaps) return false;
  }
  return true;
}

/**
 * Returns live world-space state & projected 2D screen box for the active scenario hazard.
 */
export function getActiveScenarioHazardWorld(camera, width, height) {
  if (!activeScenarioHazardId) return null;
  const h = physicalHazards.find((o) => o.id === activeScenarioHazardId);
  if (!h || !h.mesh || !h.mesh.visible) return null;

  let screenBox = null;
  if (camera) {
    const tempV = new THREE.Vector3(h.position.x, h.dimensions.height * 0.5, h.position.z);
    tempV.project(camera);
    if (tempV.z < 1.0 && Math.abs(tempV.x) < 1.3 && Math.abs(tempV.y) < 1.3) {
      const distM = Math.max(2, Math.abs(h.position.z - camera.position.z));
      const cx = (tempV.x * 0.5 + 0.5) * width;
      const cy = (-(tempV.y * 0.5) + 0.5) * height;
      const scale = 32.0 / Math.max(6, distM);
      const isPed = h.type === 'pedestrian' || h.type === 'cyclist';
      const boxW = Math.round((isPed ? 42 : 76) * scale);
      const boxH = Math.round((isPed ? 86 : 56) * scale);
      screenBox = {
        minX: Math.round(cx - boxW / 2),
        minY: Math.round(cy - boxH / 2),
        maxX: Math.round(cx + boxW / 2),
        maxY: Math.round(cy + boxH / 2),
        boxW,
        boxH,
        centerX: Math.round(cx),
        centerY: Math.round(cy),
        distanceM: Math.round(distM),
        type: h.type.toUpperCase(),
        name: h.name,
      };
    }
  }

  return {
    id: h.id,
    name: h.name,
    type: h.type,
    position: { x: h.position.x, y: h.position.y, z: h.position.z },
    prevPosition: { x: h.prevPosition.x, y: h.prevPosition.y, z: h.prevPosition.z },
    velocity: { x: h.velocity.x, z: h.velocity.z },
    dimensions: { ...h.dimensions },
    collided: h.collided,
    active: h.active,
    screenBox,
  };
}

export function getAllPhysicalHazards() {
  return physicalHazards;
}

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
    activeTarget.hazardRef.reactionTimeMs = Math.max(0, Math.round(simTimeMs - activeTarget.hazardRef.activationSimMs));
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

function getPrimaryTargetHazard(camera, width, height) {
  let closestTarget = null;
  let minScreenDist = Infinity;
  const tempV = new THREE.Vector3();

  for (let i = 0; i < physicalHazards.length; i++) {
    const h = physicalHazards[i];
    if (!h.mesh || !h.mesh.visible || !h.active) continue;

    tempV.copy(h.mesh.position);
    tempV.y += h.dimensions.height * 0.55;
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
  const isCollisionActive = simTimeMs - lastAnyCollisionSimMs < 1500;
  if (!target) {
    return { isVisible: false, collisionsCount, hazardsAvoidedCount, isCollisionActive };
  }
  return { ...target, collisionsCount, hazardsAvoidedCount, isCollisionActive };
}

export function getAllActiveHazards(camera, width, height, carZ = 0) {
  const visible = [];
  const tempV = new THREE.Vector3();

  for (const h of physicalHazards) {
    if (!h.active || !h.mesh || !h.mesh.visible) continue;
    const distM = Math.round(h.mesh.position.z - carZ);
    if (distM > 70 || distM < 2) continue;

    tempV.copy(h.mesh.position);
    const isPed = h.type === 'pedestrian' || h.type === 'cyclist';
    tempV.y += h.dimensions.height * 0.55;
    tempV.project(camera);

    if (tempV.z >= 1.0 || Math.abs(tempV.x) > 1.15 || Math.abs(tempV.y) > 1.15) continue;

    const screenX = (tempV.x * 0.5 + 0.5) * width;
    const screenY = (-(tempV.y * 0.5) + 0.5) * height;
    const scaleFactor = 32.0 / Math.max(6, distM);
    const boxW = Math.round((isPed ? 38 : 72) * scaleFactor);
    const boxH = Math.round((isPed ? 84 : 54) * scaleFactor);

    visible.push({
      id: h.id,
      name: isPed ? h.type.toUpperCase() : (h.type === 'vehicle' ? 'VEHICLE' : 'HAZARD'),
      type: isPed ? 'PEDESTRIAN' : (h.type === 'vehicle' ? 'VEHICLE' : 'OBSTACLE'),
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
      collided: h.collided,
      rawHazard: h,
    });
  }

  return visible.sort((a, b) => a.distanceM - b.distanceM);
}

/**
 * Clears any blocking scenario or nearby ambient hazard out of the player's lane
 * when resuming after a missed-hazard warning so the vehicle is NEVER stuck at 0 km/h.
 */
export function clearBlockingHazardsForContinue(carPos) {
  const carZ = carPos ? carPos.z : 0;
  hideAllScenarioHazards();
  spawnedForScenarioKey = null;
  scenarioHazardActivated = false;

  for (const h of physicalHazards) {
    if (!h.mesh || h.isScenarioHazard) continue;
    const distZ = h.position.z - carZ;
    // Push any close ambient hazard safely forward so the candidate has a clear runway
    if (distZ > -8 && distZ < 32) {
      if (h.id === 'traffic_lead_sedan') {
        h.mesh.position.set(CONFIG.LANES.leftCenterX, 0, carZ + 42);
        h.speed = 10.0;
        h.mesh.visible = true;
        h.active = true;
      } else if (h.id === 'traffic_ahead_suv') {
        h.mesh.position.set(CONFIG.LANES.leftCenterX, 0, carZ + 82);
        h.speed = 11.5;
        h.mesh.visible = true;
        h.active = true;
      } else if (h.id === 'traffic_oncoming_sedan') {
        h.mesh.position.set(CONFIG.LANES.rightCenterX, 0, carZ + 78);
        h.speed = -12.5;
      } else if (h.id === 'pedestrian_crossing_1') {
        h.mesh.position.set(4.2, 0, carZ + 72);
        h.mesh.position.y = 0;
      } else {
        h.mesh.position.z = carZ + 95;
      }
      h.prevPosition.copy(h.mesh.position);
      h.velocity.x = 0;
      h.velocity.z = h.speed;
      resetHazardAttemptState(h);
    }
  }
}

export function resetHazards(carZ = 0) {
  simTimeMs = 0;
  collisionsCount = 0;
  hazardsAvoidedCount = 0;
  lastAnyCollisionSimMs = -Infinity;
  spawnedForScenarioKey = null;
  scenarioHazardActivated = false;
  hideAllScenarioHazards();

  const leftLane = CONFIG.LANES.leftCenterX;
  const rightLane = CONFIG.LANES.rightCenterX;

  physicalHazards.forEach((h) => {
    if (!h.mesh) return;
    if (h.isScenarioHazard) {
      h.mesh.visible = false;
      h.active = false;
      h.collided = false;
      h.inContact = false;
      return;
    }

    if (h.id === 'traffic_lead_sedan') {
      h.mesh.position.set(leftLane, 0, carZ + 32);
      h.speed = 10.0;
      h.mesh.visible = true;
    } else if (h.id === 'traffic_oncoming_sedan') {
      h.mesh.position.set(rightLane, 0, carZ + 88);
      h.speed = -12.5;
    } else if (h.id === 'traffic_ahead_suv') {
      h.mesh.position.set(leftLane, 0, carZ + 84);
      h.speed = 11.5;
    } else if (h.id === 'pedestrian_crossing_1') {
      h.mesh.position.set(4.2, 0, carZ + 68);
      h.mesh.position.y = 0;
    } else if (h.id === 'construction_cones') {
      h.mesh.position.set(leftLane, 0, carZ + 128);
    } else if (h.id === 'construction_barrier') {
      h.mesh.position.set(rightLane, 0, carZ + 165);
    }

    h.prevPosition.copy(h.mesh.position);
    h.velocity.x = 0;
    h.velocity.z = h.speed;
    resetHazardAttemptState(h);
  });
}

function lerp(start, end, amt) {
  return start + (end - start) * amt;
}
