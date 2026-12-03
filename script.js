// [G1670] Crucible Bobbin — 10 Verified Foundry Phases

const PHASES = [
  {
    id: 1,
    name: "Ignition Seam",
    subtitle: "Learn basic bobbin winding across the smelting hall.",
    cols: 7,
    rows: 5,
    spool: 8,
    start: { x: 1, y: 2 },
    targets: [
      { x: 5, y: 2 },
      { x: 5, y: 4 }
    ],
    mirrors: [],
    winds: [],
    crusts: [],
    coolingSlag: [],
    hint: "Aim East from the glowing bobbin to wind (5,2), then aim South to complete the seam at (5,4)."
  },
  {
    id: 2,
    name: "Foundry Tailwind",
    subtitle: "Ride thermal wind lanes to cut spool tension cost in half (0.5x).",
    cols: 7,
    rows: 5,
    spool: 9,
    start: { x: 0, y: 1 },
    targets: [
      { x: 6, y: 1 },
      { x: 6, y: 3 },
      { x: 2, y: 3 }
    ],
    mirrors: [],
    winds: [
      { x: 1, y: 1, dir: 0 }, { x: 2, y: 1, dir: 0 }, { x: 3, y: 1, dir: 0 },
      { x: 4, y: 1, dir: 0 }, { x: 5, y: 1, dir: 0 },
      { x: 5, y: 3, dir: 4 }, { x: 4, y: 3, dir: 4 }, { x: 3, y: 3, dir: 4 }
    ],
    crusts: [],
    coolingSlag: [],
    hint: "Follow the wind arrows: East along row 1, South to (6,3), then ride the West tailwind to (2,3)."
  },
  {
    id: 3,
    name: "Slag Crucible",
    subtitle: "Avoid hardened slag crusts using 45° diagonal casts.",
    cols: 7,
    rows: 5,
    spool: 10,
    start: { x: 1, y: 4 },
    targets: [
      { x: 1, y: 1 },
      { x: 4, y: 4 },
      { x: 6, y: 2 }
    ],
    mirrors: [],
    winds: [],
    crusts: [
      { x: 2, y: 4 },
      { x: 3, y: 4 },
      { x: 3, y: 2 }
    ],
    coolingSlag: [],
    hint: "Go North to (1,1), cast South-East diagonally past the crusts to (4,4), then North-East to (6,2)."
  },
  {
    id: 4,
    name: "Mirror Forge (45°)",
    subtitle: "Toggle the switch to rotate the mirror panel +45° and bounce the thread.",
    cols: 7,
    rows: 5,
    spool: 7,
    start: { x: 1, y: 3 },
    targets: [
      { x: 5, y: 1 }
    ],
    mirrors: [
      { x: 5, y: 3, ori: 2 } // Starts vertical | ; 1 toggle -> / (ori 3)
    ],
    winds: [],
    crusts: [
      { x: 2, y: 2 },
      { x: 3, y: 2 },
      { x: 4, y: 2 }
    ],
    coolingSlag: [],
    hint: "Press Space (or Toggle Switch) once so the mirror rotates to '/', then cast East into the mirror."
  },
  {
    id: 5,
    name: "Twin Reflectors",
    subtitle: "Chain two synchronized 45° mirrors across thermal wind lanes.",
    cols: 7,
    rows: 5,
    spool: 8,
    start: { x: 0, y: 4 },
    targets: [
      { x: 6, y: 0 }
    ],
    mirrors: [
      { x: 4, y: 4, ori: 2 }, // 1 toggle -> / (ori 3)
      { x: 4, y: 0, ori: 2 }  // 1 toggle -> / (ori 3)
    ],
    winds: [
      { x: 1, y: 4, dir: 0 }, { x: 2, y: 4, dir: 0 }, { x: 3, y: 4, dir: 0 },
      { x: 4, y: 3, dir: 6 }, { x: 4, y: 2, dir: 6 }, { x: 4, y: 1, dir: 6 }
    ],
    crusts: [
      { x: 2, y: 2 },
      { x: 3, y: 1 }
    ],
    coolingSlag: [],
    hint: "Toggle the switch once to align both mirrors to '/', then cast East for a double-bounce strike."
  },
  {
    id: 6,
    name: "Cooling Crusts",
    subtitle: "Molten slag pools harden after their countdown reaches zero. Plan your order!",
    cols: 7,
    rows: 5,
    spool: 14,
    start: { x: 0, y: 2 },
    targets: [
      { x: 0, y: 0 },
      { x: 6, y: 0 },
      { x: 6, y: 4 },
      { x: 0, y: 4 }
    ],
    mirrors: [],
    winds: [
      { x: 1, y: 0, dir: 0 }, { x: 2, y: 0, dir: 0 }, { x: 4, y: 0, dir: 0 }, { x: 5, y: 0, dir: 0 },
      { x: 5, y: 4, dir: 4 }, { x: 4, y: 4, dir: 4 }, { x: 3, y: 4, dir: 4 }, { x: 2, y: 4, dir: 4 }, { x: 1, y: 4, dir: 4 }
    ],
    crusts: [
      { x: 3, y: 2 }
    ],
    coolingSlag: [
      { x: 3, y: 0, timer: 2 } // Hardens after 2 moves!
    ],
    hint: "Head North first to (0,0), cross the cooling slag East to (6,0) before it hardens, then South and West."
  },
  {
    id: 7,
    name: "Crosswind Array",
    subtitle: "Use a perimeter wind loop and angled reflector to conserve spool.",
    cols: 7,
    rows: 5,
    spool: 11,
    start: { x: 0, y: 0 },
    targets: [
      { x: 6, y: 4 },
      { x: 0, y: 4 }
    ],
    mirrors: [
      { x: 6, y: 0, ori: 0 } // 1 toggle -> \ (ori 1)
    ],
    winds: [
      { x: 1, y: 0, dir: 0 }, { x: 2, y: 0, dir: 0 }, { x: 3, y: 0, dir: 0 }, { x: 4, y: 0, dir: 0 }, { x: 5, y: 0, dir: 0 },
      { x: 6, y: 1, dir: 2 }, { x: 6, y: 2, dir: 2 }, { x: 6, y: 3, dir: 2 },
      { x: 5, y: 4, dir: 4 }, { x: 4, y: 4, dir: 4 }, { x: 3, y: 4, dir: 4 }, { x: 2, y: 4, dir: 4 }, { x: 1, y: 4, dir: 4 }
    ],
    crusts: [
      { x: 0, y: 2 },
      { x: 2, y: 2 },
      { x: 3, y: 3 }
    ],
    coolingSlag: [],
    hint: "Toggle once so (6,0) becomes '\\'. Cast East to bounce South into (6,4), then ride the West wind to (0,4)."
  },
  {
    id: 8,
    name: "Diagonal Loom",
    subtitle: "Reflect diagonal threads off horizontal and vertical mirrors.",
    cols: 7,
    rows: 5,
    spool: 8,
    start: { x: 0, y: 4 },
    targets: [
      { x: 4, y: 4 },
      { x: 4, y: 0 }
    ],
    mirrors: [
      { x: 2, y: 2, ori: 3 }, // 1 toggle -> — (ori 0)
      { x: 6, y: 2, ori: 1 }  // 1 toggle -> | (ori 2)
    ],
    winds: [
      { x: 1, y: 3, dir: 7 },
      { x: 3, y: 3, dir: 1 },
      { x: 5, y: 3, dir: 7 },
      { x: 5, y: 1, dir: 5 }
    ],
    crusts: [
      { x: 2, y: 4 },
      { x: 4, y: 2 },
      { x: 1, y: 1 }
    ],
    coolingSlag: [],
    hint: "Toggle once (mirrors become '—' and '|'). Cast North-East to bounce into (4,4), then North-East again to reach (4,0)."
  },
  {
    id: 9,
    name: "Sequential Toggle",
    subtitle: "Wind first, then toggle mid-phase to re-align mirrors before slag hardens.",
    cols: 7,
    rows: 5,
    spool: 10,
    start: { x: 0, y: 1 },
    targets: [
      { x: 3, y: 4 },
      { x: 6, y: 1 }
    ],
    mirrors: [
      { x: 3, y: 1, ori: 1 }, // Ready at \ for Move 1
      { x: 6, y: 4, ori: 2 }  // Toggle once after Move 1 -> / for Move 2
    ],
    winds: [
      { x: 1, y: 1, dir: 0 }, { x: 2, y: 1, dir: 0 },
      { x: 4, y: 4, dir: 0 }, { x: 5, y: 4, dir: 0 },
      { x: 6, y: 3, dir: 6 }, { x: 6, y: 2, dir: 6 }
    ],
    crusts: [
      { x: 1, y: 2 },
      { x: 4, y: 2 },
      { x: 5, y: 2 }
    ],
    coolingSlag: [
      { x: 3, y: 2, timer: 1 } // Must cross on Move 1!
    ],
    hint: "Do NOT toggle first! Cast East immediately to bounce through the cooling slag to (3,4). Then toggle once and cast East."
  },
  {
    id: 10,
    name: "Grand Crucible Seam",
    subtitle: "Master finale: combine sequential 45° toggles, diagonal mirrors, winds, and cooling crusts.",
    cols: 7,
    rows: 5,
    spool: 16,
    start: { x: 0, y: 0 },
    targets: [
      { x: 3, y: 2 },
      { x: 6, y: 0 },
      { x: 0, y: 2 },
      { x: 0, y: 4 }
    ],
    mirrors: [
      { x: 3, y: 0, ori: 1 }, // Move 1: \
      { x: 6, y: 2, ori: 2 }, // Move 2 (after 1 toggle): /
      { x: 2, y: 4, ori: 2 }  // Move 3 (after 2 toggles): —
    ],
    winds: [
      { x: 1, y: 0, dir: 0 }, { x: 2, y: 0, dir: 0 },
      { x: 4, y: 2, dir: 0 }, { x: 6, y: 1, dir: 6 },
      { x: 5, y: 1, dir: 3 }, { x: 3, y: 3, dir: 3 },
      { x: 1, y: 3, dir: 5 }
    ],
    crusts: [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 2 },
      { x: 5, y: 3 }
    ],
    coolingSlag: [
      { x: 3, y: 1, timer: 1 }, // Cross on Move 1
      { x: 5, y: 2, timer: 2 }  // Cross on Move 2
    ],
    hint: "1) Cast East to (3,2). 2) Toggle once, cast East to (6,0). 3) Toggle again, cast South-West to bounce into (0,2). 4) Cast South to (0,4)."
  }
];
// =========================================================================
// [G1670] CRUCIBLE BOBBIN — CORE GAME ENGINE (Vanilla JS)
// =========================================================================

