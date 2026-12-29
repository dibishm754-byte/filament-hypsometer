(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const W = canvas.width;
  const H = canvas.height;

  // UI elements
  const sparkCountEl = document.getElementById("sparkCount");
  const timerEl = document.getElementById("timer");
  const resetBtn = document.getElementById("resetBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const winOverlay = document.getElementById("winOverlay");
  const finalTimeEl = document.getElementById("finalTime");
  const finalSparksEl = document.getElementById("finalSparks");
  const finalJumpsEl = document.getElementById("finalJumps");
  const objMoveEl = document.getElementById("obj-move");
  const objJumpEl = document.getElementById("obj-jump");
  const objGoalEl = document.getElementById("obj-goal");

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

  // Level 1, Phase 1 geometry
  const platforms = [
    { x: 0, y: 460, w: 320, h: 80, label: "START PAD" },
    { x: 375, y: 410, w: 150, h: 24, label: "BENCH A" },
    { x: 565, y: 345, w: 135, h: 24, label: "BENCH B" },
    { x: 430, y: 270, w: 110, h: 20, label: "STEP" },
    { x: 740, y: 300, w: 220, h: 240, label: "GOAL BAY" },
  ];

  const beacon = { x: 850, y: 238, r: 22 };

  const initialSparks = [
    { x: 240, y: 420 },
    { x: 450, y: 365 },
    { x: 632, y: 300 },
    { x: 485, y: 225 },
    { x: 790, y: 258 },
  ];

  // State
  let keys = {};
  let player, sparks, particles;
  let elapsed = 0;
  let jumps = 0;
  let movedLeft = false;
  let movedRight = false;
  let didJump = false;
  let won = false;
  let lastTime = 0;

  function resetGame() {
    player = {
      x: 80,
      y: 412,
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
    sparks = initialSparks.map((s, i) => ({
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
    won = false;

    winOverlay.classList.add("hidden");
    objMoveEl.classList.remove("done");
    objJumpEl.classList.remove("done");
    objGoalEl.classList.remove("done");
    updateHUD();
  }

  function respawn() {
    player.x = 80;
    player.y = 412;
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
    if (movedLeft && movedRight) objMoveEl.classList.add("done");
    if (didJump) objJumpEl.classList.add("done");
    if (won) objGoalEl.classList.add("done");
  }

  // Input
  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"].includes(code)
    ) {
      e.preventDefault();
    }
    if (code === "KeyR") {
      resetGame();
      return;
    }
    if (
      !keys[code] &&
      (code === "Space" || code === "KeyW" || code === "ArrowUp")
    ) {
      player.jumpBuffer = JUMP_BUFFER;
    }
    keys[code] = true;
  });

  window.addEventListener("keyup", (e) => {
    const code = e.code;
    keys[code] = false;
    // Variable jump height when releasing jump early
    if (
      (code === "Space" || code === "KeyW" || code === "ArrowUp") &&
      player.vy < -220
    ) {
      player.vy *= 0.58;
    }
  });

  resetBtn.addEventListener("click", resetGame);
  playAgainBtn.addEventListener("click", resetGame);

  function update(dt) {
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

    // Coyote & jump buffer timers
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

    // Gravity
    player.vy += GRAVITY * dt;
    player.vy = Math.min(player.vy, 900);

    // Move X & resolve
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

    // Move Y & resolve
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

    // Smooth squash recovery
    player.squash += (1 - player.squash) * Math.min(1, dt * 14);

    // Pit respawn
    if (player.y > H + 80) {
      respawn();
    }

    // Sparks collection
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
    const bx = player.x + player.w / 2 - beacon.x;
    const by = player.y + player.h / 2 - beacon.y;
    if (Math.hypot(bx, by) < 38) {
      won = true;
      spawnBurst(beacon.x, beacon.y, "#4ade80", 28);
      spawnBurst(beacon.x, beacon.y, "#ffb84d", 20);
      finalTimeEl.textContent = `${elapsed.toFixed(1)}s`;
      finalSparksEl.textContent = `${sparks.filter((s) => s.collected).length} / ${sparks.length}`;
      finalJumpsEl.textContent = `${jumps}`;
      winOverlay.classList.remove("hidden");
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

    // Subtle lab grid
    ctx.strokeStyle = "rgba(56, 217, 245, 0.06)";
    ctx.lineWidth = 1;
    const grid = 40;
    for (let x = 0; x <= W; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Soft ambient glow behind the beacon
    const glow = ctx.createRadialGradient(
      beacon.x,
      beacon.y,
      10,
      beacon.x,
      beacon.y,
      150
    );
    glow.addColorStop(0, "rgba(255, 184, 77, 0.22)");
    glow.addColorStop(1, "rgba(255, 184, 77, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(beacon.x - 150, beacon.y - 150, 300, 300);

    // Diegetic floor hint text
    ctx.fillStyle = "rgba(143, 163, 189, 0.45)";
    ctx.font = "600 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("A / D  to move", 160, 442);
    ctx.fillText("SPACE  to jump", 345, 378);
  }

  function drawPlatforms() {
    for (const p of platforms) {
      // Body
      ctx.fillStyle = "#18263b";
      ctx.fillRect(p.x, p.y, p.w, p.h);

      // Glowing top edge
      ctx.fillStyle = "#38d9f5";
      ctx.fillRect(p.x, p.y, p.w, 3);

      // Border
      ctx.strokeStyle = "#2b4263";
      ctx.lineWidth = 1;
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);

      // Label
      ctx.fillStyle = "rgba(143, 163, 189, 0.4)";
      ctx.font = "700 10px ui-monospace, monospace";
      ctx.textAlign = "left";
      ctx.fillText(p.label, p.x + 10, p.y + 16);
    }
  }

  function drawSparks(timeSec) {
    for (const s of sparks) {
      if (s.collected) continue;
      const y = s.y + Math.sin(s.phase) * 5;

      // Halo
      const halo = ctx.createRadialGradient(s.x, y, 2, s.x, y, 18);
      halo.addColorStop(0, "rgba(255, 184, 77, 0.65)");
      halo.addColorStop(1, "rgba(255, 184, 77, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(s.x, y, 18, 0, Math.PI * 2);
      ctx.fill();

      // Core diamond
      ctx.save();
      ctx.translate(s.x, y);
      ctx.rotate(timeSec * 2 + s.phase);
      ctx.fillStyle = "#ffd166";
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
    }
  }

  function drawBeacon(timeSec) {
    const pulse = 1 + Math.sin(timeSec * 4) * 0.1;

    // Stand
    ctx.fillStyle = "#2b4263";
    ctx.fillRect(beacon.x - 16, beacon.y + 38, 32, 24);
    ctx.fillRect(beacon.x - 6, beacon.y + 16, 12, 26);

    // Outer glass bulb ring
    ctx.beginPath();
    ctx.arc(beacon.x, beacon.y, beacon.r * pulse, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 184, 77, 0.16)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#ffb84d";
    ctx.stroke();

    // Inner glowing filament
    ctx.beginPath();
    ctx.moveTo(beacon.x - 7, beacon.y + 8);
    ctx.lineTo(beacon.x - 4, beacon.y - 4);
    ctx.lineTo(beacon.x, beacon.y + 2);
    ctx.lineTo(beacon.x + 4, beacon.y - 4);
    ctx.lineTo(beacon.x + 7, beacon.y + 8);
    ctx.strokeStyle = "#fff3b0";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function drawPlayer() {
    const cx = player.x + player.w / 2;
    const by = player.y + player.h;

    ctx.save();
    ctx.translate(cx, by);
    const scaleY = player.squash;
    const scaleX = 1 / scaleY;
    ctx.scale(scaleX, scaleY);

    // Antenna filament
    ctx.strokeStyle = "#8fa3bd";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -player.h);
    ctx.lineTo(0, -player.h - 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, -player.h - 12, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffb84d";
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

    // Lab coat stripe
    ctx.fillStyle = "#38d9f5";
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

  function loop(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
    lastTime = timestamp;

    const timeSec = timestamp / 1000;
    update(dt);

    drawBackground();
    drawPlatforms();
    drawBeacon(timeSec);
    drawSparks(timeSec);
    drawPlayer();
    drawParticles();

    requestAnimationFrame(loop);
  }

  resetGame();
  requestAnimationFrame(loop);
})();
