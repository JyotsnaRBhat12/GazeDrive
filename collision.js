// GazeDrive Unified Collision Geometry & Swept-AABB Physics Module
// Pure mathematical module (no DOM dependency) usable in both Three.js browser runtime and Node.js tests.

/**
 * Default physical dimensions (width X, height Y, length Z) in meters by hazard type.
 */
export const HAZARD_DIMENSIONS = {
  vehicle: { width: 1.52, height: 1.15, length: 3.70 },
  pedestrian: { width: 0.65, height: 1.65, length: 0.55 },
  cyclist: { width: 0.70, height: 1.55, length: 1.75 },
  motorcycle: { width: 0.85, height: 1.35, length: 2.15 },
  cones: { width: 1.65, height: 0.75, length: 0.90 },
  barrier: { width: 2.15, height: 0.95, length: 0.65 },
  obstacle: { width: 1.60, height: 0.95, length: 1.00 },
};

/**
 * Returns default dimensions for a hazard type / id.
 */
export function getHazardDimensions(type, id = '') {
  const lowerId = (id || '').toLowerCase();
  const lowerType = (type || '').toLowerCase();

  if (lowerId.includes('barrier')) return { ...HAZARD_DIMENSIONS.barrier };
  if (lowerId.includes('cone')) return { ...HAZARD_DIMENSIONS.cones };
  if (lowerType.includes('pedestrian') || lowerType === 'person') return { ...HAZARD_DIMENSIONS.pedestrian };
  if (lowerType.includes('cyclist') || lowerType === 'bicycle') return { ...HAZARD_DIMENSIONS.cyclist };
  if (lowerType.includes('motorcycle') || lowerType === 'motorbike') return { ...HAZARD_DIMENSIONS.motorcycle };
  if (lowerType.includes('obstacle')) return { ...HAZARD_DIMENSIONS.obstacle };
  return { ...HAZARD_DIMENSIONS.vehicle };
}

/**
 * Builds an axis-aligned bounding box (compatible with THREE.Box3 min/max layout) from center pos & dims.
 * Grounded objects sit on y = 0..height.
 */
export function computeAABB(pos, dims) {
  const hw = dims.width * 0.5;
  const hl = dims.length * 0.5;
  return {
    minX: pos.x - hw,
    maxX: pos.x + hw,
    minY: pos.y || 0,
    maxY: (pos.y || 0) + (dims.height || 1.0),
    minZ: pos.z - hl,
    maxZ: pos.z + hl,
  };
}

/**
 * Checks strict static overlap between two AABBs.
 */
export function aabbIntersects(a, b) {
  return (
    a.minX < b.maxX &&
    a.maxX > b.minX &&
    a.minZ < b.maxZ &&
    a.maxZ > b.minZ
  );
}

/**
 * Swept AABB intersection test using relative motion (slab method in XZ plane).
 * Prevents high-speed tunneling between frames without relying on frame rate.
 *
 * Returns null if no collision occurs during [0, 1], or:
 * { toi, normalX, normalZ, penetrationX, penetrationZ, safeX, safeZ, isOverlap }
 */