// 8 Compass Directions clockwise starting from East (0 = E, 1 = SE, ..., 7 = NE)
const DIRS = [
  { dx: 1, dy: 0 },   // 0: East
  { dx: 1, dy: 1 },   // 1: South-East
  { dx: 0, dy: 1 },   // 2: South
  { dx: -1, dy: 1 },  // 3: South-West
  { dx: -1, dy: 0 },  // 4: West
  { dx: -1, dy: -1 }, // 5: North-West
  { dx: 0, dy: -1 },  // 6: North
  { dx: 1, dy: -1 }   // 7: North-East
];

const CELL = 110; // 7 * 110 = 770px, 5 * 110 = 550px
const STORAGE_KEY = "g1670_crucible_operators_v1";

// ================= AUDIO SYNTHESIZER (WEB AUDIO API) =================
const SoundFX = {
  ctx: null,
  muted: false,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  },
  playTone(freq, endFreq, duration, type = "sine", vol = 0.12) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), this.ctx.currentTime + duration);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },
  wind() { this.playTone(220, 520, 0.22, "triangle", 0.14); },
  switchToggle() { this.playTone(340, 260, 0.12, "square", 0.08); },
  blocked() { this.playTone(150, 90, 0.14, "sawtooth", 0.09); },
  win() {
    this.playTone(440, 554, 0.15, "triangle", 0.14);
    setTimeout(() => this.playTone(554, 659, 0.18, "triangle", 0.14), 120);
    setTimeout(() => this.playTone(659, 880, 0.3, "triangle", 0.16), 240);
  },
  fail() {
    this.playTone(260, 140, 0.35, "sawtooth", 0.12);
  }
};

