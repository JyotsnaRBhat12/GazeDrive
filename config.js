// GazeDrive Configuration & Constants

export const CONFIG = {
  // Coordinate System Convention (Indian Left-Hand Traffic, looking down +Z with +Y up):
  //   Forward: +Z | Left: +X (screen left) | Right: -X (screen right)
  //   Player travel lane center: +2.2 m | Oncoming lane center: -2.2 m
  LANES: {
    leftCenterX: 2.2,       // Player travel lane (Indian LHT)
    rightCenterX: -2.2,     // Oncoming / overtaking lane
    halfRoadWidth: 4.4,     // Road edges at x = ±4.4 m
    leftCurbX: 4.4,
    rightCurbX: -4.4,
    wrongSideThresholdX: -0.45,
  },

  // Shared Player Vehicle Dimensions (meters) used by car, hazards, collision, and rules
  VEHICLE_DIMS: {
    width: 1.46,
    height: 1.15,
    length: 3.60,
    halfWidth: 0.73,
    halfHeight: 0.575,
    halfLength: 1.80,
    frontBumperOffsetZ: 1.80,
    rearBumperOffsetZ: -1.80,
  },

  // Shared Physics, Collision, & Practical Assessment Thresholds
  PHYSICS: {
    maxSubstepDt: 0.01,            // Max physics substep (100 Hz) to prevent tunneling
    collisionPaddingM: 0.02,       // Separation buffer after penetration resolution
    collisionRestitution: 0.12,    // Speed retained along impact axis on collision
    safeFollowingGapM: 4.0,        // Minimum safe bumper-to-bumper gap behind lead vehicle
    tailgatingWarnGapM: 6.0,       // Gap below which tailgating warning triggers at speed
    brakeDecelThresholdMs2: 2.5,   // Minimum actual deceleration (m/s^2) to confirm braking response
    swerveMinDisplacementM: 1.1,   // Minimum lateral shift (m) to validate an evasive lane change
    stoppingBufferM: 1.5,          // Required buffer before pedestrian/obstacle crossing line
    reactionGraceMs: 250,          // Allowed brief ramp-up window after input before judging decel
    minSafeLateralClearanceM: 0.35,// Minimum side gap between vehicle edges during pass
    nominalBrakeDecelMs2: 18.0,    // Conservative effective braking capability for stopping-dist calc
  },

  // Car Physics & Dimensions (Tunable dynamically via UI sliders)
  CAR: {
    maxSpeed: 33.33, // ~120 km/h in m/s (1 m/s = 3.6 km/h)
    acceleration: 14.0, // m/s^2
    braking: 22.0, // m/s^2
    handbrake: 30.0, // m/s^2
    drag: 0.14, // Natural rolling resistance & coasting decay factor (allows reaching full 120 km/h)
    steerSpeed: 3.8, // Horizontal turn speed factor
    steerReturnSpeed: 6.0, // Speed at which steering centers
    maxSteerAngle: 0.38, // Visual front wheel turn angle in radians
    roadBoundsX: 3.55, // Car X limit to stay within road/sidewalk bounds (4.4 - 0.73 = 3.67)
    pitchSensitivity: 0.035, // Body pitch intensity on accel/brake
    rollSensitivity: 0.045, // Body roll intensity on turning
  },

  // Simulation playback speed multiplier (1.0x, 1.5x, 2.0x)
  simSpeedMultiplier: 1.0,

  // Road & Environment Geometry
  ROAD: {
    segmentLength: 40,
    numSegments: 14,
    totalWidth: 8.8,
    laneWidth: 4.4,
    sidewalkWidth: 3.0,
    dashLength: 4.0,
    dashGap: 4.0,
  },

  // Camera Settings (Wide-Angle Windshield Dashcam Framing)
  CAMERA: {
    chaseOffset: { x: 0, y: 2.0, z: -5.4 },
    chaseLookAtOffset: { x: 0, y: 0.85, z: 10.0 },
    driverOffset: { x: -0.18, y: 1.38, z: 0.42 },
    driverLookAtOffset: { x: -0.08, y: 1.24, z: 46.0 },
    lerpFactorPosition: 0.14,
    lerpFactorLookAt: 0.22,
    fov: 64,
  },

  // Urban Indian City Avenue Environment Palette
  COLORS: {
    sky: 0x8eaec5, // Warm hazy city sky
    fog: 0xd2c6b4, // Golden dust haze
    hemiSky: 0xd8e4f0,
    hemiGround: 0x4a4235,
    sunLight: 0xfff2dc, // Warm tropical sunlight

    road: 0x242830, // Worn city asphalt
    roadMarkings: 0xffffff,
    centerDashes: 0xffca28, // Yellow lane dashes
    markerPosts: 0xffca28,
    sidewalk: 0xbeb6a8, // Paved concrete paver slabs
    grass: 0x4a4742, // Urban foundation ground

    carBody: 0x0066cc,
    carCabin: 0x1a233a,
    carTrim: 0x111115,
    carHeadlights: 0xffffd0,
    carBrakeLightsNormal: 0x660000,
    carBrakeLightsActive: 0xff0000,
    carWheels: 0x1a1a1a,
    carRims: 0xd0d0d0,

    // Dynamic Traffic Cars Palette (Classic Red, White Lexus, Black Sedan, Silver Truck)
    trafficCars: [0xd32f2f, 0xffffff, 0x111115, 0x757575, 0x1565c0],

    buildings: [0x2c3e50, 0x34495e, 0x7f8c8d],
    treesTrunk: 0x4e3629,
    treesFoliage: [0x6b7a42, 0x586935, 0x4a592c],
    lampPosts: 0x333338,
    pedestrian: 0xffcc00,
  },

  // Manual 5-Speed + Reverse Transmission Specifications for Driving Test
  GEARS: {
    'R': { id: 'R', name: 'Reverse', maxKmh: -15, minKmh: -15, optimalKmh: [-15, 0], accelFactor: 0.7 },
    'N': { id: 'N', name: 'Neutral', maxKmh: 0, minKmh: 0, optimalKmh: [0, 0], accelFactor: 0.0 },
    '1': { id: '1', name: '1st Gear', maxKmh: 28, minKmh: 0, optimalKmh: [0, 22], accelFactor: 1.25 },
    '2': { id: '2', name: '2nd Gear', maxKmh: 52, minKmh: 12, optimalKmh: [18, 44], accelFactor: 1.05 },
    '3': { id: '3', name: '3rd Gear', maxKmh: 76, minKmh: 28, optimalKmh: [38, 68], accelFactor: 0.88 },
    '4': { id: '4', name: '4th Gear', maxKmh: 102, minKmh: 46, optimalKmh: [58, 92], accelFactor: 0.75 },
    '5': { id: '5', name: '5th Gear', maxKmh: 135, minKmh: 65, optimalKmh: [80, 125], accelFactor: 0.62 },
  },

  // Visual Overlays Configuration
  OVERLAYS: {
    showObstacleBoxes: false, // Default false: evaluation runs in background without showing visible boxes around obstacles on screen
  },
};

export const TELEMETRY_FIELDS = {
  timestamp: "timestamp_ms",
  frameIndex: "frame_idx",
  posX: "car_pos_x",
  posZ: "car_pos_z",
  speedKmh: "speed_kmh",
  speedMs: "speed_ms",
  steering: "steer_input",
  throttle: "throttle_input",
  brake: "brake_input",
  seatbelt: "seatbelt_fastened",
  currentGear: "current_gear",
  engineRpm: "engine_rpm",
  cameraMode: "camera_mode",
};

export const gaze = {
  x: 0,
  y: 0,
  valid: false,
};

