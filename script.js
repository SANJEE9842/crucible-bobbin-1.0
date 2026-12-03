/* =========================================================
   WEB AUDIO API PROCEDURAL FOUNDRY SOUND ENGINE
   ========================================================= */
const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function init() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function playTone(freq, type, duration, vol = 0.12, slideTo = null) {
    if (!enabled) return;
    init();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    }
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    switchClank() {
      playTone(220, 'square', 0.08, 0.12, 110);
      setTimeout(() => playTone(440, 'triangle', 0.1, 0.1, 320), 40);
    },
    windZip() {
      playTone(320, 'sawtooth', 0.14, 0.08, 680);
    },
    bobbinLock() {
      playTone(523.25, 'sine', 0.18, 0.14);
      setTimeout(() => playTone(783.99, 'triangle', 0.22, 0.12), 70);
    },
    slagSizzle() {
      playTone(130, 'sawtooth', 0.2, 0.12, 65);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => setTimeout(() => playTone(n, 'triangle', 0.28, 0.14), i * 95));
    }
  };
})();

/* =========================================================
   DIRECTION & REFLECTION MATH (EXACT 8-WAY GRID)
   ========================================================= */
const DIRS = {
  0:   { dx:  1, dy:  0, name: 'E'  },
  45:  { dx:  1, dy:  1, name: 'SE' },
  90:  { dx:  0, dy:  1, name: 'S'  },
  135: { dx: -1, dy:  1, name: 'SW' },
  180: { dx: -1, dy:  0, name: 'W'  },
  225: { dx: -1, dy: -1, name: 'NW' },
  270: { dx:  0, dy: -1, name: 'N'  },
  315: { dx:  1, dy: -1, name: 'NE' }
};
const DIR_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function reflectAngle(inAngle, mirrorAngle) {
  if (inAngle % 180 === mirrorAngle) return null; // Edge-on stops ray
  return ((2 * mirrorAngle - inAngle) % 360 + 360) % 360;
}

/* =========================================================
   10 HANDCRAFTED & MATHEMATICALLY VERIFIED PHASES
   ========================================================= */