// ================= APPLICATION STATE =================
const App = {
  authMode: "login", // "login" | "register"
  currentUser: null,
  unlockAll: false,
  phaseIndex: 0,
  state: null,
  history: [],
  hoverDir: null,
  previewRay: null,
  animTime: 0,
  sparks: []
};

// ================= DOM REFERENCES =================
const screens = {
  auth: document.getElementById("auth-screen"),
  map: document.getElementById("map-screen"),
  game: document.getElementById("game-screen")
};

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// ================= OPERATOR STORAGE =================
function loadOperators() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveOperators(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function saveProgress(phaseId) {
  if (!App.currentUser) return;
  const db = loadOperators();
  const user = db[App.currentUser];
  if (!user) return;
  if (!user.cleared.includes(phaseId)) {
    user.cleared.push(phaseId);
    saveOperators(db);
  }
}

function getClearedPhases() {
  if (!App.currentUser) return [];
  const db = loadOperators();
  return db[App.currentUser]?.cleared || [];
}

// ================= SCREEN ROUTING =================
function showScreen(name) {
  Object.values(screens).forEach(el => el.classList.remove("active"));
  screens[name].classList.add("active");
}

// ================= AUTH HANDLERS =================
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const authForm = document.getElementById("auth-form");
const authError = document.getElementById("auth-error");
const authSubmit = document.getElementById("auth-submit");

tabLogin.addEventListener("click", () => {
  App.authMode = "login";
  tabLogin.classList.add("active");
  tabRegister.classList.remove("active");
  authSubmit.textContent = "Enter Smelting Hall";
  authError.textContent = "";
});

tabRegister.addEventListener("click", () => {
  App.authMode = "register";
  tabRegister.classList.add("active");
  tabLogin.classList.remove("active");
  authSubmit.textContent = "Register & Enter Hall";
  authError.textContent = "";
});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const db = loadOperators();

  if (App.authMode === "register") {
    if (db[username]) {
      authError.textContent = "Operator ID already exists. Switch to Login.";
      return;
    }
    db[username] = { password, cleared: [] };
    saveOperators(db);
    loginSuccess(username);
  } else {
    if (!db[username] || db[username].password !== password) {
      authError.textContent = "Invalid Operator ID or Access Key.";
      return;
    }
    loginSuccess(username);
  }
});

