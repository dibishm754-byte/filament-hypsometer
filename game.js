(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const W = canvas.width;
  const H = canvas.height;

  // UI elements
  const levelBadgeEl = document.getElementById("levelBadge");
  const levelTitleEl = document.getElementById("levelTitle");
  const phaseSubtitleEl = document.getElementById("phaseSubtitle");
  const phase1Btn = document.getElementById("phase1Btn");
  const phase2Btn = document.getElementById("phase2Btn");
  const phase3Btn = document.getElementById("phase3Btn");
  const phase4Btn = document.getElementById("phase4Btn");
  const phase5Btn = document.getElementById("phase5Btn");
  const phase6Btn = document.getElementById("phase6Btn");
  const phase7Btn = document.getElementById("phase7Btn");
  const phase8Btn = document.getElementById("phase8Btn");
  const phase9Btn = document.getElementById("phase9Btn");
  const phase10Btn = document.getElementById("phase10Btn");
  const phase11Btn = document.getElementById("phase11Btn");
  const phase12Btn = document.getElementById("phase12Btn");
  const phase13Btn = document.getElementById("phase13Btn");
  const phase14Btn = document.getElementById("phase14Btn");
  const phase15Btn = document.getElementById("phase15Btn");
  const phase16Btn = document.getElementById("phase16Btn");
  const phase17Btn = document.getElementById("phase17Btn");
  const phase18Btn = document.getElementById("phase18Btn");
  const phase19Btn = document.getElementById("phase19Btn");
  const phase20Btn = document.getElementById("phase20Btn");
  const phase21Btn = document.getElementById("phase21Btn");
  const phase22Btn = document.getElementById("phase22Btn");
  const phase23Btn = document.getElementById("phase23Btn");
  const phase24Btn = document.getElementById("phase24Btn");
  const phase25Btn = document.getElementById("phase25Btn");
  const sparkCountEl = document.getElementById("sparkCount");
  const timerEl = document.getElementById("timer");
  const resetBtn = document.getElementById("resetBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const nextPhaseBtn = document.getElementById("nextPhaseBtn");
  const winOverlay = document.getElementById("winOverlay");
  const winBadgeEl = document.getElementById("winBadge");
  const winTitleEl = document.getElementById("winTitle");
  const winDescEl = document.getElementById("winDesc");
  const finalTimeEl = document.getElementById("finalTime");
  const finalSparksEl = document.getElementById("finalSparks");
  const finalJumpsEl = document.getElementById("finalJumps");
  const objectivesEl = document.getElementById("objectives");

  // Physics constants
  const GRAVITY = 1650;
  const MOVE_ACCEL = 2200;
  const AIR_ACCEL = 1500;
  const MAX_SPEED = 290;
  const FRICTION = 0.82;
  const AIR_DRAG = 0.94;
  const JUMP_VEL = -590;
  const COYOTE_TIME = 0.12;
  const JUMP_BUFFER = 0.12;

  // Phase definitions
  const PHASES = {
    1: {
      subtitle: "Phase 1 · Basic Movement & Jumping",
      spawn: { x: 80, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 320, h: 80, label: "START PAD" },
        { x: 375, y: 410, w: 150, h: 24, label: "BENCH A" },
        { x: 565, y: 345, w: 135, h: 24, label: "BENCH B" },
        { x: 430, y: 270, w: 110, h: 20, label: "STEP" },
        { x: 740, y: 300, w: 220, h: 240, label: "GOAL BAY" },
      ],
      beacon: { x: 850, y: 238, r: 22 },
      sparks: [
        { x: 240, y: 420 },
        { x: 450, y: 365 },
        { x: 632, y: 300 },
        { x: 485, y: 225 },
        { x: 790, y: 258 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      winBadge: "PHASE 1 COMPLETE",
      winTitle: "Calibration Successful!",
      winDesc: "You mastered basic movement and jumping in the Beginner Laboratory.",
      hints: [
        { text: "A / D  to move", x: 160, y: 442 },
        { text: "SPACE  to jump", x: 345, y: 378 },
      ],
    },
    2: {
      subtitle: "Phase 2 · Activate the First Tungsten Filament",
      spawn: { x: 60, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 260, h: 80, label: "POWER BAY" },
        { x: 310, y: 410, w: 150, h: 24, label: "RELAY A" },
        { x: 140, y: 320, w: 150, h: 22, label: "CELL RACK" },
        { x: 360, y: 255, w: 140, h: 22, label: "SWITCH DECK" },
        { x: 560, y: 340, w: 160, h: 24, label: "CONDUIT BRIDGE" },
        { x: 760, y: 290, w: 200, h: 250, label: "FILAMENT CHAMBER" },
      ],
      beacon: { x: 860, y: 224, r: 26 },
      sparks: [
        { x: 385, y: 368 },
        { x: 215, y: 278 },
        { x: 430, y: 212 },
        { x: 640, y: 298 },
        { x: 795, y: 246 },
      ],
      powerCell: { x: 215, y: 290 },
      switchObj: { x: 430, y: 255, w: 26, h: 36 },
      conduit: [
        { x: 430, y: 255 },
        { x: 430, y: 310 },
        { x: 640, y: 310 },
        { x: 640, y: 290 },
        { x: 860, y: 290 },
        { x: 860, y: 252 },
      ],
      tubes: [],
      winBadge: "PHASE 2 COMPLETE",
      winTitle: "Tungsten Filament Active!",
      winDesc: "You powered the circuit and ignited the lab's first tungsten filament.",
      hints: [
        { text: "1. Grab Power Cell", x: 215, y: 248 },
        { text: "2. Press E at Switch", x: 430, y: 184 },
      ],
    },
    3: {
      subtitle: "Phase 3 · Learn the Barometric Tubes",
      spawn: { x: 60, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 300, h: 80, label: "BASE MANIFOLD" },
        { x: 340, y: 310, w: 240, h: 24, label: "MID DECK" },
        { x: 640, y: 185, w: 320, h: 355, label: "UPPER OBSERVATORY" },
      ],
      beacon: { x: 860, y: 118, r: 24 },
      sparks: [
        { x: 255, y: 390 },
        { x: 255, y: 280 },
        { x: 460, y: 265 },
        { x: 590, y: 215 },
        { x: 750, y: 142 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 225, y: 215, w: 60, h: 245, valveX: 165, valveY: 460, active: false, lift: 760 },
        { id: 2, x: 560, y: 120, w: 60, h: 245, valveX: 485, valveY: 310, active: false, lift: 790 },
      ],
      winBadge: "PHASE 3 COMPLETE",
      winTitle: "Barometric Mastery!",
      winDesc: "You pressurized the barometric tubes and rode the air columns to the observatory.",
      hints: [
        { text: "Press E at Valve", x: 165, y: 392 },
        { text: "Jump into Tube", x: 255, y: 196 },
      ],
    },
    4: {
      subtitle: "Phase 4 · First Elevation Measurement Point",
      spawn: { x: 55, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 280, h: 80, label: "BASE CAMP (0m)" },
        { x: 330, y: 395, w: 150, h: 22, label: "LOWER RIDGE" },
        { x: 120, y: 310, w: 140, h: 22, label: "CELL SHELF" },
        { x: 520, y: 330, w: 160, h: 24, label: "VALVE DECK" },
        { x: 700, y: 160, w: 260, h: 380, label: "ELEVATION PT 1" },
      ],
      beacon: { x: 855, y: 96, r: 24 },
      sparks: [
        { x: 190, y: 268 },
        { x: 405, y: 352 },
        { x: 600, y: 286 },
        { x: 650, y: 175 },
        { x: 770, y: 118 },
      ],
      powerCell: { x: 190, y: 280 },
      switchObj: { x: 405, y: 395, w: 26, h: 36 },
      conduit: [
        { x: 405, y: 395 },
        { x: 405, y: 430 },
        { x: 855, y: 430 },
        { x: 855, y: 122 },
      ],
      tubes: [
        { id: 1, x: 622, y: 95, w: 58, h: 235, valveX: 560, valveY: 330, active: false, lift: 810 },
      ],
      winBadge: "LEVEL 1 COMPLETE",
      winTitle: "Elevation Measured!",
      winDesc: "You reached the first elevation measurement point and completed The Beginner Laboratory.",
      hints: [
        { text: "1. Cell", x: 190, y: 238 },
        { text: "2. Switch (E)", x: 405, y: 330 },
        { text: "3. Valve (E) → Climb!", x: 560, y: 265 },
      ],
    },
    5: {
      subtitle: "Phase 5 · Angled Bumper Launch",
      spawn: { x: 60, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 300, h: 80, label: "LAUNCH BAY" },
        { x: 430, y: 340, w: 170, h: 24, label: "MID LEDGE" },
        { x: 710, y: 185, w: 250, h: 355, label: "HIGH PLATFORM" },
      ],
      beacon: { x: 855, y: 120, r: 24 },
      sparks: [
        { x: 305, y: 350 },
        { x: 375, y: 270 },
        { x: 515, y: 295 },
        { x: 625, y: 185 },
        { x: 760, y: 140 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 245, y: 448, r: 30, angle: -0.65, launchVx: 360, launchVy: -690, cooldown: 0, hitAnim: 0 },
        { x: 550, y: 328, r: 30, angle: -0.6, launchVx: 330, launchVy: -720, cooldown: 0, hitAnim: 0 },
      ],
      winBadge: "PHASE 5 COMPLETE",
      winTitle: "High Platform Reached!",
      winDesc: "You used the angled bumpers to launch onto the high platform.",
      hints: [
        { text: "Step onto Angled Bumper", x: 245, y: 398 },
        { text: "Chain the 2nd Bumper!", x: 550, y: 278 },
      ],
    },
    6: {
      subtitle: "Phase 6 · First Laboratory Measurement Test",
      spawn: { x: 50, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 270, h: 80, label: "TEST START" },
        { x: 80, y: 335, w: 130, h: 22, label: "CELL RACK" },
        { x: 320, y: 405, w: 150, h: 22, label: "SWITCH PAD" },
        { x: 525, y: 325, w: 150, h: 24, label: "VALVE DECK" },
        { x: 705, y: 155, w: 255, h: 385, label: "TEST TERMINAL" },
      ],
      beacon: { x: 860, y: 92, r: 24 },
      sparks: [
        { x: 145, y: 292 },
        { x: 395, y: 362 },
        { x: 505, y: 270 },
        { x: 645, y: 175 },
        { x: 775, y: 112 },
      ],
      powerCell: { x: 145, y: 305 },
      switchObj: { x: 395, y: 405, w: 26, h: 36 },
      conduit: [
        { x: 395, y: 405 },
        { x: 395, y: 440 },
        { x: 860, y: 440 },
        { x: 860, y: 118 },
      ],
      tubes: [
        { id: 1, x: 618, y: 92, w: 56, h: 233, valveX: 558, valveY: 325, active: false, lift: 820 },
      ],
      bumpers: [
        { x: 445, y: 393, r: 28, angle: -0.62, launchVx: 270, launchVy: -610, cooldown: 0, hitAnim: 0 },
      ],
      winBadge: "LAB TEST PASSED",
      winTitle: "Beginner Lab Complete!",
      winDesc: "You passed the first laboratory measurement test using every filament hypsometer tool.",
      hints: [
        { text: "1. Cell", x: 145, y: 262 },
        { text: "2. Switch (E)", x: 395, y: 342 },
        { text: "3. Bumper → Valve (E)", x: 558, y: 262 },
      ],
    },
    7: {
      levelBadge: "LEVEL 2",
      levelTitle: "The Bounce Laboratory",
      subtitle: "Phase 7 · Angled Bumper Walls",
      spawn: { x: 80, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 320, h: 80, label: "BOUNCE ENTRY" },
        { x: 640, y: 170, w: 320, h: 370, label: "WALL SUMMIT" },
      ],
      beacon: { x: 830, y: 106, r: 24 },
      sparks: [
        { x: 365, y: 385 },
        { x: 510, y: 315 },
        { x: 375, y: 245 },
        { x: 525, y: 185 },
        { x: 720, y: 128 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 280, y: 448, r: 28, angle: -0.62, launchVx: 360, launchVy: -630, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [
        { x: 540, y: 250, w: 22, h: 160, launchVx: -340, launchVy: -640, dir: -1, cooldown: 0, hitAnim: 0 },
        { x: 315, y: 160, w: 22, h: 170, launchVx: 380, launchVy: -650, dir: 1, cooldown: 0, hitAnim: 0 },
      ],
      winBadge: "PHASE 7 COMPLETE",
      winTitle: "Wall Bounce Mastered!",
      winDesc: "You ricocheted off the angled bumper walls to reach the Bounce Lab summit.",
      hints: [
        { text: "Hit the Bumper →", x: 250, y: 396 },
        { text: "← Bounce Back!", x: 475, y: 238 },
        { text: "Launch Up! →", x: 390, y: 146 },
      ],
    },
    8: {
      levelBadge: "LEVEL 2",
      levelTitle: "The Bounce Laboratory",
      subtitle: "Phase 8 · Bounce the Energy Ball into the Target",
      spawn: { x: 80, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 960, h: 80, label: "ENERGY RANGE" },
        { x: 640, y: 260, w: 260, h: 24, label: "TARGET DECK" },
      ],
      beacon: { x: 840, y: 196, r: 22 },
      sparks: [
        { x: 260, y: 410 },
        { x: 410, y: 350 },
        { x: 525, y: 245 },
        { x: 690, y: 215 },
        { x: 760, y: 215 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 410, y: 448, r: 30, angle: -0.58, launchVx: 360, launchVy: -660, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [
        { x: 910, y: 140, w: 22, h: 170, launchVx: -280, launchVy: -360, dir: -1, cooldown: 0, hitAnim: 0 },
      ],
      energyBall: { x: 210, y: 410, r: 16, vx: 0, vy: 0 },
      target: { x: 750, y: 212, r: 32 },
      winBadge: "PHASE 8 COMPLETE",
      winTitle: "Target Hit!",
      winDesc: "You bounced the glowing energy ball into the target ring!",
      hints: [
        { text: "Push Ball Right →", x: 210, y: 365 },
        { text: "Bumper Launches Ball ↑", x: 410, y: 396 },
      ],
    },
    9: {
      levelBadge: "LEVEL 2",
      levelTitle: "The Bounce Laboratory",
      subtitle: "Phase 9 · Cross Multiple Vertical Platforms",
      spawn: { x: 55, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 180, h: 80, label: "BASE" },
        { x: 225, y: 400, w: 95, h: 20, label: "TIER 1" },
        { x: 365, y: 335, w: 95, h: 20, label: "TIER 2" },
        { x: 505, y: 270, w: 95, h: 20, label: "TIER 3" },
        { x: 645, y: 205, w: 95, h: 20, label: "TIER 4" },
        { x: 785, y: 150, w: 175, h: 390, label: "APEX BAY" },
      ],
      beacon: { x: 875, y: 86, r: 24 },
      sparks: [
        { x: 272, y: 358 },
        { x: 412, y: 293 },
        { x: 552, y: 228 },
        { x: 692, y: 163 },
        { x: 820, y: 108 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 145, y: 448, r: 24, angle: -0.58, launchVx: 240, launchVy: -520, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      winBadge: "PHASE 9 COMPLETE",
      winTitle: "Apex Reached!",
      winDesc: "You crossed all vertical platforms to reach the Apex Bay.",
      hints: [
        { text: "Climb Tier 1 → Tier 4", x: 412, y: 245 },
      ],
    },
    10: {
      levelBadge: "LEVEL 2",
      levelTitle: "The Bounce Laboratory",
      subtitle: "Phase 10 · Avoid Overheating Glass Anodes",
      spawn: { x: 55, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 300, h: 80, label: "ENTRY DECK" },
        { x: 350, y: 390, w: 220, h: 24, label: "ANODE BRIDGE" },
        { x: 625, y: 305, w: 140, h: 24, label: "COOLING PAD" },
        { x: 800, y: 215, w: 160, h: 325, label: "SAFE ZONE" },
      ],
      beacon: { x: 880, y: 152, r: 24 },
      sparks: [
        { x: 245, y: 415 },
        { x: 460, y: 330 },
        { x: 695, y: 260 },
        { x: 750, y: 195 },
        { x: 830, y: 170 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 545, y: 378, r: 26, angle: -0.58, launchVx: 270, launchVy: -570, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 210, y: 424, w: 26, h: 36, offset: 0 },
        { x: 420, y: 354, w: 26, h: 36, offset: 1.4 },
        { x: 495, y: 354, w: 26, h: 36, offset: 2.8 },
        { x: 685, y: 269, w: 26, h: 36, offset: 0.7 },
      ],
      winBadge: "PHASE 10 COMPLETE",
      winTitle: "Anodes Avoided!",
      winDesc: "You timed your movement past every overheating glass anode.",
      hints: [
        { text: "Red = Overheated! Time your jumps", x: 460, y: 308 },
      ],
    },
    11: {
      levelBadge: "LEVEL 2",
      levelTitle: "The Bounce Laboratory",
      subtitle: "Phase 11 · Activate Two Hypsometer Mechanisms",
      spawn: { x: 60, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 300, h: 80, label: "CONTROL BAY" },
        { x: 350, y: 380, w: 170, h: 24, label: "MECH A DECK" },
        { x: 140, y: 270, w: 150, h: 22, label: "MECH B DECK" },
        { x: 580, y: 310, w: 150, h: 24, label: "BRIDGE" },
        { x: 770, y: 185, w: 190, h: 355, label: "DUAL SUMMIT" },
      ],
      beacon: { x: 870, y: 122, r: 24 },
      sparks: [
        { x: 215, y: 225 },
        { x: 435, y: 335 },
        { x: 540, y: 260 },
        { x: 655, y: 265 },
        { x: 805, y: 142 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 260, y: 448, r: 26, angle: -0.62, launchVx: 240, launchVy: -620, cooldown: 0, hitAnim: 0 },
        { x: 695, y: 298, r: 26, angle: -0.58, launchVx: 260, launchVy: -620, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [],
      mechanisms: [
        { id: "H1", x: 435, y: 380, active: false },
        { id: "H2", x: 215, y: 270, active: false },
      ],
      winBadge: "PHASE 11 COMPLETE",
      winTitle: "Dual Hypsometers Online!",
      winDesc: "You activated both hypsometer mechanisms to power the Bounce Lab summit.",
      hints: [
        { text: "Activate H1 & H2 (E)", x: 435, y: 315 },
      ],
    },
    12: {
      levelBadge: "LEVEL 2",
      levelTitle: "The Bounce Laboratory",
      subtitle: "Phase 12 · Multi-Platform Elevation Puzzle",
      spawn: { x: 50, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "START (0m)" },
        { x: 270, y: 385, w: 150, h: 22, label: "LOWER DECK" },
        { x: 95, y: 275, w: 135, h: 22, label: "WEST NODE" },
        { x: 485, y: 305, w: 170, h: 24, label: "VALVE BRIDGE" },
        { x: 705, y: 155, w: 255, h: 385, label: "SUMMIT (107m)" },
      ],
      beacon: { x: 865, y: 92, r: 24 },
      sparks: [
        { x: 160, y: 232 },
        { x: 345, y: 340 },
        { x: 570, y: 260 },
        { x: 645, y: 175 },
        { x: 785, y: 112 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 618, y: 92, w: 56, h: 213, valveX: 545, valveY: 305, active: false, lift: 820 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 230, launchVy: -590, cooldown: 0, hitAnim: 0 },
        { x: 390, y: 373, r: 24, angle: -0.6, launchVx: 250, launchVy: -600, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 325, y: 349, w: 24, h: 36, offset: 0.8 },
      ],
      mechanisms: [
        { id: "H1", x: 162, y: 275, active: false },
        { id: "H2", x: 775, y: 155, active: false },
      ],
      winBadge: "LEVEL 2 COMPLETE",
      winTitle: "Bounce Lab Mastered!",
      winDesc: "You solved the multi-platform elevation puzzle and completed The Bounce Laboratory.",
      hints: [
        { text: "H1 West + H2 Summit → Beacon!", x: 485, y: 220 },
      ],
    },
    13: {
      levelBadge: "LEVEL 3",
      levelTitle: "The Overheating Laboratory",
      subtitle: "Phase 13 · Moving Platforms",
      spawn: { x: 55, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 200, h: 80, label: "THERMAL ENTRY" },
        { x: 250, y: 390, w: 120, h: 20, label: "SHUTTLE A", moving: true, axis: "x", range: 85, speed: 1.5, phase: 0 },
        { x: 460, y: 300, w: 120, h: 20, label: "ELEVATOR B", moving: true, axis: "y", range: 70, speed: 1.35, phase: 1.2 },
        { x: 640, y: 225, w: 110, h: 20, label: "SHUTTLE C", moving: true, axis: "x", range: 60, speed: 1.8, phase: 2.1 },
        { x: 790, y: 175, w: 170, h: 365, label: "COOLING BAY" },
      ],
      beacon: { x: 875, y: 112, r: 24 },
      sparks: [
        { x: 310, y: 345 },
        { x: 520, y: 240 },
        { x: 695, y: 180 },
        { x: 815, y: 132 },
        { x: 875, y: 132 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [],
      bumperWalls: [],
      anodes: [
        { x: 145, y: 424, w: 24, h: 36, offset: 0.5 },
      ],
      mechanisms: [],
      winBadge: "PHASE 13 COMPLETE",
      winTitle: "Thermal Transit Complete!",
      winDesc: "You rode the moving platforms across the Overheating Laboratory.",
      hints: [
        { text: "Ride the Moving Shuttles →", x: 310, y: 325 },
      ],
    },
    14: {
      levelBadge: "LEVEL 3",
      levelTitle: "The Overheating Laboratory",
      subtitle: "Phase 14 · Avoid Dangerous Hot Glass Anodes",
      spawn: { x: 50, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 280, h: 80, label: "HEAT ZONE A" },
        { x: 320, y: 385, w: 240, h: 22, label: "ANODE DECK" },
        { x: 600, y: 300, w: 120, h: 20, label: "SHUTTLE", moving: true, axis: "y", range: 55, speed: 1.5, phase: 0.4 },
        { x: 760, y: 200, w: 200, h: 340, label: "COOLING EXIT" },
      ],
      beacon: { x: 870, y: 136, r: 24 },
      sparks: [
        { x: 220, y: 410 },
        { x: 400, y: 335 },
        { x: 510, y: 335 },
        { x: 660, y: 230 },
        { x: 810, y: 158 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [],
      bumperWalls: [],
      anodes: [
        { x: 185, y: 424, w: 26, h: 36, offset: 0 },
        { x: 370, y: 349, w: 26, h: 36, offset: 1.2 },
        { x: 445, y: 349, w: 26, h: 36, offset: 2.4 },
        { x: 515, y: 349, w: 26, h: 36, offset: 0.6 },
        { x: 800, y: 164, w: 26, h: 36, offset: 1.8 },
      ],
      mechanisms: [],
      winBadge: "PHASE 14 COMPLETE",
      winTitle: "Heat Gauntlet Cleared!",
      winDesc: "You dodged every dangerous hot glass anode in the Overheating Lab.",
      hints: [
        { text: "Time jumps past glowing red anodes!", x: 440, y: 300 },
      ],
    },
    15: {
      levelBadge: "LEVEL 3",
      levelTitle: "The Overheating Laboratory",
      subtitle: "Phase 15 · Indirect Rebounds",
      spawn: { x: 60, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 280, h: 80, label: "REBOUND BASE" },
        { x: 420, y: 365, w: 120, h: 20, label: "MID CATCH" },
        { x: 660, y: 155, w: 300, h: 385, label: "HIGH SUMMIT" },
      ],
      beacon: { x: 860, y: 92, r: 24 },
      sparks: [
        { x: 350, y: 375 },
        { x: 525, y: 295 },
        { x: 365, y: 235 },
        { x: 530, y: 170 },
        { x: 750, y: 112 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 245, y: 448, r: 28, angle: -0.62, launchVx: 360, launchVy: -620, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [
        { x: 585, y: 235, w: 22, h: 165, launchVx: -345, launchVy: -650, dir: -1, cooldown: 0, hitAnim: 0 },
        { x: 295, y: 145, w: 22, h: 165, launchVx: 390, launchVy: -640, dir: 1, cooldown: 0, hitAnim: 0 },
      ],
      anodes: [
        { x: 468, y: 329, w: 24, h: 36, offset: 1.0 },
      ],
      mechanisms: [],
      winBadge: "PHASE 15 COMPLETE",
      winTitle: "Rebound Expert!",
      winDesc: "You chained indirect rebounds to reach the High Summit.",
      hints: [
        { text: "1. Bumper →", x: 245, y: 396 },
        { text: "← 2. Wall Rebound", x: 515, y: 222 },
        { text: "3. Upper Wall →", x: 380, y: 132 },
      ],
    },
    16: {
      levelBadge: "LEVEL 3",
      levelTitle: "The Overheating Laboratory",
      subtitle: "Phase 16 · Three-Point Elevation Puzzle",
      spawn: { x: 50, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "BASE (0m)" },
        { x: 270, y: 395, w: 140, h: 22, label: "PT 1 (23m)" },
        { x: 100, y: 270, w: 130, h: 22, label: "PT 2 (66m)" },
        { x: 470, y: 300, w: 150, h: 22, label: "SHUTTLE", moving: true, axis: "y", range: 35, speed: 1.2, phase: 0 },
        { x: 690, y: 165, w: 270, h: 375, label: "PT 3 (103m)" },
      ],
      beacon: { x: 870, y: 100, r: 24 },
      sparks: [
        { x: 165, y: 228 },
        { x: 340, y: 350 },
        { x: 545, y: 245 },
        { x: 645, y: 175 },
        { x: 790, y: 120 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 622, y: 95, w: 54, h: 205, valveX: 550, valveY: 300, active: false, lift: 830 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 225, launchVy: -600, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 370, y: 359, w: 24, h: 36, offset: 0.7 },
      ],
      mechanisms: [
        { id: "E1", x: 320, y: 395, active: false },
        { id: "E2", x: 165, y: 270, active: false },
        { id: "E3", x: 760, y: 165, active: false },
      ],
      winBadge: "PHASE 16 COMPLETE",
      winTitle: "Three-Point Puzzle Solved!",
      winDesc: "You measured and activated E1, E2, and E3 across the Overheating Laboratory.",
      hints: [
        { text: "Activate E1, E2 & E3 (E)!", x: 460, y: 215 },
      ],
    },
    17: {
      levelBadge: "LEVEL 3",
      levelTitle: "The Overheating Laboratory",
      subtitle: "Phase 17 · Multiple Boiling Barometric Tubes",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 260, h: 80, label: "BOILER BASE" },
        { x: 290, y: 340, w: 185, h: 24, label: "DECK 2" },
        { x: 515, y: 235, w: 185, h: 24, label: "DECK 3" },
        { x: 745, y: 145, w: 215, h: 395, label: "STEAM SUMMIT" },
      ],
      beacon: { x: 870, y: 84, r: 24 },
      sparks: [
        { x: 225, y: 365 },
        { x: 445, y: 260 },
        { x: 675, y: 160 },
        { x: 790, y: 105 },
        { x: 870, y: 105 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 198, y: 270, w: 52, h: 190, valveX: 142, valveY: 460, active: false, lift: 790 },
        { id: 2, x: 420, y: 170, w: 52, h: 170, valveX: 350, valveY: 340, active: false, lift: 810 },
        { id: 3, x: 648, y: 90, w: 52, h: 145, valveX: 575, valveY: 235, active: false, lift: 830 },
      ],
      bumpers: [],
      bumperWalls: [],
      anodes: [
        { x: 385, y: 304, w: 24, h: 36, offset: 0.9 },
      ],
      mechanisms: [],
      winBadge: "PHASE 17 COMPLETE",
      winTitle: "Boilers Controlled!",
      winDesc: "You managed all three boiling barometric tubes to reach the Steam Summit.",
      hints: [
        { text: "Pressurize Tubes 1 → 2 → 3 (E)", x: 350, y: 280 },
      ],
    },
    18: {
      levelBadge: "LEVEL 3",
      levelTitle: "The Overheating Laboratory",
      subtitle: "Phase 18 · Advanced Laboratory Challenge",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "START (0m)" },
        { x: 265, y: 390, w: 155, h: 22, label: "ANODE RUN" },
        { x: 90, y: 265, w: 135, h: 22, label: "WEST H1" },
        { x: 470, y: 300, w: 155, h: 22, label: "SHUTTLE", moving: true, axis: "y", range: 35, speed: 1.35, phase: 0.4 },
        { x: 690, y: 155, w: 270, h: 385, label: "FINAL LAB (107m)" },
      ],
      beacon: { x: 870, y: 92, r: 24 },
      sparks: [
        { x: 157, y: 220 },
        { x: 342, y: 345 },
        { x: 545, y: 240 },
        { x: 645, y: 170 },
        { x: 790, y: 112 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 622, y: 90, w: 54, h: 210, valveX: 548, valveY: 300, active: false, lift: 840 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 230, launchVy: -610, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 330, y: 354, w: 24, h: 36, offset: 0.2 },
        { x: 385, y: 354, w: 24, h: 36, offset: 1.8 },
      ],
      mechanisms: [
        { id: "H1", x: 157, y: 265, active: false },
        { id: "H2", x: 760, y: 155, active: false },
      ],
      winBadge: "LEVEL 3 COMPLETE",
      winTitle: "Laboratory Mastered!",
      winDesc: "You completed all 18 phases across the Beginner, Bounce, and Overheating Laboratories!",
      hints: [
        { text: "H1 + H2 + Tube → Final Beacon!", x: 460, y: 215 },
      ],
    },
    19: {
      levelBadge: "LEVEL 4",
      levelTitle: "The Master Hypsometer",
      subtitle: "Phase 19 · Complex Bumper Arrangements",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "MASTER ENTRY" },
        { x: 350, y: 390, w: 130, h: 20, label: "RELAY PAD" },
        { x: 700, y: 155, w: 260, h: 385, label: "MASTER DECK" },
      ],
      beacon: { x: 870, y: 92, r: 24 },
      sparks: [
        { x: 280, y: 360 },
        { x: 415, y: 320 },
        { x: 545, y: 255 },
        { x: 380, y: 190 },
        { x: 775, y: 112 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 185, y: 448, r: 26, angle: -0.62, launchVx: 320, launchVy: -610, cooldown: 0, hitAnim: 0 },
        { x: 440, y: 378, r: 26, angle: -0.58, launchVx: 340, launchVy: -640, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [
        { x: 615, y: 220, w: 22, h: 170, launchVx: -360, launchVy: -650, dir: -1, cooldown: 0, hitAnim: 0 },
        { x: 280, y: 130, w: 22, h: 165, launchVx: 420, launchVy: -640, dir: 1, cooldown: 0, hitAnim: 0 },
      ],
      anodes: [],
      mechanisms: [],
      winBadge: "PHASE 19 COMPLETE",
      winTitle: "Bumper Matrix Cleared!",
      winDesc: "You navigated the complex bumper arrangement of The Master Hypsometer.",
      hints: [
        { text: "Chain bumpers & walls to the summit!", x: 440, y: 135 },
      ],
    },
    20: {
      levelBadge: "LEVEL 4",
      levelTitle: "The Master Hypsometer",
      subtitle: "Phase 20 · Moving Platforms & Heated Obstacles",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 200, h: 80, label: "LAUNCH PAD" },
        { x: 245, y: 395, w: 120, h: 20, label: "SHUTTLE 1", moving: true, axis: "x", range: 55, speed: 1.5, phase: 0 },
        { x: 430, y: 325, w: 125, h: 22, label: "HEAT DECK" },
        { x: 600, y: 240, w: 120, h: 20, label: "ELEVATOR", moving: true, axis: "y", range: 60, speed: 1.4, phase: 1.1 },
        { x: 775, y: 170, w: 185, h: 370, label: "MASTER EXIT" },
      ],
      beacon: { x: 875, y: 106, r: 24 },
      sparks: [
        { x: 305, y: 350 },
        { x: 492, y: 270 },
        { x: 660, y: 170 },
        { x: 795, y: 128 },
        { x: 875, y: 128 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 165, y: 448, r: 24, angle: -0.6, launchVx: 240, launchVy: -520, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 460, y: 289, w: 24, h: 36, offset: 0.4 },
        { x: 515, y: 289, w: 24, h: 36, offset: 2.0 },
        { x: 810, y: 134, w: 24, h: 36, offset: 1.2 },
      ],
      mechanisms: [],
      winBadge: "PHASE 20 COMPLETE",
      winTitle: "Thermal Maze Cleared!",
      winDesc: "You navigated the moving platforms and heated obstacles of The Master Hypsometer.",
      hints: [
        { text: "Time jumps across moving shuttles & anodes!", x: 490, y: 238 },
      ],
    },
    21: {
      levelBadge: "LEVEL 4",
      levelTitle: "The Master Hypsometer",
      subtitle: "Phase 21 · Multiple Tungsten Filament Machines",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "CONTROL FLOOR" },
        { x: 270, y: 390, w: 150, h: 22, label: "MACHINE F1" },
        { x: 95, y: 270, w: 135, h: 22, label: "MACHINE F2" },
        { x: 475, y: 300, w: 155, h: 22, label: "SHUTTLE", moving: true, axis: "y", range: 30, speed: 1.2, phase: 0 },
        { x: 695, y: 165, w: 265, h: 375, label: "MACHINE F3" },
      ],
      beacon: { x: 870, y: 100, r: 24 },
      sparks: [
        { x: 162, y: 228 },
        { x: 345, y: 345 },
        { x: 550, y: 245 },
        { x: 650, y: 170 },
        { x: 780, y: 120 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 626, y: 95, w: 54, h: 205, valveX: 555, valveY: 300, active: false, lift: 830 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 225, launchVy: -600, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [],
      mechanisms: [
        { id: "F1", x: 345, y: 390, active: false },
        { id: "F2", x: 162, y: 270, active: false },
        { id: "F3", x: 765, y: 165, active: false },
      ],
      winBadge: "PHASE 21 COMPLETE",
      winTitle: "All Filaments Online!",
      winDesc: "You powered F1, F2, and F3 across The Master Hypsometer.",
      hints: [
        { text: "Activate F1, F2 & F3 (E)!", x: 460, y: 215 },
      ],
    },
    22: {
      levelBadge: "LEVEL 4",
      levelTitle: "The Master Hypsometer",
      subtitle: "Phase 22 · Vertical Shaft Challenge",
      spawn: { x: 80, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 300, h: 80, label: "SHAFT BASE" },
        { x: 350, y: 365, w: 110, h: 18, label: "REST" },
        { x: 640, y: 120, w: 320, h: 420, label: "SHAFT SUMMIT" },
      ],
      beacon: { x: 840, y: 60, r: 24 },
      sparks: [
        { x: 405, y: 325 },
        { x: 520, y: 255 },
        { x: 330, y: 190 },
        { x: 520, y: 135 },
        { x: 740, y: 80 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [],
      bumpers: [
        { x: 255, y: 448, r: 26, angle: -0.62, launchVx: 330, launchVy: -640, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [
        { x: 565, y: 250, w: 22, h: 155, launchVx: -345, launchVy: -660, dir: -1, cooldown: 0, hitAnim: 0 },
        { x: 280, y: 150, w: 22, h: 155, launchVx: 375, launchVy: -660, dir: 1, cooldown: 0, hitAnim: 0 },
        { x: 565, y: 65, w: 22, h: 145, launchVx: 350, launchVy: -380, dir: 1, cooldown: 0, hitAnim: 0 },
      ],
      anodes: [
        { x: 720, y: 84, w: 24, h: 36, offset: 0.6 },
      ],
      mechanisms: [],
      winBadge: "PHASE 22 COMPLETE",
      winTitle: "Vertical Shaft Conquered!",
      winDesc: "You ascended the difficult vertical shaft of The Master Hypsometer.",
      hints: [
        { text: "Chain 3 Wall Bounces ↑", x: 435, y: 112 },
      ],
    },
    23: {
      levelBadge: "LEVEL 4",
      levelTitle: "The Master Hypsometer",
      subtitle: "Phase 23 · Multi-Stage Elevation Measurement Puzzle",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "STAGE 0 (0m)" },
        { x: 265, y: 390, w: 145, h: 22, label: "STAGE 1 (24m)" },
        { x: 90, y: 265, w: 135, h: 22, label: "STAGE 2 (68m)" },
        { x: 465, y: 295, w: 160, h: 22, label: "SHUTTLE", moving: true, axis: "y", range: 30, speed: 1.25, phase: 0.3 },
        { x: 690, y: 150, w: 270, h: 390, label: "STAGE 3 (108m)" },
      ],
      beacon: { x: 870, y: 88, r: 24 },
      sparks: [
        { x: 157, y: 222 },
        { x: 337, y: 345 },
        { x: 545, y: 240 },
        { x: 645, y: 165 },
        { x: 785, y: 108 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 622, y: 85, w: 54, h: 210, valveX: 548, valveY: 295, active: false, lift: 850 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 230, launchVy: -610, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 380, y: 354, w: 24, h: 36, offset: 0.5 },
        { x: 810, y: 114, w: 24, h: 36, offset: 1.8 },
      ],
      mechanisms: [
        { id: "M1", x: 325, y: 390, active: false },
        { id: "M2", x: 157, y: 265, active: false },
        { id: "M3", x: 755, y: 150, active: false },
      ],
      winBadge: "PHASE 23 COMPLETE",
      winTitle: "Multi-Stage Measured!",
      winDesc: "You completed all three elevation measurement stages of The Master Hypsometer.",
      hints: [
        { text: "Activate M1, M2 & M3 (E)!", x: 460, y: 210 },
      ],
    },
    24: {
      levelBadge: "LEVEL 4",
      levelTitle: "The Master Hypsometer",
      subtitle: "Phase 24 · The Final Hypsometer Mechanism",
      spawn: { x: 45, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "ORIGIN (0m)" },
        { x: 265, y: 390, w: 145, h: 22, label: "SHUTTLE A", moving: true, axis: "x", range: 45, speed: 1.4, phase: 0 },
        { x: 470, y: 310, w: 155, h: 22, label: "VALVE DECK" },
        { x: 685, y: 150, w: 275, h: 390, label: "MASTER CORE (108m)" },
      ],
      beacon: { x: 875, y: 88, r: 26 },
      sparks: [
        { x: 335, y: 340 },
        { x: 545, y: 260 },
        { x: 645, y: 165 },
        { x: 760, y: 108 },
        { x: 825, y: 108 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 618, y: 85, w: 54, h: 225, valveX: 545, valveY: 310, active: false, lift: 860 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 250, launchVy: -550, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 495, y: 274, w: 24, h: 36, offset: 0.4 },
        { x: 795, y: 114, w: 24, h: 36, offset: 1.8 },
      ],
      mechanisms: [
        { id: "CORE", x: 745, y: 150, active: false },
      ],
      winBadge: "GAME COMPLETE",
      winTitle: "Master Hypsometer Activated!",
      winDesc: "Congratulations! You completed all 4 levels and 24 phases of Filament Hypsometer!",
      hints: [
        { text: "Activate CORE (E) → Final Beacon!", x: 745, y: 78 },
      ],
    },
    25: {
      levelBadge: "FINAL BOSS",
      levelTitle: "Central Laboratory Machine",
      subtitle: "Phase 25 · Restore the Machine & Escape",
      spawn: { x: 40, y: 412 },
      platforms: [
        { x: 0, y: 460, w: 220, h: 80, label: "REACTOR BASE (0m)" },
        { x: 265, y: 390, w: 145, h: 22, label: "COIL DECK" },
        { x: 85, y: 265, w: 140, h: 22, label: "WEST NODE" },
        { x: 465, y: 295, w: 160, h: 22, label: "SHUTTLE", moving: true, axis: "y", range: 30, speed: 1.35, phase: 0.2 },
        { x: 685, y: 145, w: 275, h: 395, label: "ESCAPE BAY (110m)" },
      ],
      beacon: { x: 880, y: 84, r: 26 },
      sparks: [
        { x: 155, y: 222 },
        { x: 337, y: 345 },
        { x: 545, y: 235 },
        { x: 645, y: 160 },
        { x: 795, y: 105 },
      ],
      powerCell: null,
      switchObj: null,
      conduit: [],
      tubes: [
        { id: 1, x: 620, y: 80, w: 54, h: 215, valveX: 548, valveY: 295, active: false, lift: 880 },
      ],
      bumpers: [
        { x: 185, y: 448, r: 24, angle: -0.62, launchVx: 235, launchVy: -615, cooldown: 0, hitAnim: 0 },
      ],
      bumperWalls: [],
      anodes: [
        { x: 385, y: 354, w: 24, h: 36, offset: 0.3 },
        { x: 815, y: 109, w: 24, h: 36, offset: 1.6 },
      ],
      mechanisms: [
        { id: "COIL", x: 325, y: 390, active: false },
        { id: "VALV", x: 155, y: 265, active: false },
        { id: "CORE", x: 750, y: 145, active: false },
      ],
      winBadge: "ESCAPED!",
      winTitle: "Central Machine Restored!",
      winDesc: "You defeated the Final Boss Puzzle, restored the Central Laboratory Machine, and escaped!",
      hints: [
        { text: "Restore COIL, VALV & CORE (E)!", x: 460, y: 205 },
      ],
    },
  };

  // State
  let currentPhase = 1;
  let phase = PHASES[1];
  let keys = {};
  let player, sparks, particles;
  let elapsed = 0;
  let jumps = 0;
  let movedLeft = false;
  let movedRight = false;
  let didJump = false;
  let hasCell = false;
  let filamentActive = false;
  let filamentGlow = 0;
  let tubes = [];
  let bumpers = [];
  let bumperWalls = [];
  let anodes = [];
  let mechanisms = [];
  let platforms = [];
  let usedBumper = false;
  let wallBounces = 0;
  let energyBall = null;
  let targetHit = false;
  let pressurizedAnyTube = false;
  let rodeTube = false;
  let won = false;
  let lastTime = 0;
  let statusFlash = "";
  let statusFlashTimer = 0;

  function loadPhase(num) {
    currentPhase = num;
    phase = PHASES[num];
    phase1Btn.classList.toggle("active", num === 1);
    phase2Btn.classList.toggle("active", num === 2);
    phase3Btn.classList.toggle("active", num === 3);
    phase4Btn.classList.toggle("active", num === 4);
    phase5Btn.classList.toggle("active", num === 5);
    phase6Btn.classList.toggle("active", num === 6);
    phase7Btn.classList.toggle("active", num === 7);
    phase8Btn.classList.toggle("active", num === 8);
    phase9Btn.classList.toggle("active", num === 9);
    phase10Btn.classList.toggle("active", num === 10);
    phase11Btn.classList.toggle("active", num === 11);
    phase12Btn.classList.toggle("active", num === 12);
    phase13Btn.classList.toggle("active", num === 13);
    phase14Btn.classList.toggle("active", num === 14);
    phase15Btn.classList.toggle("active", num === 15);
    phase16Btn.classList.toggle("active", num === 16);
    phase17Btn.classList.toggle("active", num === 17);
    phase18Btn.classList.toggle("active", num === 18);
    phase19Btn.classList.toggle("active", num === 19);
    phase20Btn.classList.toggle("active", num === 20);
    phase21Btn.classList.toggle("active", num === 21);
    phase22Btn.classList.toggle("active", num === 22);
    phase23Btn.classList.toggle("active", num === 23);
    phase24Btn.classList.toggle("active", num === 24);
    phase25Btn.classList.toggle("active", num === 25);
    levelBadgeEl.textContent = phase.levelBadge || "LEVEL 1";
    levelTitleEl.textContent = phase.levelTitle || "The Beginner Laboratory";
    phaseSubtitleEl.textContent = phase.subtitle;
    resetGame();
  }

  function resetGame() {
    player = {
      x: phase.spawn.x,
      y: phase.spawn.y,
      w: 30,
      h: 44,
      vx: 0,
      vy: 0,
      grounded: false,
      facing: 1,
      coyote: 0,
      jumpBuffer: 0,
      squash: 1,
    };
    sparks = phase.sparks.map((s, i) => ({
      x: s.x,
      y: s.y,
      collected: false,
      phase: i * 1.1,
    }));
    particles = [];
    elapsed = 0;
    jumps = 0;
    movedLeft = false;
    movedRight = false;
    didJump = false;
    hasCell = false;
    filamentActive = currentPhase === 1 || currentPhase === 3 || currentPhase === 5 || currentPhase === 7 || currentPhase === 8 || currentPhase === 9 || currentPhase === 10 || currentPhase === 13 || currentPhase === 14 || currentPhase === 15 || currentPhase === 17 || currentPhase === 19 || currentPhase === 20 || currentPhase === 22;
    filamentGlow = filamentActive ? 1 : 0;
    platforms = phase.platforms.map((p) => ({
      ...p,
      baseX: p.x,
      baseY: p.y,
      dx: 0,
      dy: 0,
    }));
    tubes = (phase.tubes || []).map((t) => ({ ...t, active: false }));
    bumpers = (phase.bumpers || []).map((b) => ({ ...b, cooldown: 0, hitAnim: 0 }));
    bumperWalls = (phase.bumperWalls || []).map((w) => ({ ...w, cooldown: 0, hitAnim: 0 }));
    anodes = (phase.anodes || []).map((a) => ({ ...a, heat: 0, hot: false, warn: false }));
    mechanisms = (phase.mechanisms || []).map((m) => ({ ...m, active: false }));
    energyBall = phase.energyBall ? { ...phase.energyBall } : null;
    targetHit = false;
    usedBumper = false;
    wallBounces = 0;
    pressurizedAnyTube = false;
    rodeTube = false;
    won = false;
    statusFlash = "";
    statusFlashTimer = 0;

    winOverlay.classList.add("hidden");
    renderObjectives();
    updateHUD();
  }

  function renderObjectives() {
    if (currentPhase === 1) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Move Left &amp; Right <kbd>A</kbd><kbd>D</kbd></span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Jump <kbd>Space</kbd> / <kbd>W</kbd></span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 2) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Collect the Power Cell</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Flip the Switch <kbd>E</kbd></span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Lit Tungsten Filament</span></div>
      `;
    } else {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Pressurize a Tube <kbd>E</kbd></span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Ride the Barometric Air Column</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Upper Beacon</span></div>
      `;
    } else if (currentPhase === 4) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Power the Filament (Cell + <kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Pressurize the Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach Elevation Point 1</span></div>
      `;
    } else if (currentPhase === 5) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Bounce off an Angled Bumper</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Land on the High Platform</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 6) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Activate Filament (Cell + <kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Bumper &amp; Pressurize Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Complete the Measurement Test</span></div>
      `;
    } else if (currentPhase === 7) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Bounce off 2 Bumper Walls</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the Wall Summit</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 8) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Strike the Energy Ball</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Bounce it into the Target Ring</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Complete Phase 8</span></div>
      `;
    } else if (currentPhase === 9) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Climb the Vertical Tiers</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the Apex Bay</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 10) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Avoid Overheated Red Anodes</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the Safe Zone</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 11) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Activate Mechanism H1 (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Activate Mechanism H2 (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Lit Beacon</span></div>
      `;
    } else if (currentPhase === 12) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Activate H1 &amp; H2 (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Pressurize the Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Complete Level 2</span></div>
      `;
    } else if (currentPhase === 13) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Board a Moving Platform</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Cross to the Cooling Bay</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 14) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Dodge the Hot Glass Anodes</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Ride the Vertical Shuttle</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Cooling Exit</span></div>
      `;
    } else if (currentPhase === 15) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Chain 2 Indirect Wall Rebounds</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the High Summit</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 16) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Activate E1 &amp; E2 (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Activate E3 at Summit (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Lit Beacon</span></div>
      `;
    } else if (currentPhase === 17) {
      const activeCount = tubes.filter((t) => t.active).length;
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Pressurize Tubes (${activeCount}/3)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the Steam Summit</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 18) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Activate H1 &amp; H2 (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Pressurize Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Complete Level 3</span></div>
      `;
    } else if (currentPhase === 19) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Use Bumpers &amp; 2 Bumper Walls</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the Master Deck</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 20) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Cross the Moving Shuttles</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Dodge the Heated Anodes</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Reach the Master Exit</span></div>
      `;
    } else if (currentPhase === 21) {
      const doneCount = mechanisms.filter((m) => m.active).length;
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Activate Filaments (${doneCount}/3)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Pressurize Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Lit Beacon</span></div>
      `;
    } else if (currentPhase === 22) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Chain Wall Bounces (${Math.min(3, wallBounces)}/3)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Reach the Shaft Summit</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Filament Beacon</span></div>
      `;
    } else if (currentPhase === 23) {
      const doneCount = mechanisms.filter((m) => m.active).length;
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Measure Stages (${doneCount}/3)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Pressurize Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Touch the Lit Beacon</span></div>
      `;
    } else if (currentPhase === 24) {
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Pressurize Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Activate Final CORE (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Complete the Game!</span></div>
      `;
    } else {
      const doneCount = mechanisms.filter((m) => m.active).length;
      objectivesEl.innerHTML = `
        <div class="obj-item" id="obj-1"><span class="obj-dot"></span><span>Restore Subsystems (${doneCount}/3)</span></div>
        <div class="obj-item" id="obj-2"><span class="obj-dot"></span><span>Pressurize Tube (<kbd>E</kbd>)</span></div>
        <div class="obj-item" id="obj-3"><span class="obj-dot"></span><span>Escape at the Beacon!</span></div>
      `;
    }
  }

  function flashMessage(msg) {
    statusFlash = msg;
    statusFlashTimer = 1.6;
  }

  function respawn() {
    player.x = phase.spawn.x;
    player.y = phase.spawn.y;
    player.vx = 0;
    player.vy = 0;
    player.grounded = false;
    player.coyote = 0;
    player.jumpBuffer = 0;
    spawnBurst(player.x + player.w / 2, player.y + player.h / 2, "#38d9f5", 14);
  }

  function spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 160;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        size: 2.5 + Math.random() * 3,
        color,
      });
    }
  }

  function updateHUD() {
    const collected = sparks.filter((s) => s.collected).length;
    sparkCountEl.textContent = `${collected} / ${sparks.length}`;
    timerEl.textContent = `${elapsed.toFixed(1)}s`;

    const o1 = document.getElementById("obj-1");
    const o2 = document.getElementById("obj-2");
    const o3 = document.getElementById("obj-3");
    if (!o1 || !o2 || !o3) return;

    if (currentPhase === 1) {
      o1.classList.toggle("done", movedLeft && movedRight);
      o2.classList.toggle("done", didJump);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 2) {
      o1.classList.toggle("done", hasCell);
      o2.classList.toggle("done", filamentActive);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 3) {
      o1.classList.toggle("done", pressurizedAnyTube);
      o2.classList.toggle("done", rodeTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 4) {
      o1.classList.toggle("done", filamentActive);
      o2.classList.toggle("done", pressurizedAnyTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 5) {
      o1.classList.toggle("done", usedBumper);
      o2.classList.toggle("done", player.y + player.h <= 190 && player.x >= 700);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 6) {
      o1.classList.toggle("done", filamentActive);
      o2.classList.toggle("done", usedBumper && pressurizedAnyTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 7) {
      o1.classList.toggle("done", wallBounces >= 2);
      o2.classList.toggle("done", player.y + player.h <= 175 && player.x >= 635);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 8) {
      o1.classList.toggle("done", !!energyBall && (Math.abs(energyBall.vx) > 20 || targetHit));
      o2.classList.toggle("done", targetHit);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 9) {
      o1.classList.toggle("done", player.y + player.h <= 275);
      o2.classList.toggle("done", player.y + player.h <= 155 && player.x >= 780);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 10) {
      o1.classList.toggle("done", player.x >= 570);
      o2.classList.toggle("done", player.x >= 795 && player.y + player.h <= 225);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 11) {
      const m1 = mechanisms[0];
      const m2 = mechanisms[1];
      o1.classList.toggle("done", !!(m1 && m1.active));
      o2.classList.toggle("done", !!(m2 && m2.active));
      o3.classList.toggle("done", won);
    } else if (currentPhase === 12) {
      const allOn = mechanisms.length > 0 && mechanisms.every((m) => m.active);
      o1.classList.toggle("done", allOn);
      o2.classList.toggle("done", pressurizedAnyTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 13) {
      o1.classList.toggle("done", player.x >= 250);
      o2.classList.toggle("done", player.x >= 785 && player.y + player.h <= 185);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 14) {
      o1.classList.toggle("done", player.x >= 560);
      o2.classList.toggle("done", player.x >= 600);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 15) {
      o1.classList.toggle("done", wallBounces >= 2);
      o2.classList.toggle("done", player.x >= 655 && player.y + player.h <= 165);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 16) {
      const m1 = mechanisms[0];
      const m2 = mechanisms[1];
      const m3 = mechanisms[2];
      o1.classList.toggle("done", !!(m1 && m1.active && m2 && m2.active));
      o2.classList.toggle("done", !!(m3 && m3.active));
      o3.classList.toggle("done", won);
    } else if (currentPhase === 17) {
      const activeCount = tubes.filter((t) => t.active).length;
      o1.classList.toggle("done", activeCount >= 3);
      o2.classList.toggle("done", player.x >= 740 && player.y + player.h <= 155);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 18) {
      const allOn = mechanisms.length > 0 && mechanisms.every((m) => m.active);
      o1.classList.toggle("done", allOn);
      o2.classList.toggle("done", pressurizedAnyTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 19) {
      o1.classList.toggle("done", usedBumper && wallBounces >= 2);
      o2.classList.toggle("done", player.x >= 695 && player.y + player.h <= 165);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 20) {
      o1.classList.toggle("done", player.x >= 430);
      o2.classList.toggle("done", player.x >= 770 && player.y + player.h <= 180);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 21) {
      const doneCount = mechanisms.filter((m) => m.active).length;
      o1.classList.toggle("done", doneCount >= 3);
      o2.classList.toggle("done", pressurizedAnyTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 22) {
      o1.classList.toggle("done", wallBounces >= 3);
      o2.classList.toggle("done", player.x >= 635 && player.y + player.h <= 130);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 23) {
      const doneCount = mechanisms.filter((m) => m.active).length;
      o1.classList.toggle("done", doneCount >= 3);
      o2.classList.toggle("done", pressurizedAnyTube);
      o3.classList.toggle("done", won);
    } else if (currentPhase === 24) {
      const coreOn = !!(mechanisms[0] && mechanisms[0].active);
      o1.classList.toggle("done", pressurizedAnyTube);
      o2.classList.toggle("done", coreOn);
      o3.classList.toggle("done", won);
    } else {
      const doneCount = mechanisms.filter((m) => m.active).length;
      o1.classList.toggle("done", doneCount >= 3);
      o2.classList.toggle("done", pressurizedAnyTube);
      o3.classList.toggle("done", won);
    }
  }

  function findNearbyValve() {
    for (const t of tubes) {
      const dx = player.x + player.w / 2 - t.valveX;
      const dy = player.y + player.h - t.valveY;
      if (Math.hypot(dx, dy) < 52) return t;
    }
    return null;
  }

  function isNearSwitch() {
    if (!phase.switchObj) return false;
    const dx = player.x + player.w / 2 - phase.switchObj.x;
    const dy = player.y + player.h - phase.switchObj.y;
    return Math.hypot(dx, dy) < 52;
  }

  function tryInteract() {
    if (won) return;

    const valveTube = findNearbyValve();
    if (valveTube) {
      valveTube.active = !valveTube.active;
      if (valveTube.active) pressurizedAnyTube = true;
      flashMessage(
        valveTube.active
          ? `Tube ${valveTube.id} Pressurized: 145 kPa`
          : `Tube ${valveTube.id} Depressurized: 101 kPa`
      );
      spawnBurst(
        valveTube.valveX,
        valveTube.valveY - 24,
        valveTube.active ? "#38d9f5" : "#94a3b8",
        16
      );
      return;
    }

    for (const m of mechanisms) {
      if (m.active) continue;
      const dx = player.x + player.w / 2 - m.x;
      const dy = player.y + player.h - m.y;
      if (Math.hypot(dx, dy) < 52) {
        m.active = true;
        spawnBurst(m.x, m.y - 24, "#4ade80", 18);
        const allOn = mechanisms.every((x) => x.active);
        if (allOn) {
          filamentActive = true;
          flashMessage("Both Hypsometers Active!");
          spawnBurst(phase.beacon.x, phase.beacon.y, "#ffb84d", 24);
        } else {
          flashMessage(`Mechanism ${m.id} Activated!`);
        }
        return;
      }
    }

    if (!phase.switchObj || filamentActive) return;
    if (!isNearSwitch()) return;
    if (!hasCell) {
      flashMessage("Power Cell required first!");
      spawnBurst(phase.switchObj.x, phase.switchObj.y - 18, "#f87171", 10);
      return;
    }
    filamentActive = true;
    flashMessage("Tungsten Filament Energized!");
    spawnBurst(phase.switchObj.x, phase.switchObj.y - 18, "#ffb84d", 22);
    spawnBurst(phase.beacon.x, phase.beacon.y, "#fff3b0", 26);
  }

  // Input
  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(code)) {
      e.preventDefault();
    }
    if (code === "KeyR") {
      resetGame();
      return;
    }
    if (code === "KeyE" && !keys[code]) {
      tryInteract();
    }
    if (!keys[code] && (code === "Space" || code === "KeyW" || code === "ArrowUp")) {
      player.jumpBuffer = JUMP_BUFFER;
    }
    keys[code] = true;
  });

  window.addEventListener("keyup", (e) => {
    const code = e.code;
    keys[code] = false;
    if ((code === "Space" || code === "KeyW" || code === "ArrowUp") && player.vy < -220) {
      player.vy *= 0.58;
    }
  });

  resetBtn.addEventListener("click", resetGame);
  playAgainBtn.addEventListener("click", resetGame);
  phase1Btn.addEventListener("click", () => loadPhase(1));
  phase2Btn.addEventListener("click", () => loadPhase(2));
  phase3Btn.addEventListener("click", () => loadPhase(3));
  phase4Btn.addEventListener("click", () => loadPhase(4));
  phase5Btn.addEventListener("click", () => loadPhase(5));
  phase6Btn.addEventListener("click", () => loadPhase(6));
  phase7Btn.addEventListener("click", () => loadPhase(7));
  phase8Btn.addEventListener("click", () => loadPhase(8));
  phase9Btn.addEventListener("click", () => loadPhase(9));
  phase10Btn.addEventListener("click", () => loadPhase(10));
  phase11Btn.addEventListener("click", () => loadPhase(11));
  phase12Btn.addEventListener("click", () => loadPhase(12));
  phase13Btn.addEventListener("click", () => loadPhase(13));
  phase14Btn.addEventListener("click", () => loadPhase(14));
  phase15Btn.addEventListener("click", () => loadPhase(15));
  phase16Btn.addEventListener("click", () => loadPhase(16));
  phase17Btn.addEventListener("click", () => loadPhase(17));
  phase18Btn.addEventListener("click", () => loadPhase(18));
  phase19Btn.addEventListener("click", () => loadPhase(19));
  phase20Btn.addEventListener("click", () => loadPhase(20));
  phase21Btn.addEventListener("click", () => loadPhase(21));
  phase22Btn.addEventListener("click", () => loadPhase(22));
  phase23Btn.addEventListener("click", () => loadPhase(23));
  phase24Btn.addEventListener("click", () => loadPhase(24));
  phase25Btn.addEventListener("click", () => loadPhase(25));
  nextPhaseBtn.addEventListener("click", () => {
    if (currentPhase < 25) loadPhase(currentPhase + 1);
    else loadPhase(1);
  });

  function update(dt) {
    if (statusFlashTimer > 0) statusFlashTimer = Math.max(0, statusFlashTimer - dt);

    // Smooth filament heat-up animation
    const targetGlow = filamentActive ? 1 : 0;
    filamentGlow += (targetGlow - filamentGlow) * Math.min(1, dt * 3.5);

    if (won) {
      updateParticles(dt);
      return;
    }

    elapsed += dt;

    const left = keys["KeyA"] || keys["ArrowLeft"];
    const right = keys["KeyD"] || keys["ArrowRight"];

    if (left) movedLeft = true;
    if (right) movedRight = true;

    const accel = player.grounded ? MOVE_ACCEL : AIR_ACCEL;
    if (left && !right) {
      player.vx -= accel * dt;
      player.facing = -1;
    } else if (right && !left) {
      player.vx += accel * dt;
      player.facing = 1;
    } else {
      player.vx *= player.grounded ? FRICTION : AIR_DRAG;
      if (Math.abs(player.vx) < 4) player.vx = 0;
    }

    player.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, player.vx));

    if (player.grounded) {
      player.coyote = COYOTE_TIME;
    } else {
      player.coyote = Math.max(0, player.coyote - dt);
    }
    if (player.jumpBuffer > 0) {
      player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
    }

    if (player.jumpBuffer > 0 && player.coyote > 0) {
      player.vy = JUMP_VEL;
      player.grounded = false;
      player.coyote = 0;
      player.jumpBuffer = 0;
      player.squash = 1.28;
      jumps += 1;
      didJump = true;
      spawnBurst(player.x + player.w / 2, player.y + player.h, "#cbd5e1", 7);
    }

    player.vy += GRAVITY * dt;
    player.vy = Math.min(player.vy, 900);

    // Barometric tube upward air lift
    for (const t of tubes) {
      if (!t.active) continue;
      if (rectsOverlap(player, t)) {
        player.vy -= (GRAVITY + t.lift) * dt;
        player.vy = Math.max(player.vy, -360);
        rodeTube = true;
      }
    }

    // Update moving platforms
    for (const p of platforms) {
      const prevX = p.x;
      const prevY = p.y;
      if (p.moving) {
        const offset = Math.sin(elapsed * p.speed + (p.phase || 0)) * p.range;
        if (p.axis === "x") p.x = p.baseX + offset;
        else p.y = p.baseY + offset;
      }
      p.dx = p.x - prevX;
      p.dy = p.y - prevY;
    }

    // Carry player if standing on a moving platform
    if (player.grounded) {
      for (const p of platforms) {
        if (!p.moving) continue;
        const onTop =
          Math.abs(player.y + player.h - p.baseY < 1000 ? player.y + player.h - (p.y - p.dy) : 999) < 8 &&
          player.x + player.w > p.x - p.dx &&
          player.x < p.x - p.dx + p.w;
        if (onTop) {
          player.x += p.dx;
          player.y += p.dy;
          break;
        }
      }
    }

    // Move X
    player.x += player.vx * dt;
    if (player.x < 0) {
      player.x = 0;
      player.vx = 0;
    }
    if (player.x + player.w > W) {
      player.x = W - player.w;
      player.vx = 0;
    }

    for (const p of platforms) {
      if (rectsOverlap(player, p)) {
        if (player.vx > 0) {
          player.x = p.x - player.w;
          player.vx = 0;
        } else if (player.vx < 0) {
          player.x = p.x + p.w;
          player.vx = 0;
        }
      }
    }

    // Move Y
    const wasGrounded = player.grounded;
    player.grounded = false;
    player.y += player.vy * dt;

    for (const p of platforms) {
      if (rectsOverlap(player, p)) {
        if (player.vy > 0) {
          player.y = p.y - player.h;
          if (!wasGrounded && player.vy > 220) {
            player.squash = 0.78;
            spawnBurst(player.x + player.w / 2, player.y + player.h, "#94a3b8", 6);
          }
          player.vy = 0;
          player.grounded = true;
        } else if (player.vy < 0) {
          player.y = p.y + p.h;
          player.vy = 0;
        }
      }
    }

    player.squash += (1 - player.squash) * Math.min(1, dt * 14);

    // Angled bumper bounce launch
    for (const b of bumpers) {
      if (b.cooldown > 0) b.cooldown = Math.max(0, b.cooldown - dt);
      if (b.hitAnim > 0) b.hitAnim = Math.max(0, b.hitAnim - dt * 4);

      const dx = player.x + player.w / 2 - b.x;
      const dy = player.y + player.h - b.y;
      if (b.cooldown <= 0 && Math.hypot(dx, dy) < b.r + 14) {
        player.vx = b.launchVx;
        player.vy = b.launchVy;
        player.grounded = false;
        player.squash = 1.38;
        b.cooldown = 0.25;
        b.hitAnim = 1;
        usedBumper = true;
        spawnBurst(b.x, b.y - 6, "#f472b6", 18);
        spawnBurst(b.x, b.y - 6, "#ffb84d", 10);
      }
    }

    // Angled bumper wall ricochet
    for (const w of bumperWalls) {
      if (w.cooldown > 0) w.cooldown = Math.max(0, w.cooldown - dt);
      if (w.hitAnim > 0) w.hitAnim = Math.max(0, w.hitAnim - dt * 4);

      if (w.cooldown <= 0 && rectsOverlap(player, w)) {
        player.vx = w.launchVx;
        player.vy = w.launchVy;
        player.facing = w.dir;
        player.grounded = false;
        player.squash = 1.32;
        w.cooldown = 0.22;
        w.hitAnim = 1;
        wallBounces += 1;
        spawnBurst(
          w.x + w.w / 2,
          player.y + player.h / 2,
          "#f472b6",
          18
        );
      }
    }

    // Energy ball physics
    if (energyBall && !targetHit) {
      const b = energyBall;
      b.vy += GRAVITY * 0.65 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.x - b.r < 0) {
        b.x = b.r;
        b.vx = Math.abs(b.vx) * 0.8;
      }
      if (b.x + b.r > W) {
        b.x = W - b.r;
        b.vx = -Math.abs(b.vx) * 0.8;
      }

      for (const p of phase.platforms) {
        const closestX = Math.max(p.x, Math.min(b.x, p.x + p.w));
        const closestY = Math.max(p.y, Math.min(b.y, p.y + p.h));
        const dx = b.x - closestX;
        const dy = b.y - closestY;
        if (dx * dx + dy * dy < b.r * b.r) {
          if (Math.abs(dy) >= Math.abs(dx)) {
            if (b.vy > 0 && b.y < p.y + p.h / 2) {
              b.y = p.y - b.r;
              b.vy = Math.abs(b.vy) > 90 ? -b.vy * 0.72 : 0;
              b.vx *= 0.985;
            } else if (b.vy < 0) {
              b.y = p.y + p.h + b.r;
              b.vy = -b.vy * 0.72;
            }
          } else {
            b.vx = -b.vx * 0.8;
          }
        }
      }

      const pcx = player.x + player.w / 2;
      const pcy = player.y + player.h / 2;
      const pdx = b.x - pcx;
      const pdy = b.y - pcy;
      const pdist = Math.hypot(pdx, pdy);
      if (pdist < b.r + 22 && pdist > 0.01) {
        const nx = pdx / pdist;
        const push = Math.max(240, Math.abs(player.vx) * 1.15);
        b.vx = nx >= 0 ? push : -push;
        b.vy = Math.min(b.vy, -190);
        spawnBurst(b.x, b.y, "#38d9f5", 8);
      }

      for (const bmp of bumpers) {
        const dx = b.x - bmp.x;
        const dy = b.y - bmp.y;
        if (Math.hypot(dx, dy) < bmp.r + b.r + 4) {
          b.vx = bmp.launchVx * 0.95;
          b.vy = bmp.launchVy * 0.92;
          bmp.hitAnim = 1;
          spawnBurst(b.x, b.y, "#f472b6", 16);
        }
      }

      for (const w of bumperWalls) {
        if (
          b.x + b.r > w.x &&
          b.x - b.r < w.x + w.w &&
          b.y + b.r > w.y &&
          b.y - b.r < w.y + w.h
        ) {
          b.vx = w.launchVx;
          b.vy = w.launchVy;
          w.hitAnim = 1;
          spawnBurst(b.x, b.y, "#ffb84d", 14);
        }
      }

      if (phase.target) {
        const t = phase.target;
        if (Math.hypot(b.x - t.x, b.y - t.y) < t.r + b.r * 0.4) {
          targetHit = true;
          won = true;
          spawnBurst(t.x, t.y, "#4ade80", 30);
          spawnBurst(t.x, t.y, "#38d9f5", 24);
          winBadgeEl.textContent = phase.winBadge;
          winTitleEl.textContent = phase.winTitle;
          winDescEl.textContent = phase.winDesc;
          nextPhaseBtn.textContent = currentPhase < 25 ? "Next Phase →" : "Back to P1";
          finalTimeEl.textContent = `${elapsed.toFixed(1)}s`;
          finalSparksEl.textContent = `${sparks.filter((s) => s.collected).length} / ${sparks.length}`;
          finalJumpsEl.textContent = `${jumps}`;
          winOverlay.classList.remove("hidden");
        }
      }
    }

    // Overheating glass anodes hazard cycle
    for (const a of anodes) {
      const cycle = (elapsed * 1.45 + a.offset) % 4.0;
      a.warn = cycle >= 2.0 && cycle < 2.8;
      a.hot = cycle >= 2.8;
      a.heat = a.hot ? 1 : a.warn ? 0.55 : 0;

      if (a.hot && rectsOverlap(player, a)) {
        flashMessage("Glass Anode Overheated!");
        spawnBurst(a.x + a.w / 2, a.y + a.h / 2, "#ef4444", 18);
        respawn();
        break;
      }
    }

    if (player.y > H + 80) {
      respawn();
    }

    // Power cell pickup
    if (phase.powerCell && !hasCell) {
      const dx = player.x + player.w / 2 - phase.powerCell.x;
      const dy = player.y + player.h / 2 - phase.powerCell.y;
      if (Math.hypot(dx, dy) < 30) {
        hasCell = true;
        flashMessage("Power Cell Collected!");
        spawnBurst(phase.powerCell.x, phase.powerCell.y, "#38d9f5", 18);
      }
    }

    // Sparks
    for (const s of sparks) {
      s.phase += dt * 3;
      if (s.collected) continue;
      const dx = player.x + player.w / 2 - s.x;
      const dy = player.y + player.h / 2 - (s.y + Math.sin(s.phase) * 5);
      if (Math.hypot(dx, dy) < 26) {
        s.collected = true;
        spawnBurst(s.x, s.y, "#ffb84d", 14);
      }
    }

    // Beacon goal check
    const bx = player.x + player.w / 2 - phase.beacon.x;
    const by = player.y + player.h / 2 - phase.beacon.y;
    if (Math.hypot(bx, by) < 40) {
      if (!filamentActive) {
        if (statusFlashTimer <= 0) flashMessage("Activate the switch (E) to ignite!");
      } else {
        won = true;
        spawnBurst(phase.beacon.x, phase.beacon.y, "#4ade80", 28);
        spawnBurst(phase.beacon.x, phase.beacon.y, "#ffb84d", 20);
        winBadgeEl.textContent = phase.winBadge;
        winTitleEl.textContent = phase.winTitle;
        winDescEl.textContent = phase.winDesc;
        nextPhaseBtn.textContent = currentPhase < 25 ? "Next Phase →" : "Back to P1";
        finalTimeEl.textContent = `${elapsed.toFixed(1)}s`;
        finalSparksEl.textContent = `${sparks.filter((s) => s.collected).length} / ${sparks.length}`;
        finalJumpsEl.textContent = `${jumps}`;
        winOverlay.classList.remove("hidden");
      }
    }

    updateParticles(dt);
    updateHUD();
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 420 * dt;
      pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }
  }

  function rectsOverlap(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  function drawBackground() {
    ctx.fillStyle = "#0d1522";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(56, 217, 245, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Ambient beacon glow scaled by filamentGlow
    if (filamentGlow > 0.02) {
      const glow = ctx.createRadialGradient(
        phase.beacon.x,
        phase.beacon.y,
        10,
        phase.beacon.x,
        phase.beacon.y,
        180
      );
      glow.addColorStop(0, `rgba(255, 196, 84, ${0.32 * filamentGlow})`);
      glow.addColorStop(1, "rgba(255, 184, 77, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(phase.beacon.x - 180, phase.beacon.y - 180, 360, 360);
    }

    // Diegetic hints
    ctx.fillStyle = "rgba(143, 163, 189, 0.5)";
    ctx.font = "600 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    for (const h of phase.hints) {
      ctx.fillText(h.text, h.x, h.y);
    }
  }

  function drawConduit(timeSec) {
    if (!phase.conduit || phase.conduit.length < 2) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Base pipe
    ctx.beginPath();
    ctx.moveTo(phase.conduit[0].x, phase.conduit[0].y);
    for (let i = 1; i < phase.conduit.length; i++) {
      ctx.lineTo(phase.conduit[i].x, phase.conduit[i].y);
    }
    ctx.strokeStyle = "#22344d";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Animated power flow when active
    if (filamentActive) {
      ctx.strokeStyle = "#ffb84d";
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -timeSec * 90;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawPlatforms() {
    for (const p of platforms) {
      ctx.fillStyle = p.moving ? "#29201a" : "#18263b";
      ctx.fillRect(p.x, p.y, p.w, p.h);

      ctx.fillStyle = p.moving ? "#ffb84d" : "#38d9f5";
      ctx.fillRect(p.x, p.y, p.w, 3);

      ctx.strokeStyle = p.moving ? "#c2410c" : "#2b4263";
      ctx.lineWidth = 1;
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);

      ctx.fillStyle = "rgba(143, 163, 189, 0.4)";
      ctx.font = "700 10px ui-monospace, monospace";
      ctx.textAlign = "left";
      ctx.fillText(p.label, p.x + 10, p.y + 16);
    }
  }

  function drawEnergyBallAndTarget(timeSec) {
    if (phase.target) {
      const t = phase.target;
      const pulse = 1 + Math.sin(timeSec * 4) * 0.08;
      ctx.save();
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r * pulse, 0, Math.PI * 2);
      ctx.fillStyle = targetHit
        ? "rgba(74, 222, 128, 0.28)"
        : "rgba(56, 217, 245, 0.14)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = targetHit ? "#4ade80" : "#38d9f5";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r * 0.45, 0, Math.PI * 2);
      ctx.strokeStyle = targetHit ? "#fff" : "#ffb84d";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    if (energyBall) {
      const b = energyBall;
      const glow = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, b.r * 2.2);
      glow.addColorStop(0, "rgba(56, 217, 245, 0.9)");
      glow.addColorStop(0.5, "rgba(255, 184, 77, 0.35)");
      glow.addColorStop(1, "rgba(56, 217, 245, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = "#e0f2fe";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#38d9f5";
      ctx.stroke();
    }
  }

  function drawMechanisms() {
    for (const m of mechanisms) {
      ctx.save();
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = m.active ? "#4ade80" : "#ffb84d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(m.x - 18, m.y - 40, 36, 40, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = m.active ? "#4ade80" : "#94a3b8";
      ctx.font = "700 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(m.id, m.x, m.y - 16);

      if (!m.active) {
        const dx = player.x + player.w / 2 - m.x;
        const dy = player.y + player.h - m.y;
        if (Math.hypot(dx, dy) < 52) {
          ctx.fillStyle = "#ffd166";
          ctx.font = "700 11px system-ui, sans-serif";
          ctx.fillText("E: Activate", m.x, m.y - 50);
        }
      }
      ctx.restore();
    }
  }

  function drawAnodes() {
    for (const a of anodes) {
      ctx.save();
      if (a.hot || a.warn) {
        const cx = a.x + a.w / 2;
        const cy = a.y + a.h / 2;
        const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
        glow.addColorStop(0, a.hot ? "rgba(239, 68, 68, 0.7)" : "rgba(255, 184, 77, 0.45)");
        glow.addColorStop(1, "rgba(239, 68, 68, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glass tube body
      ctx.fillStyle = a.hot
        ? "rgba(239, 68, 68, 0.55)"
        : a.warn
        ? "rgba(255, 184, 77, 0.35)"
        : "rgba(148, 163, 184, 0.18)";
      ctx.strokeStyle = a.hot ? "#f87171" : a.warn ? "#ffb84d" : "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(a.x, a.y, a.w, a.h, 8);
      ctx.fill();
      ctx.stroke();

      // Inner filament rod
      ctx.strokeStyle = a.hot ? "#fef08a" : a.warn ? "#ffd166" : "#475569";
      ctx.lineWidth = a.hot ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(a.x + a.w / 2, a.y + 6);
      ctx.lineTo(a.x + a.w / 2, a.y + a.h - 6);
      ctx.stroke();

      ctx.restore();
    }
  }

  function drawBumperWalls() {
    for (const w of bumperWalls) {
      const hit = w.hitAnim > 0.1;
      ctx.save();

      // Wall body
      ctx.fillStyle = hit ? "#f472b6" : "#1e293b";
      ctx.strokeStyle = hit ? "#fff" : "#f472b6";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(w.x, w.y, w.w, w.h, 6);
      ctx.fill();
      ctx.stroke();

      // Directional bounce chevrons
      ctx.strokeStyle = hit ? "#fff" : "#ffd166";
      ctx.lineWidth = 2;
      const cx = w.x + w.w / 2;
      for (let y = w.y + 30; y < w.y + w.h - 20; y += 44) {
        ctx.beginPath();
        ctx.moveTo(cx - w.dir * 4, y - 8);
        ctx.lineTo(cx + w.dir * 5, y);
        ctx.lineTo(cx - w.dir * 4, y + 8);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  function drawBumpers() {
    for (const b of bumpers) {
      const scale = 1 + b.hitAnim * 0.22;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      ctx.scale(scale, scale);

      // Glow base
      ctx.fillStyle = b.hitAnim > 0.1
        ? "rgba(244, 114, 182, 0.45)"
        : "rgba(255, 184, 77, 0.25)";
      ctx.beginPath();
      ctx.roundRect(-30, -14, 60, 18, 6);
      ctx.fill();

      // Solid angled deflector pad
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = b.hitAnim > 0.1 ? "#f472b6" : "#ffb84d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(-26, -8, 52, 12, 5);
      ctx.fill();
      ctx.stroke();

      // Launch chevron arrow
      ctx.strokeStyle = b.hitAnim > 0.1 ? "#fff" : "#ffd166";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-10, -16);
      ctx.lineTo(0, -26);
      ctx.lineTo(10, -16);
      ctx.stroke();

      ctx.restore();
    }
  }

  function drawPowerCell(timeSec) {
    if (!phase.powerCell || hasCell) return;
    const x = phase.powerCell.x;
    const y = phase.powerCell.y + Math.sin(timeSec * 3.5) * 5;

    const halo = ctx.createRadialGradient(x, y, 4, x, y, 26);
    halo.addColorStop(0, "rgba(56, 217, 245, 0.55)");
    halo.addColorStop(1, "rgba(56, 217, 245, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    // Battery body
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#38d9f5";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 14, 20, 28, 4);
    ctx.fill();
    ctx.stroke();

    // Terminal cap
    ctx.fillStyle = "#38d9f5";
    ctx.fillRect(x - 4, y - 18, 8, 4);

    // Charge bars
    ctx.fillStyle = "#38d9f5";
    ctx.fillRect(x - 6, y + 4, 12, 6);
    ctx.fillRect(x - 6, y - 4, 12, 6);
  }

  function drawTubes(timeSec) {
    for (const t of tubes) {
      // Tube glass body
      ctx.fillStyle = t.active
        ? "rgba(56, 217, 245, 0.14)"
        : "rgba(148, 163, 184, 0.06)";
      ctx.fillRect(t.x, t.y, t.w, t.h);

      // Animated rising air chevrons when pressurized
      if (t.active) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(t.x, t.y, t.w, t.h);
        ctx.clip();
        ctx.strokeStyle = "rgba(56, 217, 245, 0.65)";
        ctx.lineWidth = 2.5;
        const step = 36;
        const offset = (timeSec * 140) % step;
        for (let y = t.y + t.h - offset; y > t.y - step; y -= step) {
          ctx.beginPath();
          ctx.moveTo(t.x + 14, y + 10);
          ctx.lineTo(t.x + t.w / 2, y - 4);
          ctx.lineTo(t.x + t.w - 14, y + 10);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Tube rails & pressure badge
      ctx.strokeStyle = t.active ? "#38d9f5" : "#475569";
      ctx.lineWidth = 2;
      ctx.strokeRect(t.x, t.y, t.w, t.h);

      ctx.fillStyle = t.active ? "#38d9f5" : "#94a3b8";
      ctx.font = "700 10px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText(t.active ? "145 kPa" : "101 kPa", t.x + t.w / 2, t.y - 8);

      // Valve wheel stand
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(t.valveX - 4, t.valveY - 30, 8, 30);
      ctx.beginPath();
      ctx.arc(t.valveX, t.valveY - 30, 11, 0, Math.PI * 2);
      ctx.strokeStyle = t.active ? "#4ade80" : "#ffb84d";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Prompt when near valve
      const dx = player.x + player.w / 2 - t.valveX;
      const dy = player.y + player.h - t.valveY;
      if (Math.hypot(dx, dy) < 52) {
        ctx.fillStyle = t.active ? "#4ade80" : "#ffd166";
        ctx.font = "700 11px system-ui, sans-serif";
        ctx.fillText(
          t.active ? "E: Depressurize" : "E: Pressurize",
          t.valveX,
          t.valveY - 50
        );
      }
    }
  }

  function drawSwitch() {
    if (!phase.switchObj) return;
    const { x, y } = phase.switchObj;

    // Housing
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = filamentActive ? "#ffb84d" : "#475569";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 14, y - 36, 28, 36, 5);
    ctx.fill();
    ctx.stroke();

    // Lever
    ctx.strokeStyle = filamentActive ? "#ffd166" : "#94a3b8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y - 14);
    ctx.lineTo(filamentActive ? x + 12 : x - 12, y - 32);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(filamentActive ? x + 12 : x - 12, y - 32, 5, 0, Math.PI * 2);
    ctx.fillStyle = filamentActive ? "#4ade80" : "#f87171";
    ctx.fill();

    // Prompt
    if (!filamentActive && isNearSwitch()) {
      ctx.fillStyle = hasCell ? "#ffd166" : "#fca5a5";
      ctx.font = "700 12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(hasCell ? "Press E to Activate" : "Need Power Cell", x, y - 50);
    }
  }

  function drawSparks(timeSec) {
    for (const s of sparks) {
      if (s.collected) continue;
      const y = s.y + Math.sin(s.phase) * 5;

      const halo = ctx.createRadialGradient(s.x, y, 2, s.x, y, 18);
      halo.addColorStop(0, "rgba(255, 184, 77, 0.65)");
      halo.addColorStop(1, "rgba(255, 184, 77, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(s.x, y, 18, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(s.x, y);
      ctx.rotate(timeSec * 2 + s.phase);
      ctx.fillStyle = "#ffd166";
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
    }
  }

  function drawBeacon(timeSec) {
    const b = phase.beacon;
    const pulse = 1 + Math.sin(timeSec * 4) * (0.04 + 0.08 * filamentGlow);

    // Pedestal
    ctx.fillStyle = "#2b4263";
    ctx.fillRect(b.x - 18, b.y + 42, 36, 26);
    ctx.fillRect(b.x - 7, b.y + 18, 14, 28);

    // Glass bulb
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r * pulse, 0, Math.PI * 2);
    ctx.fillStyle = filamentGlow > 0.05
      ? `rgba(255, 184, 77, ${0.08 + 0.16 * filamentGlow})`
      : "rgba(148, 163, 184, 0.08)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = filamentGlow > 0.2 ? "#ffb84d" : "#475569";
    ctx.stroke();

    // Tungsten filament coil
    ctx.beginPath();
    ctx.moveTo(b.x - 9, b.y + 10);
    ctx.lineTo(b.x - 5, b.y - 6);
    ctx.lineTo(b.x, b.y + 2);
    ctx.lineTo(b.x + 5, b.y - 6);
    ctx.lineTo(b.x + 9, b.y + 10);
    ctx.strokeStyle = filamentGlow > 0.2 ? "#fff3b0" : "#64748b";
    ctx.lineWidth = filamentGlow > 0.2 ? 3 : 2;
    ctx.stroke();

    if (currentPhase === 2 && !filamentActive) {
      ctx.fillStyle = "rgba(148, 163, 184, 0.75)";
      ctx.font = "700 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.fillText("UNPOWERED", b.x, b.y - 34);
    }
  }

  function drawPlayer() {
    const cx = player.x + player.w / 2;
    const by = player.y + player.h;

    ctx.save();
    ctx.translate(cx, by);
    const scaleY = player.squash;
    const scaleX = 1 / scaleY;
    ctx.scale(scaleX, scaleY);

    // Antenna
    ctx.strokeStyle = "#8fa3bd";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -player.h);
    ctx.lineTo(0, -player.h - 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -player.h - 12, 4, 0, Math.PI * 2);
    ctx.fillStyle = hasCell ? "#38d9f5" : "#ffb84d";
    ctx.fill();

    // Body
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.roundRect(-player.w / 2, -player.h, player.w, player.h, 7);
    ctx.fill();

    // Visor
    const eyeOffset = player.facing * 4;
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(-10 + eyeOffset * 0.5, -player.h + 10, 20, 12, 4);
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#38d9f5";
    ctx.fillRect(-6 + eyeOffset, -player.h + 14, 4, 4);
    ctx.fillRect(2 + eyeOffset, -player.h + 14, 4, 4);

    // Stripe
    ctx.fillStyle = hasCell ? "#ffb84d" : "#38d9f5";
    ctx.fillRect(-player.w / 2, -12, player.w, 3);

    ctx.restore();
  }

  function drawParticles() {
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawElevationGauge() {
    if (currentPhase !== 4 && currentPhase !== 6 && currentPhase !== 12 && currentPhase !== 16 && currentPhase !== 18 && currentPhase !== 23 && currentPhase !== 24 && currentPhase !== 25) return;
    const alt = Math.max(0, Math.round((460 - (player.y + player.h)) * 0.35));
    const kPa = (101.3 - alt * 0.012).toFixed(1);

    ctx.save();
    ctx.fillStyle = "rgba(11, 17, 27, 0.8)";
    ctx.beginPath();
    ctx.roundRect(W - 156, 14, 142, 48, 10);
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 217, 245, 0.28)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#8fa3bd";
    ctx.font = "700 10px ui-monospace, monospace";
    ctx.textAlign = "left";
    ctx.fillText("ELEVATION", W - 144, 30);
    ctx.fillText("PRESSURE", W - 144, 49);

    ctx.fillStyle = "#ffb84d";
    ctx.textAlign = "right";
    ctx.fillText(`${alt} m`, W - 26, 30);
    ctx.fillStyle = "#38d9f5";
    ctx.fillText(`${kPa} kPa`, W - 26, 49);
    ctx.restore();
  }

  function drawStatusFlash() {
    if (statusFlashTimer <= 0 || !statusFlash) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, statusFlashTimer);
    ctx.fillStyle = "rgba(11, 17, 27, 0.85)";
    ctx.beginPath();
    ctx.roundRect(W / 2 - 150, 20, 300, 36, 10);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 184, 77, 0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#ffd166";
    ctx.font = "700 13px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(statusFlash, W / 2, 43);
    ctx.restore();
  }

  function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    const timeSec = timestamp / 1000;
    update(dt);

    drawBackground();
    drawConduit(timeSec);
    drawTubes(timeSec);
    drawPlatforms();
    drawMechanisms();
    drawAnodes();
    drawBumperWalls();
    drawBumpers();
    drawEnergyBallAndTarget(timeSec);
    drawPowerCell(timeSec);
    drawSwitch();
    drawBeacon(timeSec);
    drawSparks(timeSec);
    drawPlayer();
    drawParticles();
    drawElevationGauge();
    drawStatusFlash();

    requestAnimationFrame(loop);
  }

  loadPhase(1);
  requestAnimationFrame(loop);
})();