const PHASES = [
  {
    id: 1,
    name: "Ignition Seam",
    tag: "Basics • Straight Winding",
    cols: 7, rows: 6,
    spool: 10.0,
    star3: 2.5, star2: 1.0,
    briefing: "Aim East to wind onto the first glowing bobbin, then North to complete the Ignition Seam.",
    start: { x: 1, y: 4 },
    targets: [{ x: 5, y: 4 }, { x: 5, y: 1 }],
    mirrors: [],
    slag: [],
    coolingSlag: [],
    winds: [],
    switches: [],
    hintSteps: [
      { switchState: 0, dir: 0, text: "Aim East (E) to wind onto (5,4)." },
      { switchState: 0, dir: 270, text: "Aim North (N) to complete the seam at (5,1)." }
    ]
  },
  {
    id: 2,
    name: "Foundry Tailwind",
    tag: "Thermal Wind Drafts",
    cols: 7, rows: 6,
    spool: 6.0,
    star3: 2.0, star2: 1.0,
    briefing: "Ride the green-gold Thermal Wind channels (0.5x spool cost) to finish before your spool empties!",
    start: { x: 1, y: 1 },
    targets: [{ x: 5, y: 1 }, { x: 5, y: 4 }],
    mirrors: [],
    slag: [],
    coolingSlag: [],
    winds: [
      { x: 2, y: 1, dir: 0 }, { x: 3, y: 1, dir: 0 }, { x: 4, y: 1, dir: 0 }, { x: 5, y: 1, dir: 0 },
      { x: 5, y: 2, dir: 90 }, { x: 5, y: 3, dir: 90 }, { x: 5, y: 4, dir: 90 }
    ],
    switches: [],
    hintSteps: [
      { switchState: 0, dir: 0, text: "Ride the East (E) tailwind to (5,1)." },
      { switchState: 0, dir: 90, text: "Ride the South (S) tailwind to (5,4)." }
    ]
  },
  {
    id: 3,
    name: "Slag Crucible",
    tag: "Static Slag Obstacles",
    cols: 7, rows: 6,
    spool: 7.0,
    star3: 2.5, star2: 1.0,
    briefing: "Hardened obsidian slag crusts sever direct paths. Weave diagonally around the slag barrier.",
    start: { x: 1, y: 3 },
    targets: [{ x: 3, y: 1 }, { x: 5, y: 3 }],
    mirrors: [],
    slag: [{ x: 2, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 }],
    coolingSlag: [],
    winds: [],
    switches: [],
    hintSteps: [
      { switchState: 0, dir: 315, text: "Aim North-East (NE) to wind onto (3,1)." },
      { switchState: 0, dir: 45, text: "Aim South-East (SE) to reach (5,3)." }
    ]
  },
  {
    id: 4,
    name: "Mirror Forge (45°)",
    tag: "45° Mirror & Switch",
    cols: 7, rows: 6,
    spool: 10.0,
    star3: 2.5, star2: 1.0,
    briefing: "Toggle the Foundry Switch (Space) to rotate the silver mirror +45°, then bounce thread East -> North!",
    start: { x: 1, y: 4 },
    targets: [{ x: 5, y: 1 }],
    mirrors: [{ x: 5, y: 4, baseAngle: 90 }],
    slag: [{ x: 2, y: 3 }, { x: 3, y: 2 }, { x: 4, y: 1 }],
    coolingSlag: [],
    winds: [],
    switches: [{ x: 1, y: 1 }],
    hintSteps: [
      { switchState: 1, dir: 0, text: "Toggle Switch once (+45°), then aim East (E) into the mirror!" }
    ]
  },
  {
    id: 5,
    name: "Twin Reflectors",
    tag: "Double Mirror Bounce",
    cols: 8, rows: 6,
    spool: 12.0,
    star3: 2.5, star2: 1.0,
    briefing: "Align both mirrors with a single 45° switch toggle to bounce thread across the top tailwind lane.",
    start: { x: 1, y: 4 },
    targets: [{ x: 6, y: 4 }],
    mirrors: [
      { x: 1, y: 1, baseAngle: 90 },
      { x: 6, y: 1, baseAngle: 0 }
    ],
    slag: [{ x: 3, y: 4 }, { x: 4, y: 4 }],
    coolingSlag: [],
    winds: [
      { x: 2, y: 1, dir: 0 }, { x: 3, y: 1, dir: 0 }, { x: 4, y: 1, dir: 0 }, { x: 5, y: 1, dir: 0 }
    ],
    switches: [{ x: 3, y: 2 }],
    hintSteps: [
      { switchState: 1, dir: 270, text: "Toggle Switch once (+45°), then aim North (N) to bounce across both mirrors!" }
    ]
  },
  {
    id: 6,
    name: "Cooling Crusts",
    tag: "Dynamic Cooling Slag",
    cols: 8, rows: 6,
    spool: 11.5,
    star3: 2.5, star2: 1.0,
    briefing: "Numbered molten pools solidify after each wind! Cross the '1' pool first, then the '2' pool before they harden.",
    start: { x: 1, y: 2 },
    targets: [{ x: 5, y: 2 }, { x: 5, y: 5 }, { x: 2, y: 5 }],
    mirrors: [],
    slag: [{ x: 2, y: 3 }, { x: 3, y: 4 }],
    coolingSlag: [
      { x: 3, y: 2, cooldown: 1 },
      { x: 5, y: 4, cooldown: 2 }
    ],
    winds: [
      { x: 2, y: 2, dir: 0 }, { x: 3, y: 2, dir: 0 }, { x: 4, y: 2, dir: 0 }
    ],
    switches: [],
    hintSteps: [
      { switchState: 0, dir: 0, text: "Aim East (E) immediately across the '1' cooling pool!" },
      { switchState: 0, dir: 90, text: "Aim South (S) across the '2' pool before it hardens." },
      { switchState: 0, dir: 180, text: "Aim West (W) to finish at (2,5)." }
    ]
  },
  {
    id: 7,
    name: "Crosswind Array",
    tag: "Tailwinds & Mirrors",
    cols: 8, rows: 6,
    spool: 11.0,
    star3: 2.5, star2: 1.0,
    briefing: "Rotate mirrors +45° and ride the full perimeter tailwind circuit to conserve spool thread.",
    start: { x: 1, y: 4 },
    targets: [{ x: 6, y: 4 }, { x: 3, y: 4 }],
    mirrors: [
      { x: 1, y: 1, baseAngle: 90 },
      { x: 6, y: 1, baseAngle: 0 }
    ],
    slag: [{ x: 2, y: 4 }],
    coolingSlag: [],
    winds: [
      { x: 1, y: 3, dir: 270 }, { x: 1, y: 2, dir: 270 }, { x: 1, y: 1, dir: 270 },
      { x: 2, y: 1, dir: 0 }, { x: 3, y: 1, dir: 0 }, { x: 4, y: 1, dir: 0 }, { x: 5, y: 1, dir: 0 },
      { x: 6, y: 2, dir: 90 }, { x: 6, y: 3, dir: 90 }, { x: 6, y: 4, dir: 90 },
      { x: 5, y: 4, dir: 180 }, { x: 4, y: 4, dir: 180 }
    ],
    switches: [{ x: 4, y: 2 }],
    hintSteps: [
      { switchState: 1, dir: 270, text: "Toggle Switch once (+45°), then aim North (N) to ride the tailwinds to (6,4)." },
      { switchState: 1, dir: 180, text: "Aim West (W) with the tailwind to reach (3,4)." }
    ]
  },
  {
    id: 8,
    name: "Diagonal Loom",
    tag: "Diagonal Reflections",
    cols: 8, rows: 7,
    spool: 12.0,
    star3: 2.5, star2: 1.0,
    briefing: "Rotate the top mirror to horizontal (0°) so a North-East diagonal shot reflects South-East!",
    start: { x: 1, y: 5 },
    targets: [{ x: 7, y: 5 }, { x: 4, y: 5 }],
    mirrors: [{ x: 4, y: 2, baseAngle: 135 }],
    slag: [{ x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 3 }, { x: 4, y: 4 }],
    coolingSlag: [],
    winds: [],
    switches: [{ x: 1, y: 1 }],
    hintSteps: [
      { switchState: 1, dir: 315, text: "Toggle Switch once (+45°), then aim North-East (NE) into the mirror!" },
      { switchState: 1, dir: 180, text: "Aim West (W) to complete the loom at (4,5)." }
    ]
  },
  {
    id: 9,
    name: "Sequential Toggle",
    tag: "Multi-State Switching",
    cols: 9, rows: 7,
    spool: 14.0,
    star3: 2.5, star2: 1.0,
    briefing: "Wind the first segment at +0° before the slag cools, THEN toggle the switch to +45° for the second reflection!",
    start: { x: 1, y: 5 },
    targets: [{ x: 5, y: 1 }, { x: 7, y: 5 }],
    mirrors: [
      { x: 1, y: 1, baseAngle: 135 },
      { x: 7, y: 1, baseAngle: 0 }
    ],
    slag: [{ x: 3, y: 5 }, { x: 4, y: 5 }, { x: 5, y: 3 }],
    coolingSlag: [{ x: 3, y: 1, cooldown: 1 }],
    winds: [
      { x: 2, y: 1, dir: 0 }, { x: 3, y: 1, dir: 0 }, { x: 4, y: 1, dir: 0 },
      { x: 7, y: 2, dir: 90 }, { x: 7, y: 3, dir: 90 }, { x: 7, y: 4, dir: 90 }
    ],
    switches: [{ x: 4, y: 3 }],
    hintSteps: [
      { switchState: 0, dir: 270, text: "Keep Switch at +0° and aim North (N) to bounce onto (5,1)." },
      { switchState: 1, dir: 0, text: "Now Toggle Switch once (+45°) and aim East (E) to bounce South to (7,5)!" }
    ]
  },
  {
    id: 10,
    name: "Grand Crucible Seam",
    tag: "Master Foundry Finale",
    cols: 9, rows: 7,
    spool: 18.0,
    star3: 3.0, star2: 1.5,
    briefing: "Master Finale: Combine +0° and +45° mirror states, tailwind corridors, and cooling slag pools to weave the 4-target Grand Seam!",
    start: { x: 1, y: 5 },
    targets: [{ x: 4, y: 1 }, { x: 7, y: 4 }, { x: 4, y: 4 }, { x: 4, y: 6 }],
    mirrors: [
      { x: 1, y: 1, baseAngle: 135 },
      { x: 7, y: 1, baseAngle: 0 }
    ],
    slag: [{ x: 2, y: 5 }, { x: 3, y: 5 }, { x: 5, y: 5 }, { x: 6, y: 5 }],
    coolingSlag: [
      { x: 1, y: 3, cooldown: 1 },
      { x: 6, y: 1, cooldown: 2 }
    ],
    winds: [
      { x: 1, y: 4, dir: 270 }, { x: 1, y: 3, dir: 270 }, { x: 1, y: 2, dir: 270 },
      { x: 5, y: 1, dir: 0 }, { x: 6, y: 1, dir: 0 },
      { x: 7, y: 2, dir: 90 }, { x: 7, y: 3, dir: 90 }
    ],
    switches: [{ x: 2, y: 3 }],
    hintSteps: [
      { switchState: 0, dir: 270, text: "At +0°, aim North (N) up the tailwind to bounce onto (4,1)." },
      { switchState: 1, dir: 0, text: "Toggle Switch to +45°, then aim East (E) to bounce South onto (7,4)." },
      { switchState: 1, dir: 180, text: "Aim West (W) to wind onto (4,4)." },
      { switchState: 1, dir: 90, text: "Aim South (S) to complete the Grand Crucible Seam at (4,6)!" }
    ]
  }
];