document.getElementById("btn-demo").addEventListener("click", () => {
  const db = loadOperators();
  if (!db["demo_operator"]) {
    db["demo_operator"] = { password: "demo", cleared: [] };
    saveOperators(db);
  }
  loginSuccess("demo_operator");
});

function loginSuccess(username) {
  App.currentUser = username;
  authError.textContent = "";
  authForm.reset();
  renderMissionMap();
  showScreen("map");
}

document.getElementById("btn-logout").addEventListener("click", () => {
  App.currentUser = null;
  showScreen("auth");
});

document.getElementById("unlock-all-toggle").addEventListener("change", (e) => {
  App.unlockAll = e.target.checked;
  renderMissionMap();
});

// ================= MISSION MAP =================
function renderMissionMap() {
  const cleared = getClearedPhases();
  document.getElementById("operator-badge").textContent = `Operator: ${App.currentUser}`;
  document.getElementById("progress-summary").textContent = `${cleared.length} / ${PHASES.length} Phases Cleared`;

  const grid = document.getElementById("phase-grid");
  grid.innerHTML = "";

  PHASES.forEach((phase, idx) => {
    const isCleared = cleared.includes(phase.id);
    const isUnlocked = App.unlockAll || idx === 0 || cleared.includes(PHASES[idx - 1].id);

    const card = document.createElement("div");
    card.className = `phase-card ${isCleared ? "cleared" : ""} ${!isUnlocked ? "locked" : ""}`;
    card.innerHTML = `
      <span class="phase-num">PHASE ${String(phase.id).padStart(2, "0")}</span>
      <div class="phase-name">${phase.name}</div>
      <div class="phase-meta">${phase.subtitle}</div>
      <div class="phase-meta">Spool: <strong>${phase.spool}</strong> • Targets: <strong>${phase.targets.length}</strong></div>
      <div class="phase-status ${isCleared ? "status-cleared" : isUnlocked ? "status-open" : "status-locked"}">
        ${isCleared ? "✓ SEAM CLEARED" : isUnlocked ? "▶ READY TO WIND" : "🔒 LOCKED"}
      </div>
    `;

    if (isUnlocked) {
      card.addEventListener("click", () => startPhase(idx));
    }
    grid.appendChild(card);
  });
}

// ================= GAME STATE MANAGEMENT =================
function cloneState(st) {
  return JSON.parse(JSON.stringify(st));
}

function startPhase(idx) {
  App.phaseIndex = idx;
  const p = PHASES[idx];
  App.history = [];
  App.hoverDir = null;
  App.previewRay = null;
  App.sparks = [];

  App.state = {
    active: { x: p.start.x, y: p.start.y },
    spool: p.spool,
    maxSpool: p.spool,
    toggleCount: 0,
    targets: p.targets.map(t => ({ x: t.x, y: t.y, wound: false })),
    mirrors: p.mirrors.map(m => ({ x: m.x, y: m.y, ori: m.ori, visualAngle: m.ori * 45 })),
    coolingSlag: p.coolingSlag.map(s => ({ x: s.x, y: s.y, timer: s.timer })),
    segments: [] // Array of { points: [{x,y},...], cost }
  };

  document.getElementById("hud-phase-title").textContent = `Phase ${p.id}: ${p.name}`;
  document.getElementById("hud-phase-desc").textContent = p.subtitle;
  document.getElementById("hint-banner").classList.add("hidden");
  document.getElementById("result-modal").classList.add("hidden");

  updateHUD();
  showScreen("game");
}