export function sweptAABBTest(
  playerPrev,
  playerCurr,
  playerDims,
  hazPrev,
  hazCurr,
  hazDims,
  padding = 0.02
) {
  const sumHalfX = (playerDims.width + hazDims.width) * 0.5;
  const sumHalfZ = (playerDims.length + hazDims.length) * 0.5;

  // Relative start position (player minus hazard) at t = 0
  const startDX = playerPrev.x - hazPrev.x;
  const startDZ = playerPrev.z - hazPrev.z;

  // Relative end position at t = 1
  const endDX = playerCurr.x - hazCurr.x;
  const endDZ = playerCurr.z - hazCurr.z;

  // Relative displacement over this step
  const relVX = endDX - startDX;
  const relVZ = endDZ - startDZ;

  // 1. Check if already overlapping at start (t = 0)
  const overlapStartX = sumHalfX - Math.abs(startDX);
  const overlapStartZ = sumHalfZ - Math.abs(startDZ);
  if (overlapStartX > 0 && overlapStartZ > 0) {
    let normalX = 0;
    let normalZ = 0;
    let safeX = playerCurr.x;
    let safeZ = playerCurr.z;

    if (overlapStartX < overlapStartZ) {
      normalX = startDX >= 0 ? 1 : -1;
      safeX = hazCurr.x + normalX * (sumHalfX + padding);
    } else {
      normalZ = startDZ >= 0 ? 1 : -1;
      safeZ = hazCurr.z + normalZ * (sumHalfZ + padding);
    }

    return {
      toi: 0,
      normalX,
      normalZ,
      penetrationX: overlapStartX,
      penetrationZ: overlapStartZ,
      safeX,
      safeZ,
      isOverlap: true,
    };
  }

  // 2. Swept slab test in XZ for relative motion against expanded Minkowski box [-sumHalf, +sumHalf]
  let xEntry = -Infinity;
  let xExit = Infinity;
  if (Math.abs(relVX) < 1e-8) {
    if (Math.abs(startDX) >= sumHalfX) {
      // No motion in X and outside X slab -> cannot collide
      return null;
    }
  } else {
    const invVX = 1.0 / relVX;
    const t1 = (-sumHalfX - startDX) * invVX;
    const t2 = (sumHalfX - startDX) * invVX;
    xEntry = Math.min(t1, t2);
    xExit = Math.max(t1, t2);
  }

  let zEntry = -Infinity;
  let zExit = Infinity;
  if (Math.abs(relVZ) < 1e-8) {
    if (Math.abs(startDZ) >= sumHalfZ) {
      return null;
    }
  } else {
    const invVZ = 1.0 / relVZ;
    const t1 = (-sumHalfZ - startDZ) * invVZ;
    const t2 = (sumHalfZ - startDZ) * invVZ;
    zEntry = Math.min(t1, t2);
    zExit = Math.max(t1, t2);
  }

  const entryTime = Math.max(xEntry, zEntry);
  const exitTime = Math.min(xExit, zExit);

  if (entryTime > exitTime || entryTime > 1.0 || exitTime < 0.0 || entryTime < 0.0) {
    return null;
  }

  // Contact normal points from hazard toward player
  let normalX = 0;
  let normalZ = 0;
  if (xEntry > zEntry) {
    normalX = relVX > 0 ? -1 : 1;
  } else {
    normalZ = relVZ > 0 ? -1 : 1;
  }

  // Compute safe contact position relative to hazard's CURRENT position
  let safeX = playerCurr.x;
  let safeZ = playerCurr.z;
  if (normalX !== 0) {
    safeX = hazCurr.x + normalX * (sumHalfX + padding);
  } else {
    safeZ = hazCurr.z + normalZ * (sumHalfZ + padding);
  }

  const overlapEndX = Math.max(0, sumHalfX - Math.abs(endDX));
  const overlapEndZ = Math.max(0, sumHalfZ - Math.abs(endDZ));

  return {
    toi: Math.max(0, Math.min(1, entryTime)),
    normalX,
    normalZ,
    penetrationX: overlapEndX,
    penetrationZ: overlapEndZ,
    safeX,
    safeZ,
    isOverlap: false,
  };
}

/**
 * Calculates minimum lateral clearance between player and hazard edges (negative if overlapping in X).
 */
export function computeLateralClearance(playerPos, playerDims, hazPos, hazDims) {
  return Math.abs(playerPos.x - hazPos.x) - (playerDims.width + hazDims.width) * 0.5;
}

/**
 * Calculates bumper-to-bumper longitudinal gap (positive when hazard is strictly ahead of player).
 */
export function computeLongitudinalGap(playerPos, playerDims, hazPos, hazDims) {
  const playerFront = playerPos.z + playerDims.length * 0.5;
  const hazRear = hazPos.z - hazDims.length * 0.5;
  return hazRear - playerFront;
}

/**
 * Calculates physical stopping distance: reaction distance + braking distance (v^2 / 2a).
 */
export function computeStoppingDistance(speedMs, decelMs2 = 18.0, reactionTimeSec = 0) {
  const v = Math.max(0, speedMs);
  const a = Math.max(1.0, decelMs2);
  const reactionDist = v * Math.max(0, reactionTimeSec);
  const brakingDist = (v * v) / (2 * a);
  return reactionDist + brakingDist;
}

/**
 * Calculates Time-To-Collision (TTC) in seconds given bumper gap and closing velocity (m/s).
 * Returns Infinity if not closing.
 */
export function computeTimeToCollision(gapM, closingSpeedMs) {
  if (closingSpeedMs <= 0.1) return Infinity;
  if (gapM <= 0) return 0;
  return gapM / closingSpeedMs;
}