/* =========================================================
   LOCALSTORAGE OPERATOR & PROGRESS PERSISTENCE
   ========================================================= */
const STORAGE_KEY = 'crucible_bobbin_operators_v1';
let authMode = 'login';
let currentUser = null;

function loadAllOperators() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveAllOperators(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function saveCurrentUser() {
  if (!currentUser) return;
  const ops = loadAllOperators();
  ops[currentUser.name] = currentUser;
  saveAllOperators(ops);
}

function switchAuthTab(mode) {
  authMode = mode;
  document.getElementById('tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('tab-register').classList.toggle('active', mode === 'register');
  document.getElementById('auth-submit-btn').textContent =
    mode === 'login' ? 'Enter Foundry Hall' : 'Register & Enter Foundry';
  setAuthMsg('');
}

function setAuthMsg(msg, ok = false) {
  const el = document.getElementById('auth-msg');
  el.textContent = msg;
  el.className = 'auth-msg' + (ok ? ' ok' : '');
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('op-name').value.trim().toUpperCase();
  const pass = document.getElementById('op-pass').value.trim();

  if (name.length < 2) return setAuthMsg('Callsign must be at least 2 characters.');
  if (pass.length < 3) return setAuthMsg('Passcode must be at least 3 characters.');

  const ops = loadAllOperators();

  if (authMode === 'register') {
    if (ops[name]) return setAuthMsg('Operator callsign already exists. Please login.');
    ops[name] = { name, pass, unlocked: 1, stars: {}, score: 0 };
    saveAllOperators(ops);
    currentUser = ops[name];
    setAuthMsg('Operator registered! Entering hall...', true);
    setTimeout(() => showScreen('hub-screen'), 350);
  } else {
    if (!ops[name]) return setAuthMsg('Operator not found. Switch to Register New.');
    if (ops[name].pass !== pass) return setAuthMsg('Incorrect passcode.');
    currentUser = ops[name];
    setAuthMsg('Access granted!', true);
    setTimeout(() => showScreen('hub-screen'), 250);
  }
}

function quickDemoLogin() {
  const ops = loadAllOperators();
  if (!ops['DEMO_FORGE']) {
    ops['DEMO_FORGE'] = { name: 'DEMO_FORGE', pass: 'demo', unlocked: 1, stars: {}, score: 0 };
    saveAllOperators(ops);
  }
  currentUser = ops['DEMO_FORGE'];
  showScreen('hub-screen');
}

function logoutOperator() {
  currentUser = null;
  document.getElementById('op-pass').value = '';
  setAuthMsg('');
  showScreen('login-screen');
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'hub-screen') renderHub();
  if (id === 'game-screen') {
    resizeGameCanvas();
  }
}

/* =========================================================
   HUB / 10-PHASE MISSION MAP RENDERING
   ========================================================= */
function renderHub() {
  if (!currentUser) return;
  document.getElementById('hub-op-name').textContent = currentUser.name;
  document.getElementById('hub-avatar').textContent = currentUser.name.charAt(0);

  const totalStars = Object.values(currentUser.stars || {}).reduce((a, b) => a + b, 0);
  document.getElementById('hub-stars').textContent = totalStars;
  document.getElementById('hub-score').textContent = currentUser.score || 0;

  const unlockAll = document.getElementById('unlock-all-toggle').checked;
  const grid = document.getElementById('phase-grid');
  grid.innerHTML = '';

  PHASES.forEach(p => {
    const isUnlocked = unlockAll || p.id <= (currentUser.unlocked || 1);
    const earned = (currentUser.stars && currentUser.stars[p.id]) || 0;

    const card = document.createElement('div');
    card.className = `phase-card ${!isUnlocked ? 'locked' : ''} ${earned > 0 ? 'completed' : ''}`;
    card.innerHTML = `
      <div class="phase-num">PHASE ${String(p.id).padStart(2, '0')}</div>
      <div class="phase-name">${p.name}</div>
      <div class="phase-tag">${p.tag}</div>
      <div class="stars-row">
        ${[1, 2, 3].map(s => `<span class="${s <= earned ? 'star-on' : 'star-off'}">★</span>`).join('')}
        ${!isUnlocked ? '<span style="float:right; font-size:0.85rem;">🔒</span>' : ''}
      </div>
    `;
    if (isUnlocked) {
      card.onclick = () => startPhase(p.id);
    }
    grid.appendChild(card);
  });
}

/* =========================================================
   GAMEPLAY STATE & ENGINE
   ========================================================= */
let state = null;
let hoverDir = null;
let hoverPreview = null;
let hintHighlightDir = null;
let animTime = 0;
let sparks = [];

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
let layout = { tileSize: 64, offsetX: 0, offsetY: 0 };

function startPhase(phaseId) {
  const phase = PHASES.find(p => p.id === phaseId);
  if (!phase) return;

  state = {
    phase,
    currentPos: { ...phase.start },
    woundTargets: new Set(),
    segments: [], // Array of { points: [{x,y}], cost }
    spoolRemaining: phase.spool,
    switchState: 0, // 0..3 (multiplied by 45 deg)
    visualMirrorOffset: 0, // smooth animation angle
    coolingSlag: phase.coolingSlag.map(c => ({ ...c })),
    moves: 0,
    history: [],
    ended: false
  };

  hoverDir = null;
  hoverPreview = null;
  hintHighlightDir = null;
  document.getElementById('hud-hint-text').textContent = '';

  showScreen('game-screen');
  updateHUD();
}

function resetPhase() {
  if (!state) return;
  SoundFX.switchClank();
  startPhase(state.phase.id);
}

function returnToHub() {
  closeModal('result-modal');
  showScreen('hub-screen');
}

function updateHUD() {
  if (!state) return;
  const p = state.phase;
  document.getElementById('hud-phase-title').textContent = `Phase ${p.id}: ${p.name}`;
  document.getElementById('hud-bobbins').textContent =
    `Bobbins Wound: ${state.woundTargets.size} / ${p.targets.length}`;
  document.getElementById('hud-spool-text').textContent =
    `${state.spoolRemaining.toFixed(1)}m / ${p.spool.toFixed(1)}m`;

  const pct = Math.max(0, Math.min(100, (state.spoolRemaining / p.spool) * 100));
  const fill = document.getElementById('hud-spool-fill');
  fill.style.width = pct + '%';
  fill.style.background = pct < 25
    ? 'linear-gradient(90deg, #dc2626, #f97316)'
    : 'linear-gradient(90deg, #ff5e1a, #ffb833)';

  document.getElementById('hud-switch-deg').textContent = `+${(state.switchState * 45) % 180}°`;
  document.getElementById('hud-moves').textContent = state.moves;
  document.getElementById('hud-briefing').textContent = p.briefing;
}

function getWindAt(x, y) {
  return state.phase.winds.find(w => w.x === x && w.y === y) || null;
}

function getMirrorAt(x, y) {
  return state.phase.mirrors.find(m => m.x === x && m.y === y) || null;
}

function isSlagAt(x, y) {
  if (state.phase.slag.some(s => s.x === x && s.y === y)) return true;
  const dyn = state.coolingSlag.find(c => c.x === x && c.y === y);
  if (dyn && dyn.cooldown <= 0) return true;
  return false;
}

function getTargetIndexAt(x, y) {
  return state.phase.targets.findIndex(t => t.x === x && t.y === y);
}

/* =========================================================
   RAYCASTING & TRAJECTORY SIMULATION
   ========================================================= */
function simulateRay(startPos, startDir) {
  const p = state.phase;
  let cx = startPos.x;
  let cy = startPos.y;
  let dir = startDir;
  let bounces = 0;
  let totalCost = 0;
  const points = [{ x: cx, y: cy, stepCost: 0 }];
  let hitTargetIdx = -1;
  let blockedReason = null;

  for (let step = 0; step < 32; step++) {
    const d = DIRS[dir];
    const nx = cx + d.dx;
    const ny = cy + d.dy;

    // Out of bounds
    if (nx < 0 || nx >= p.cols || ny < 0 || ny >= p.rows) {
      blockedReason = 'WALL';
      break;
    }

    // Slag crust check
    if (isSlagAt(nx, ny)) {
      points.push({ x: nx, y: ny, stepCost: 1, blocked: true });
      blockedReason = 'SLAG';
      break;
    }

    // Wind cost calculation
    const wind = getWindAt(nx, ny);
    let stepCost = 1.0;
    let windType = 'neutral';
    if (wind) {
      if (wind.dir === dir) {
        stepCost = 0.5;
        windType = 'tail';
      } else if ((wind.dir + 180) % 360 === dir) {
        stepCost = 1.5;
        windType = 'head';
      }
    }

    totalCost += stepCost;
    points.push({ x: nx, y: ny, stepCost, windType });
    cx = nx;
    cy = ny;

    // Check Mirror
    const mirror = getMirrorAt(cx, cy);
    if (mirror) {
      const mAngle = (mirror.baseAngle + state.switchState * 45) % 180;
      const nextDir = reflectAngle(dir, mAngle);
      if (nextDir === null) {
        blockedReason = 'MIRROR EDGE';
        break;
      }
      dir = nextDir;
      bounces++;
      if (bounces > 8) {
        blockedReason = 'LOOP';
        break;
      }
      continue;
    }

    // Check Target Bobbin
    const tIdx = getTargetIndexAt(cx, cy);
    if (tIdx !== -1 && !state.woundTargets.has(tIdx)) {
      hitTargetIdx = tIdx;
      break;
    }
  }

  const valid = hitTargetIdx !== -1 && totalCost <= state.spoolRemaining + 1e-6;
  return {
    points,
    totalCost,
    hitTargetIdx,
    valid,
    blockedReason: hitTargetIdx !== -1 && !valid ? 'LOW SPOOL' : blockedReason
  };
}

function executeWind(dir) {
  if (!state || state.ended) return;
  const sim = simulateRay(state.currentPos, dir);
  if (!sim.valid) {
    SoundFX.slagSizzle();
    spawnSparks(
      layout.offsetX + (state.currentPos.x + 0.5) * layout.tileSize,
      layout.offsetY + (state.currentPos.y + 0.5) * layout.tileSize,
      '#ef4444', 10
    );
    return;
  }

  // Save snapshot for Undo
  state.history.push({
    currentPos: { ...state.currentPos },
    woundTargets: new Set(state.woundTargets),
    segments: state.segments.map(s => ({ ...s })),
    spoolRemaining: state.spoolRemaining,
    switchState: state.switchState,
    coolingSlag: state.coolingSlag.map(c => ({ ...c })),
    moves: state.moves
  });

  // Apply wind
  state.segments.push({ points: sim.points, cost: sim.totalCost });
  state.spoolRemaining = Math.max(0, +(state.spoolRemaining - sim.totalCost).toFixed(2));
  state.woundTargets.add(sim.hitTargetIdx);
  const lastPt = sim.points[sim.points.length - 1];
  state.currentPos = { x: lastPt.x, y: lastPt.y };
  state.moves++;
  hintHighlightDir = null;
  document.getElementById('hud-hint-text').textContent = '';

  // Tick dynamic cooling slag
  let anyCooled = false;
  state.coolingSlag.forEach(c => {
    if (c.cooldown > 0) {
      c.cooldown--;
      if (c.cooldown === 0) anyCooled = true;
    }
  });

  SoundFX.windZip();
  setTimeout(() => SoundFX.bobbinLock(), 90);
  if (anyCooled) setTimeout(() => SoundFX.slagSizzle(), 160);

  spawnSparks(
    layout.offsetX + (lastPt.x + 0.5) * layout.tileSize,
    layout.offsetY + (lastPt.y + 0.5) * layout.tileSize,
    '#ffb833', 18
  );

  updateHUD();
  checkPhaseOutcome();
}

function toggleMirrorSwitch() {
  if (!state || state.ended) return;
  state.switchState = (state.switchState + 1) % 4;
  SoundFX.switchClank();

  // Spawn sparks on all mirrors
  state.phase.mirrors.forEach(m => {
    spawnSparks(
      layout.offsetX + (m.x + 0.5) * layout.tileSize,
      layout.offsetY + (m.y + 0.5) * layout.tileSize,
      '#38bdf8', 10
    );
  });

  if (hoverDir !== null) {
    hoverPreview = simulateRay(state.currentPos, hoverDir);
  }
  updateHUD();
}

function undoMove() {
  if (!state || state.history.length === 0) return;
  const prev = state.history.pop();
  state.currentPos = prev.currentPos;
  state.woundTargets = prev.woundTargets;
  state.segments = prev.segments;
  state.spoolRemaining = prev.spoolRemaining;
  state.switchState = prev.switchState;
  state.coolingSlag = prev.coolingSlag;
  state.moves = prev.moves;
  state.ended = false;
  closeModal('result-modal');
  SoundFX.switchClank();
  updateHUD();
}

function showHint() {
  if (!state || state.ended) return;
  const step = state.phase.hintSteps[state.moves] || state.phase.hintSteps[state.phase.hintSteps.length - 1];
  if (!step) return;
  hintHighlightDir = step.dir;
  document.getElementById('hud-hint-text').textContent = `HINT: ${step.text}`;
}

function checkPhaseOutcome() {
  const p = state.phase;

  // Victory check
  if (state.woundTargets.size === p.targets.length) {
    state.ended = true;
    SoundFX.victory();

    let stars = 1;
    if (state.spoolRemaining >= p.star3) stars = 3;
    else if (state.spoolRemaining >= p.star2) stars = 2;

    if (currentUser) {
      const prevStars = (currentUser.stars && currentUser.stars[p.id]) || 0;
      if (stars > prevStars) {
        currentUser.stars[p.id] = stars;
      }
      currentUser.score = (currentUser.score || 0) + Math.round(500 * stars + state.spoolRemaining * 50);
      if (p.id >= (currentUser.unlocked || 1) && p.id < PHASES.length) {
        currentUser.unlocked = p.id + 1;
      }
      saveCurrentUser();
    }

    const isFinale = p.id === PHASES.length;
    openResultModal(
      isFinale ? '🏆 GRAND CRUCIBLE MASTER!' : `Phase ${p.id} Seam Complete!`,
      '★'.repeat(stars) + '☆'.repeat(3 - stars),
      `Spool remaining: ${state.spoolRemaining.toFixed(1)}m • Moves: ${state.moves}` +
        (isFinale ? '\nYou have mastered all 10 Foundry Smelting Halls!' : ''),
      [
        !isFinale
          ? { label: `Next: Phase ${p.id + 1} ➔`, cls: 'btn-primary', fn: () => { closeModal('result-modal'); startPhase(p.id + 1); } }
          : { label: 'Replay Phase 10', cls: 'btn-primary', fn: () => { closeModal('result-modal'); resetPhase(); } },
        { label: 'Phase Map', cls: '', fn: returnToHub }
      ]
    );
    return;
  }

  // Check if any valid move exists
  let anyValid = false;
  for (let sw = 0; sw < 4; sw++) {
    const saved = state.switchState;
    state.switchState = sw;
    for (const a of DIR_ANGLES) {
      if (simulateRay(state.currentPos, a).valid) {
        anyValid = true;
        break;
      }
    }
    state.switchState = saved;
    if (anyValid) break;
  }

  if (!anyValid) {
    state.ended = true;
    SoundFX.slagSizzle();
    openResultModal(
      'Spool Depleted / Path Blocked',
      '✕',
      'No remaining reachable bobbins within your spool budget. Undo your last wind or reset the phase.',
      [
        { label: '↩ Undo Move', cls: 'btn-cyan', fn: undoMove },
        { label: '⟳ Retry Phase', cls: 'btn-primary', fn: () => { closeModal('result-modal'); resetPhase(); } }
      ]
    );
  }
}

/* =========================================================
   MODALS & SOUND TOGGLE
   ========================================================= */
function openResultModal(title, starsStr, desc, actions) {
  document.getElementById('res-title').textContent = title;
  document.getElementById('res-stars').textContent = starsStr;
  document.getElementById('res-desc').textContent = desc;
  const wrap = document.getElementById('res-actions');
  wrap.innerHTML = '';
  actions.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'btn ' + (a.cls || '');
    btn.textContent = a.label;
    btn.onclick = a.fn;
    wrap.appendChild(btn);
  });
  document.getElementById('result-modal').classList.add('open');
}