function updateHUD() {
  const st = App.state;
  const woundCount = st.targets.filter(t => t.wound).length;
  document.getElementById("hud-spool").textContent = st.spool.toFixed(1);
  document.getElementById("hud-targets").textContent = `${woundCount} / ${st.targets.length}`;
  document.getElementById("hud-angle").textContent = `+${(st.toggleCount * 45) % 180}°`;

  const pct = Math.max(0, (st.spool / st.maxSpool) * 100);
  const bar = document.getElementById("spool-bar-fill");
  bar.style.width = `${pct}%`;
  bar.style.background = pct < 25
    ? "linear-gradient(90deg, #ef4444, #f97316)"
    : "linear-gradient(90deg, #ff7a18, #facc15)";
}

// ================= RAYCASTING & 45° MIRROR REFLECTION =================
function castRay(startPos, startDir) {
  const p = PHASES[App.phaseIndex];
  const st = App.state;

  let x = startPos.x;
  let y = startPos.y;
  let dir = startDir;
  let cost = 0;
  const points = [{ x, y }];
  const visitedStates = new Set();

  for (let step = 0; step < 40; step++) {
    const stateKey = `${x},${y},${dir}`;
    if (visitedStates.has(stateKey)) {
      return { valid: false, reason: "Mirror loop detected", points, cost };
    }
    visitedStates.add(stateKey);

    const nx = x + DIRS[dir].dx;
    const ny = y + DIRS[dir].dy;

    // 1. Check grid bounds
    if (nx < 0 || nx >= p.cols || ny < 0 || ny >= p.rows) {
      return { valid: false, reason: "Hits foundry wall", points, cost };
    }

    // 2. Check static slag crusts
    if (p.crusts.some(c => c.x === nx && c.y === ny)) {
      points.push({ x: nx, y: ny });
      return { valid: false, reason: "Blocked by slag crust", points, cost };
    }

    // 3. Check hardened cooling slag (timer === 0)
    const hardened = st.coolingSlag.find(s => s.x === nx && s.y === ny && s.timer <= 0);
    if (hardened) {
      points.push({ x: nx, y: ny });
      return { valid: false, reason: "Blocked by hardened slag", points, cost };
    }

    // 4. Calculate step spool cost with thermal wind modifier
    let stepCost = 1.0;
    const wind = p.winds.find(w => w.x === nx && w.y === ny);
    if (wind) {
      if (wind.dir === dir) stepCost = 0.5;                // Tailwind
      else if ((wind.dir + 4) % 8 === dir) stepCost = 1.5; // Headwind
    }

    cost = Math.round((cost + stepCost) * 10) / 10;
    x = nx;
    y = ny;
    points.push({ x, y });

    // 5. Check if reached Start bobbin or any Target bobbin
    const isStart = (x === p.start.x && y === p.start.y);
    const targetHit = st.targets.find(t => t.x === x && t.y === y);
    if (targetHit || isStart) {
      const affordable = cost <= st.spool + 0.0001;
      return {
        valid: affordable,
        reason: affordable ? "Ready to wind" : "Not enough spool!",
        points,
        cost,
        endPos: { x, y },
        targetHit
      };
    }

    // 6. Check Mirror Panel reflection: newDir = (2 * ori - dir) mod 8
    const mirror = st.mirrors.find(m => m.x === x && m.y === y);
    if (mirror) {
      const reflected = ((2 * mirror.ori - dir) % 8 + 8) % 8;
      // If ray hits perpendicular (reverses back), stop safely
      if (reflected === (dir + 4) % 8) {
        return { valid: false, reason: "Reflected back into bobbin", points, cost };
      }
      dir = reflected;
    }
  }

  return { valid: false, reason: "Out of range", points, cost };
}