function openHowToPlay() {
  document.getElementById('how-modal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function toggleSound() {
  const on = SoundFX.toggle();
  document.getElementById('hub-sound-btn').textContent = on ? '🔊 Sound: ON' : '🔇 Sound: OFF';
  document.getElementById('game-sound-btn').textContent = on ? '🔊 Sound' : '🔇 Muted';
}

/* =========================================================
   INPUT HANDLING (MOUSE, TOUCH, KEYBOARD)
   ========================================================= */
function getGridFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  const mx = clientX - rect.left;
  const my = clientY - rect.top;
  const gx = Math.floor((mx - layout.offsetX) / layout.tileSize);
  const gy = Math.floor((my - layout.offsetY) / layout.tileSize);
  return { mx, my, gx, gy };
}

function computeAimDirection(mx, my) {
  if (!state) return null;
  const cx = layout.offsetX + (state.currentPos.x + 0.5) * layout.tileSize;
  const cy = layout.offsetY + (state.currentPos.y + 0.5) * layout.tileSize;
  const dx = mx - cx;
  const dy = my - cy;
  if (Math.hypot(dx, dy) < layout.tileSize * 0.25) return null;
  let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (deg < 0) deg += 360;
  return (Math.round(deg / 45) * 45) % 360;
}

canvas.addEventListener('mousemove', e => {
  if (!state || state.ended) return;
  const { mx, my } = getGridFromEvent(e);
  hoverDir = computeAimDirection(mx, my);
  hoverPreview = hoverDir !== null ? simulateRay(state.currentPos, hoverDir) : null;
});

canvas.addEventListener('mouseleave', () => {
  hoverDir = null;
  hoverPreview = null;
});

canvas.addEventListener('click', e => {
  if (!state || state.ended) return;
  const { mx, my, gx, gy } = getGridFromEvent(e);

  // Check if clicked on an in-grid Switch tile
  if (state.phase.switches.some(s => s.x === gx && s.y === gy)) {
    toggleMirrorSwitch();
    return;
  }

  const dir = computeAimDirection(mx, my);
  if (dir !== null) {
    executeWind(dir);
  }
});

canvas.addEventListener('touchstart', e => {
  if (!state || state.ended) return;
  const { mx, my, gx, gy } = getGridFromEvent(e);
  if (state.phase.switches.some(s => s.x === gx && s.y === gy)) {
    toggleMirrorSwitch();
    return;
  }
  hoverDir = computeAimDirection(mx, my);
  hoverPreview = hoverDir !== null ? simulateRay(state.currentPos, hoverDir) : null;
}, { passive: true });

canvas.addEventListener('touchend', () => {
  if (!state || state.ended) return;
  if (hoverDir !== null) {
    executeWind(hoverDir);
  }
});

window.addEventListener('keydown', e => {
  if (!document.getElementById('game-screen').classList.contains('active')) return;
  if (e.code === 'Space') {
    e.preventDefault();
    toggleMirrorSwitch();
  } else if (e.key === 'z' || e.key === 'Z') {
    undoMove();
  } else if (e.key === 'r' || e.key === 'R') {
    resetPhase();
  } else if (e.key === 'h' || e.key === 'H') {
    showHint();
  } else if (e.key === 'Enter' && hoverDir !== null) {
    executeWind(hoverDir);
  } else {
    const keyMap = {
      ArrowRight: 0, d: 0, D: 0,
      ArrowDown: 90, s: 90, S: 90,
      ArrowLeft: 180, a: 180, A: 180,
      ArrowUp: 270, w: 270, W: 270,
      e: 315, E: 315,
      q: 225, Q: 225,
      c: 45, C: 45
    };
    if (keyMap[e.key] !== undefined) {
      e.preventDefault();
      hoverDir = keyMap[e.key];
      hoverPreview = simulateRay(state.currentPos, hoverDir);
    }
  }
});