// ================= PLAYER ACTIONS =================
function executeWind(dir) {
  const ray = castRay(App.state.active, dir);
  if (!ray.valid) {
    SoundFX.blocked();
    spawnSparks(ray.points[ray.points.length - 1], "#ef4444", 10);
    return;
  }

  // Save undo snapshot
  App.history.push(cloneState(App.state));

  // Commit seam segment & deduct spool
  App.state.segments.push({ points: ray.points, cost: ray.cost });
  App.state.spool = Math.max(0, Math.round((App.state.spool - ray.cost) * 10) / 10);
  App.state.active = { ...ray.endPos };

  // Mark target wound
  if (ray.targetHit) {
    const t = App.state.targets.find(obj => obj.x === ray.endPos.x && obj.y === ray.endPos.y);
    if (t) t.wound = true;
  }

  // Decrement cooling slag timers after each completed wind
  App.state.coolingSlag.forEach(s => {
    if (s.timer > 0) s.timer -= 1;
  });

  SoundFX.wind();
  spawnSparks(ray.endPos, "#facc15", 18);
  updateHUD();
  checkPhaseOutcome();
}

function toggleSwitch() {
  if (!App.state) return;
  App.history.push(cloneState(App.state));
  App.state.toggleCount += 1;
  App.state.mirrors.forEach(m => {
    m.ori = (m.ori + 1) % 4;
  });
  SoundFX.switchToggle();
  updateHUD();
  if (App.hoverDir !== null) {
    App.previewRay = castRay(App.state.active, App.hoverDir);
  }
}

function undoMove() {
  if (App.history.length === 0) return;
  App.state = App.history.pop();
  updateHUD();
  SoundFX.switchToggle();
}

function checkPhaseOutcome() {
  const st = App.state;
  const allWound = st.targets.every(t => t.wound);
  const p = PHASES[App.phaseIndex];

  if (allWound) {
    saveProgress(p.id);
    SoundFX.win();
    showModal(true, p);
    return;
  }

  // Check if any valid move remains (even considering toggling mirrors)
  if (st.spool <= 0) {
    SoundFX.fail();
    showModal(false, p);
  }
}

function showModal(won, phase) {
  const modal = document.getElementById("result-modal");
  const badge = document.getElementById("modal-badge");
  const title = document.getElementById("modal-title");
  const msg = document.getElementById("modal-message");
  const stats = document.getElementById("modal-stats");
  const nextBtn = document.getElementById("modal-next");

  modal.classList.remove("hidden");

  if (won) {
    badge.textContent = "SEAM COMPLETE";
    title.textContent = `Phase ${phase.id}: ${phase.name} Cleared!`;
    msg.textContent = App.phaseIndex === PHASES.length - 1
      ? "Outstanding work, Operator! You completed all 10 Foundry Phases."
      : "Molten seam tension locked. Ready for the next smelting hall.";
    stats.textContent = `Remaining Spool: ${App.state.spool.toFixed(1)} / ${App.state.maxSpool}  •  Switch Toggles: ${App.state.toggleCount}`;
    nextBtn.classList.toggle("hidden", App.phaseIndex >= PHASES.length - 1);
  } else {
    badge.textContent = "SPOOL DEPLETED";
    title.textContent = "Spool Emptied!";
    msg.textContent = "Your molten thread ran out before all crucible targets were wound.";
    stats.textContent = `Targets Wound: ${App.state.targets.filter(t => t.wound).length} / ${App.state.targets.length}`;
    nextBtn.classList.add("hidden");
  }
}

// ================= CONTROLS & INPUT =================
document.getElementById("btn-back-map").addEventListener("click", () => {
  renderMissionMap();
  showScreen("map");
});

document.getElementById("btn-switch").addEventListener("click", toggleSwitch);
document.getElementById("btn-undo").addEventListener("click", undoMove);
document.getElementById("btn-reset").addEventListener("click", () => startPhase(App.phaseIndex));

document.getElementById("btn-hint").addEventListener("click", () => {
  const banner = document.getElementById("hint-banner");
  banner.textContent = `💡 Strategy Hint: ${PHASES[App.phaseIndex].hint}`;
  banner.classList.toggle("hidden");
});

document.getElementById("btn-mute").addEventListener("click", (e) => {
  SoundFX.muted = !SoundFX.muted;
  e.target.textContent = SoundFX.muted ? "🔇 Sound: OFF" : "🔊 Sound: ON";
});

document.getElementById("modal-retry").addEventListener("click", () => startPhase(App.phaseIndex));
document.getElementById("modal-next").addEventListener("click", () => startPhase(App.phaseIndex + 1));
document.getElementById("modal-map").addEventListener("click", () => {
  document.getElementById("result-modal").classList.add("hidden");
  renderMissionMap();
  showScreen("map");
});

window.addEventListener("keydown", (e) => {
  if (!screens.game.classList.contains("active")) return;
  if (!document.getElementById("result-modal").classList.contains("hidden")) return;

  if (e.code === "Space") {
    e.preventDefault();
    toggleSwitch();
  } else if (e.key.toLowerCase() === "z") {
    undoMove();
  } else if (e.key.toLowerCase() === "r") {
    startPhase(App.phaseIndex);
  }
});

// Mouse direction detection relative to active bobbin
function getDirectionFromMouse(evt) {
  const rect = canvas.getBoundingClientRect();
  const mx = (evt.clientX - rect.left) * (canvas.width / rect.width);
  const my = (evt.clientY - rect.top) * (canvas.height / rect.height);

  const ax = (App.state.active.x + 0.5) * CELL;
  const ay = (App.state.active.y + 0.5) * CELL;
  const dx = mx - ax;
  const dy = my - ay;

  if (Math.hypot(dx, dy) < 22) return null; // Too close to center

  let angle = Math.atan2(dy, dx) * (180 / Math.PI);
  if (angle < 0) angle += 360;
  return Math.round(angle / 45) % 8;
}

canvas.addEventListener("mousemove", (e) => {
  if (!App.state) return;
  const dir = getDirectionFromMouse(e);
  App.hoverDir = dir;
  App.previewRay = dir !== null ? castRay(App.state.active, dir) : null;
});

canvas.addEventListener("mouseleave", () => {
  App.hoverDir = null;
  App.previewRay = null;
});

canvas.addEventListener("click", (e) => {
  if (!App.state) return;
  const dir = getDirectionFromMouse(e);
  if (dir !== null) {
    executeWind(dir);
    App.previewRay = App.hoverDir !== null ? castRay(App.state.active, App.hoverDir) : null;
  }
});

// ================= PARTICLES =================
function spawnSparks(gridPos, color, count) {
  const cx = (gridPos.x + 0.5) * CELL;
  const cy = (gridPos.y + 0.5) * CELL;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 3.5;
    App.sparks.push({
      x: cx, y: cy,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      life: 1,
      color
    });
  }
}

// ================= CANVAS RENDER LOOP =================
function cellCenter(pos) {
  return { x: (pos.x + 0.5) * CELL, y: (pos.y + 0.5) * CELL };
}