/* =========================================================
   CANVAS RENDERING & PARTICLE EFFECTS
   ========================================================= */
function resizeGameCanvas() {
  const stage = document.getElementById('canvas-stage');
  const dpr = window.devicePixelRatio || 1;
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (state) {
    const pad = 24;
    const ts = Math.floor(Math.min((w - pad * 2) / state.phase.cols, (h - pad * 2) / state.phase.rows));
    layout.tileSize = Math.max(36, ts);
    layout.offsetX = Math.floor((w - layout.tileSize * state.phase.cols) / 2);
    layout.offsetY = Math.floor((h - layout.tileSize * state.phase.rows) / 2);
  }
}

window.addEventListener('resize', resizeGameCanvas);

function spawnSparks(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 1.2 + Math.random() * 3.5;
    sparks.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 1,
      color
    });
  }
}

function tileCenter(gx, gy) {
  return {
    x: layout.offsetX + (gx + 0.5) * layout.tileSize,
    y: layout.offsetY + (gy + 0.5) * layout.tileSize
  };
}

function drawGame(dt) {
  if (!state) return;
  const p = state.phase;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const ts = layout.tileSize;

  // Smooth mirror angle interpolation
  const targetOffset = state.switchState * 45;
  let diff = targetOffset - state.visualMirrorOffset;
  if (diff < -90) diff += 180;
  if (diff > 90) diff -= 180;
  state.visualMirrorOffset += diff * Math.min(1, dt * 14);

  ctx.clearRect(0, 0, w, h);

  // 1. Cast-iron grid tiles
  for (let y = 0; y < p.rows; y++) {
    for (let x = 0; x < p.cols; x++) {
      const rx = layout.offsetX + x * ts;
      const ry = layout.offsetY + y * ts;
      ctx.fillStyle = (x + y) % 2 === 0 ? '#1b1512' : '#17110f';
      ctx.fillRect(rx + 1, ry + 1, ts - 2, ts - 2);
      ctx.strokeStyle = '#2d231e';
      ctx.lineWidth = 1;
      ctx.strokeRect(rx + 1, ry + 1, ts - 2, ts - 2);
    }
  }

  // 2. Thermal Wind Drafts
  p.winds.forEach(wind => {
    const c = tileCenter(wind.x, wind.y);
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate((wind.dir * Math.PI) / 180);
    ctx.fillStyle = 'rgba(34, 197, 94, 0.11)';
    ctx.fillRect(-ts * 0.46, -ts * 0.46, ts * 0.92, ts * 0.92);

    // Animated airflow chevrons
    const shift = ((animTime * 28) % (ts * 0.5)) - ts * 0.25;
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.65)';
    ctx.lineWidth = 2.2;
    for (let i = -1; i <= 1; i++) {
      const ox = shift + i * (ts * 0.24);
      if (Math.abs(ox) < ts * 0.36) {
        ctx.beginPath();
        ctx.moveTo(ox - 5, -7);
        ctx.lineTo(ox + 3, 0);
        ctx.lineTo(ox - 5, 7);
        ctx.stroke();
      }
    }
    ctx.restore();
  });

  // 3. Static Cooling Slag Crusts
  p.slag.forEach(s => drawSlagTile(s.x, s.y, 0));

  // 4. Dynamic Cooling Slag Pools
  state.coolingSlag.forEach(c => drawSlagTile(c.x, c.y, c.cooldown));

  // 5. In-grid Foundry Switch tiles
  p.switches.forEach(sw => {
    const c = tileCenter(sw.x, sw.y);
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.fillStyle = '#0f293a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, ts * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e0f2fe';
    ctx.font = `bold ${Math.floor(ts * 0.22)}px Consolas`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('45°', 0, 0);
    ctx.restore();
  });

  // 6. Wound Golden Thread Segments
  state.segments.forEach(seg => {
    ctx.save();
    ctx.strokeStyle = '#ffb833';
    ctx.shadowColor = '#ff7b00';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    seg.points.forEach((pt, idx) => {
      const c = tileCenter(pt.x, pt.y);
      if (idx === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.stroke();
    ctx.restore();
  });

  // 7. Live Trajectory Preview Beam
  if (hoverPreview && !state.ended) {
    ctx.save();
    const color = hoverPreview.valid ? '#4ade80' : '#f87171';
    ctx.strokeStyle = color;
    ctx.setLineDash([7, 6]);
    ctx.lineDashOffset = -animTime * 35;
    ctx.lineWidth = 3;
    ctx.beginPath();
    hoverPreview.points.forEach((pt, idx) => {
      const c = tileCenter(pt.x, pt.y);
      if (idx === 0) ctx.moveTo(c.x, c.y);
      else ctx.lineTo(c.x, c.y);
    });
    ctx.stroke();
    ctx.restore();

    // Cost / Status Badge at end of preview
    const endPt = hoverPreview.points[hoverPreview.points.length - 1];
    const ec = tileCenter(endPt.x, endPt.y);
    const label = hoverPreview.valid
      ? `-${hoverPreview.totalCost.toFixed(1)}m`
      : (hoverPreview.blockedReason || 'NO TARGET');
    ctx.save();
    ctx.font = 'bold 12px Consolas';
    const tw = ctx.measureText(label).width + 14;
    ctx.fillStyle = hoverPreview.valid ? 'rgba(21, 128, 61, 0.92)' : 'rgba(185, 28, 28, 0.92)';
    ctx.beginPath();
    ctx.roundRect(ec.x - tw / 2, ec.y - ts * 0.52, tw, 20, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, ec.x, ec.y - ts * 0.52 + 10);
    ctx.restore();
  }

  // 8. Hint Direction Arrow
  if (hintHighlightDir !== null && !state.ended) {
    const c = tileCenter(state.currentPos.x, state.currentPos.y);
    const rad = (hintHighlightDir * Math.PI) / 180;
    const pulse = 1 + Math.sin(animTime * 6) * 0.12;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(rad);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ts * 0.35, 0);
    ctx.lineTo(ts * 0.78 * pulse, 0);
    ctx.lineTo(ts * 0.62 * pulse, -9);
    ctx.moveTo(ts * 0.78 * pulse, 0);
    ctx.lineTo(ts * 0.62 * pulse, 9);
    ctx.stroke();
    ctx.restore();
  }

  // 9. 45-Degree Rotating Mirror Panels
  p.mirrors.forEach(m => {
    const c = tileCenter(m.x, m.y);
    const angle = ((m.baseAngle + state.visualMirrorOffset) * Math.PI) / 180;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(angle);
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-ts * 0.36, 0);
    ctx.lineTo(ts * 0.36, 0);
    ctx.stroke();
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  });

  // 10. Bobbins (Start & Targets)
  drawBobbin(p.start.x, p.start.y, 'start');
  p.targets.forEach((t, idx) => {
    drawBobbin(t.x, t.y, state.woundTargets.has(idx) ? 'wound' : 'target');
  });

  // Active Bobbin Ring
  const ac = tileCenter(state.currentPos.x, state.currentPos.y);
  ctx.save();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(ac.x, ac.y, ts * (0.34 + Math.sin(animTime * 5) * 0.04), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 11. Sparks
  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.life -= dt * 2.2;
    if (sp.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    ctx.fillStyle = sp.color;
    ctx.globalAlpha = sp.life;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawSlagTile(gx, gy, cooldown) {
  const ts = layout.tileSize;
  const rx = layout.offsetX + gx * ts + 4;
  const ry = layout.offsetY + gy * ts + 4;
  const sz = ts - 8;

  ctx.save();
  if (cooldown <= 0) {
    // Hardened obsidian slag crust
    ctx.fillStyle = '#292524';
    ctx.strokeStyle = '#57534e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(rx, ry, sz, sz, 8);
    ctx.fill();
    ctx.stroke();
    // Lava crack
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rx + sz * 0.2, ry + sz * 0.3);
    ctx.lineTo(rx + sz * 0.5, ry + sz * 0.55);
    ctx.lineTo(rx + sz * 0.8, ry + sz * 0.25);
    ctx.stroke();
  } else {
    // Dynamic molten pool with countdown
    ctx.fillStyle = 'rgba(234, 88, 12, 0.28)';
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(rx, ry, sz, sz, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${Math.floor(ts * 0.34)}px Consolas`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(cooldown), rx + sz / 2, ry + sz / 2);
  }
  ctx.restore();
}

function drawBobbin(gx, gy, kind) {
  const c = tileCenter(gx, gy);
  const r = layout.tileSize * 0.26;
  ctx.save();
  ctx.beginPath();
  ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
  if (kind === 'target') {
    ctx.fillStyle = '#2a1a12';
    ctx.strokeStyle = '#ffb833';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ff7b00';
    ctx.shadowBlur = 10;
  } else {
    ctx.fillStyle = '#ffb833';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#ffb833';
    ctx.shadowBlur = 12;
  }
  ctx.fill();
  ctx.stroke();

  // Inner brass hub
  ctx.fillStyle = '#1a120e';
  ctx.beginPath();
  ctx.arc(c.x, c.y, r * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* =========================================================
   AMBIENT FOUNDRY EMBERS & MAIN LOOP
   ========================================================= */
const emberCanvas = document.getElementById('ember-bg');
const eCtx = emberCanvas.getContext('2d');
const embers = Array.from({ length: 40 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 1 + Math.random() * 2.2,
  vy: 0.4 + Math.random() * 1.1,
  vx: (Math.random() - 0.5) * 0.4
}));

function resizeEmbers() {
  emberCanvas.width = window.innerWidth;
  emberCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeEmbers);
resizeEmbers();

let lastTime = performance.now();
function mainLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  animTime += dt;

  // Ambient embers
  eCtx.clearRect(0, 0, emberCanvas.width, emberCanvas.height);
  embers.forEach(em => {
    em.y -= em.vy;
    em.x += em.vx;
    if (em.y < -10) {
      em.y = emberCanvas.height + 10;
      em.x = Math.random() * emberCanvas.width;
    }
    eCtx.fillStyle = 'rgba(255, 130, 30, 0.7)';
    eCtx.beginPath();
    eCtx.arc(em.x, em.y, em.r, 0, Math.PI * 2);
    eCtx.fill();
  });

  // Gameplay canvas
  if (document.getElementById('game-screen').classList.contains('active')) {
    drawGame(dt);
  }

  requestAnimationFrame(mainLoop);
}

window.onload = () => {
  requestAnimationFrame(mainLoop);
};