function render() {
  App.animTime += 0.03;

  if (screens.game.classList.contains("active") && App.state) {
    const p = PHASES[App.phaseIndex];
    const st = App.state;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Foundry Floor Grid
    for (let y = 0; y < p.rows; y++) {
      for (let x = 0; x < p.cols; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#161a23" : "#1a1f2b";
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        ctx.strokeStyle = "#252c3b";
        ctx.lineWidth = 1;
        ctx.strokeRect(x * CELL, y * CELL, CELL, CELL);
      }
    }

    // 2. Thermal Wind Draft Tiles
    p.winds.forEach(w => {
      const c = cellCenter(w);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate((w.dir * 45 * Math.PI) / 180);
      ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
      ctx.fillRect(-CELL / 2 + 6, -CELL / 2 + 6, CELL - 12, CELL - 12);

      // Animated wind chevrons
      const shift = ((App.animTime * 28) % 24) - 12;
      ctx.strokeStyle = "rgba(96, 165, 250, 0.65)";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      [-16, 4].forEach(offset => {
        ctx.beginPath();
        ctx.moveTo(offset + shift - 8, -12);
        ctx.lineTo(offset + shift + 4, 0);
        ctx.lineTo(offset + shift - 8, 12);
        ctx.stroke();
      });
      ctx.restore();
    });

    // 3. Static Slag Crusts
    p.crusts.forEach(cr => {
      const c = cellCenter(cr);
      ctx.fillStyle = "#334155";
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(c.x - 36, c.y - 36, 72, 72, 12);
      ctx.fill();
      ctx.stroke();

      // Crust cracks
      ctx.strokeStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(c.x - 20, c.y - 16);
      ctx.lineTo(c.x + 2, c.y + 4);
      ctx.lineTo(c.x + 22, c.y - 10);
      ctx.moveTo(c.x + 2, c.y + 4);
      ctx.lineTo(c.x - 8, c.y + 24);
      ctx.stroke();
    });

    // 4. Cooling Slag Pools (Dynamic Countdown)
    st.coolingSlag.forEach(s => {
      const c = cellCenter(s);
      const hardened = s.timer <= 0;
      ctx.fillStyle = hardened ? "#475569" : "rgba(251, 146, 60, 0.25)";
      ctx.strokeStyle = hardened ? "#94a3b8" : "#fb923c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = hardened ? "#e2e8f0" : "#ffedd5";
      ctx.font = "bold 20px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(hardened ? "✕" : String(s.timer), c.x, c.y);
    });

    // 5. Committed Molten Thread Seams
    st.segments.forEach(seg => {
      ctx.save();
      ctx.strokeStyle = "#ff8c1a";
      ctx.shadowColor = "#ff7a18";
      ctx.shadowBlur = 12;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      seg.points.forEach((pt, i) => {
        const c = cellCenter(pt);
        if (i === 0) ctx.moveTo(c.x, c.y);
        else ctx.lineTo(c.x, c.y);
      });
      ctx.stroke();
      ctx.restore();
    });

    // 6. Live Hover Trajectory Preview
    if (App.previewRay && App.previewRay.points.length > 1) {
      const ray = App.previewRay;
      ctx.save();
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = ray.valid ? "#facc15" : "#ef4444";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ray.points.forEach((pt, i) => {
        const c = cellCenter(pt);
        if (i === 0) ctx.moveTo(c.x, c.y);
        else ctx.lineTo(c.x, c.y);
      });
      ctx.stroke();
      ctx.restore();

      // Cost badge near destination
      const last = cellCenter(ray.points[ray.points.length - 1]);
      const label = ray.valid ? `-${ray.cost.toFixed(1)} Spool` : ray.reason;
      ctx.font = "bold 12px Segoe UI, sans-serif";
      const w = ctx.measureText(label).width + 16;
      const bx = Math.min(Math.max(last.x - w / 2, 8), canvas.width - w - 8);
      const by = Math.max(last.y - 44, 8);

      ctx.fillStyle = ray.valid ? "rgba(15, 23, 42, 0.92)" : "rgba(127, 29, 29, 0.92)";
      ctx.strokeStyle = ray.valid ? "#facc15" : "#ef4444";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(bx, by, w, 24, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx + w / 2, by + 12);
    }

    // 7. 45° Rotating Mirror Panels
    st.mirrors.forEach(m => {
      const targetAngle = m.ori * 45;
      let diff = targetAngle - m.visualAngle;
      if (diff < -90) diff += 180;
      if (diff > 90) diff -= 180;
      m.visualAngle += diff * 0.22;

      const c = cellCenter(m);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate((m.visualAngle * Math.PI) / 180);

      // Mirror mount + reflective bar
      ctx.fillStyle = "#0ea5e9";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 12;
      ctx.fillRect(-34, -5, 68, 10);
      ctx.fillStyle = "#e0f2fe";
      ctx.fillRect(-30, -2, 60, 4);
      ctx.restore();
    });

    // 8. Start Bobbin & Target Crucible Bobbins
    drawBobbin(p.start, false, true);
    st.targets.forEach(t => drawBobbin(t, true, t.wound));

    // Active Bobbin Halo
    const ac = cellCenter(st.active);
    const pulse = 24 + Math.sin(App.animTime * 2.5) * 4;
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ac.x, ac.y, pulse, 0, Math.PI * 2);
    ctx.stroke();

    // 9. Sparks
    App.sparks = App.sparks.filter(sp => sp.life > 0.05);
    App.sparks.forEach(sp => {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life *= 0.92;
      ctx.globalAlpha = sp.life;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });
  }

  requestAnimationFrame(render);
}

function drawBobbin(pos, isTarget, isWound) {
  const c = cellCenter(pos);
  ctx.save();
  ctx.beginPath();
  ctx.arc(c.x, c.y, 18, 0, Math.PI * 2);

  if (!isTarget) {
    ctx.fillStyle = "#facc15";
  } else if (isWound) {
    ctx.fillStyle = "#22c55e";
    ctx.shadowColor = "#22c55e";
    ctx.shadowBlur = 12;
  } else {
    ctx.fillStyle = "#ff7a18";
    ctx.shadowColor = "#ff7a18";
    ctx.shadowBlur = 14;
  }
  ctx.fill();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "#fff";
  ctx.stroke();

  // Inner spool core
  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Start animation loop
requestAnimationFrame(render);