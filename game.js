// PAC-KART NEO — Futuristic Pac-Man x Mario Kart Engine

// Map Layout (28x31)
// 1 = Wall, 2 = Energy Coin, 3 = Item Box (?), 4 = Boost Pad, 0 = Track, 5 = Pit Gate
const MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,4,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,4,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,0,0,0,3,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,5,5,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,4,0,0,2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,2,0,0,4,0,0,0], // Warp Tunnel + Boost Pads
  [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,3,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,4,2,2,2,2,2,2,2,2,2,2,4,2,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const TILE_SIZE = 20;
const COLS = 28;
const ROWS = 31;

const DIR_UP    = { x: 0,  y: -1, angle: 1.5 * Math.PI, name: 'up' };
const DIR_DOWN  = { x: 0,  y: 1,  angle: 0.5 * Math.PI, name: 'down' };
const DIR_LEFT  = { x: -1, y: 0,  angle: Math.PI,       name: 'left' };
const DIR_RIGHT = { x: 1,  y: 0,  angle: 0,             name: 'right' };

const CIRCUITS = [
  { name: 'CIRCUIT 01 · NÉO-TOKYO GP',    wallEdge: '#38bdf8', wallBody: '#162235', track: '#0c1320' },
  { name: 'CIRCUIT 02 · ORBITALE SATURNE', wallEdge: '#10b981', wallBody: '#132624', track: '#0b1617' },
  { name: 'CIRCUIT 03 · SOLARIS APEX',    wallEdge: '#f59e0b', wallBody: '#261e14', track: '#15120d' },
  { name: 'CIRCUIT 04 · HYPERION CIRCUIT', wallEdge: '#ef4444', wallBody: '#281519', track: '#160d10' }
];

const ITEMS = {
  turbo: { id: 'turbo', icon: '⚡', label: 'NITRO TURBO',    cssClass: 'has-turbo' },
  shell: { id: 'shell', icon: '◎',  label: 'CARAPACE PLASMA', cssClass: 'has-shell' },
  star:  { id: 'star',  icon: '★',  label: 'ÉTOILE SUPERNOVA', cssClass: 'has-star' },
  emp:   { id: 'emp',   icon: '◈',  label: 'MINE EMP',        cssClass: 'has-emp' }
};
const ITEM_KEYS = ['turbo', 'shell', 'star', 'emp'];

function getNextTileCenter(currentVal, dirVal) {
  if (dirVal > 0) {
    return Math.floor(currentVal / TILE_SIZE) * TILE_SIZE + TILE_SIZE;
  } else if (dirVal < 0) {
    return Math.ceil(currentVal / TILE_SIZE) * TILE_SIZE - TILE_SIZE;
  }
  return currentVal;
}

// 1. Futuristic Synth Audio Engine
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.starInterval = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    const btn = document.getElementById('btn-sound');
    if (btn) btn.classList.toggle('muted', !this.enabled);
    if (!this.enabled) this.stopStarLoop();
    return this.enabled;
  }

  playTone(freq, type, duration, volume = 0.09, offset = 0, slideTo = null) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      // Ignore autoplay restrictions
    }
  }

  playCountdown(isGo = false) {
    this.init();
    if (isGo) {
      this.playTone(880, 'triangle', 0.35, 0.14, 0, 1175);
      this.playTone(1318, 'sine', 0.35, 0.1, 0.04);
    } else {
      this.playTone(440, 'triangle', 0.18, 0.12);
    }
  }

  playCoin() {
    this.playTone(988, 'sine', 0.06, 0.05, 0, 1318);
  }

  playBoost() {
    this.init();
    this.playTone(220, 'sawtooth', 0.28, 0.09, 0, 760);
    this.playTone(440, 'triangle', 0.25, 0.07, 0.04, 1100);
  }

  playRouletteTick(step) {
    const freqs = [520, 620, 740, 880];
    this.playTone(freqs[step % freqs.length], 'square', 0.045, 0.045);
  }

  playItemLock() {
    this.playTone(784, 'triangle', 0.09, 0.1, 0);
    this.playTone(1046, 'triangle', 0.18, 0.12, 0.08);
  }

  playShellLaunch() {
    this.playTone(680, 'sawtooth', 0.16, 0.1, 0, 260);
  }

  playEmpDrop() {
    this.playTone(300, 'square', 0.14, 0.08, 0, 140);
  }

  playKO() {
    this.playTone(260, 'sawtooth', 0.22, 0.13, 0, 1040);
    this.playTone(520, 'triangle', 0.28, 0.1, 0.05, 1380);
  }

  playCrash() {
    this.playTone(340, 'sawtooth', 0.55, 0.14, 0, 60);
    this.playTone(150, 'square', 0.4, 0.1, 0.12, 45);
  }

  playVictory() {
    const notes = [523, 659, 784, 1046, 1318];
    notes.forEach((f, i) => this.playTone(f, 'triangle', 0.18, 0.11, i * 0.09));
  }

  startStarLoop() {
    if (this.starInterval || !this.enabled) return;
    const notes = [523, 659, 784, 880, 784, 659];
    let idx = 0;
    this.starInterval = setInterval(() => {
      if (!this.enabled || game.state !== 'playing') return;
      this.playTone(notes[idx % notes.length], 'triangle', 0.1, 0.055);
      idx++;
    }, 120);
  }

  stopStarLoop() {
    if (this.starInterval) {
      clearInterval(this.starInterval);
      this.starInterval = null;
    }
  }
}

const sounds = new SoundEngine();

// 2. Particles & Floating Text Popups
class Particle {
  constructor(x, y, vx, vy, color, size, life) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.94;
    this.vy *= 0.94;
    this.life--;
  }

  draw(ctx) {
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * alpha, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class FloatingText {
  constructor(x, y, text, color = '#facc15') {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.life = 48;
    this.maxLife = 48;
  }

  update() {
    this.y -= 0.7;
    this.life--;
  }

  draw(ctx) {
    const alpha = Math.min(1, (this.life / this.maxLife) * 1.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '800 12px "Exo 2", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#090d14';
    ctx.fillText(this.text, this.x + 1, this.y + 1);
    ctx.fillStyle = this.color;
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}

// 3. Mario Kart Projectiles & Hazards
class PlasmaShell {
  constructor(x, y, dir) {
    this.x = x;
    this.y = y;
    this.dir = { x: dir.x, y: dir.y };
    this.speed = 6.2;
    this.bounces = 0;
    this.maxBounces = 4;
    this.alive = true;
    this.age = 0;
  }

  update() {
    this.age++;
    const nextX = this.x + this.dir.x * this.speed;
    const nextY = this.y + this.dir.y * this.speed;

    // Warp tunnel support
    const gx = Math.floor((nextX + TILE_SIZE / 2) / TILE_SIZE);
    const gy = Math.floor((nextY + TILE_SIZE / 2) / TILE_SIZE);

    if (gy === 14 && (gx < 0 || gx >= COLS)) {
      this.x = gx < 0 ? (COLS - 1) * TILE_SIZE : 0;
      return;
    }

    if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS || game.currentMap[gy][gx] === 1) {
      this.bounces++;
      if (this.bounces > this.maxBounces) {
        this.alive = false;
        game.spawnBurst(this.x + TILE_SIZE / 2, this.y + TILE_SIZE / 2, '#10b981', 12);
        return;
      }
      this.dir.x = -this.dir.x;
      this.dir.y = -this.dir.y;
      sounds.playTone(460, 'triangle', 0.06, 0.06);
    } else {
      this.x = nextX;
      this.y = nextY;
    }

    if (this.age % 2 === 0) {
      game.particles.push(new Particle(
        this.x + TILE_SIZE / 2,
        this.y + TILE_SIZE / 2,
        -this.dir.x * 0.8 + (Math.random() - 0.5),
        -this.dir.y * 0.8 + (Math.random() - 0.5),
        '#10b981',
        3.5,
        14
      ));
    }

    // Check hit against Rival Karts
    game.ghosts.forEach(rival => {
      if (rival.state === 'eaten' || rival.state === 'house') return;
      const dx = (this.x + TILE_SIZE / 2) - (rival.x + TILE_SIZE / 2);
      const dy = (this.y + TILE_SIZE / 2) - (rival.y + TILE_SIZE / 2);
      if (dx * dx + dy * dy < 240) {
        this.alive = false;
        game.knockoutRival(rival, 300, 'CARAPACE KO! +300');
      }
    });
  }

  draw(ctx, frameCount) {
    const cx = this.x + TILE_SIZE / 2;
    const cy = this.y + TILE_SIZE / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(frameCount * 0.35);

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ecfdf5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 1.4);
    ctx.stroke();

    ctx.restore();
  }
}

class EmpMine {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.alive = true;
    this.life = 900; // 15 seconds max
  }

  update() {
    this.life--;
    if (this.life <= 0) {
      this.alive = false;
      return;
    }

    game.ghosts.forEach(rival => {
      if (rival.state === 'eaten' || rival.state === 'house' || rival.stunTimer > 0) return;
      const dx = (this.x + TILE_SIZE / 2) - (rival.x + TILE_SIZE / 2);
      const dy = (this.y + TILE_SIZE / 2) - (rival.y + TILE_SIZE / 2);
      if (dx * dx + dy * dy < 220) {
        this.alive = false;
        rival.stunTimer = 210; // ~3.5 seconds spin-out
        game.score += 150;
        game.spawnBurst(this.x + TILE_SIZE / 2, this.y + TILE_SIZE / 2, '#f59e0b', 16);
        game.addPopup(rival.x + TILE_SIZE / 2, rival.y, 'EMP STUN! +150', '#f59e0b');
        sounds.playKO();
      }
    });
  }

  draw(ctx, frameCount) {
    const cx = this.x + TILE_SIZE / 2;
    const cy = this.y + TILE_SIZE / 2;
    const pulse = 1 + Math.sin(frameCount * 0.2) * 0.18;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);

    ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(6, 0);
    ctx.lineTo(0, 6);
    ctx.lineTo(-6, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// 4. Pac-Kart Entity (Player)
class PacKart {
  constructor() {
    this.lives = 3;
    this.baseSpeed = 2.35;
    this.reset();
  }

  reset() {
    this.gridX = 13;
    this.gridY = 23;
    this.x = 13.5 * TILE_SIZE;
    this.y = 23 * TILE_SIZE;

    this.dir = DIR_LEFT;
    this.nextDir = DIR_LEFT;
    this.facingDir = DIR_LEFT;

    this.speed = this.baseSpeed;
    this.visorPhase = 0.2;
    this.visorOpening = true;

    this.isDying = false;
    this.deathFrame = 0;

    // Mario Kart Racing State
    this.nitro = 40; // Start with 40% Nitro
    this.manualBoostActive = false;
    this.turboFrames = 0; // Timed boost (Turbo Pad, Mushroom, Rocket Start)
    this.starFrames = 0;  // Invincibility Star
    this.padCooldown = 0;
    this.displaySpeedKmh = 0;
  }

  isBoosted() {
    return this.turboFrames > 0 || this.manualBoostActive || this.starFrames > 0;
  }

  activateTimedTurbo(frames, label = 'TURBO!') {
    this.turboFrames = Math.max(this.turboFrames, frames);
    sounds.playBoost();
    game.addPopup(this.x + TILE_SIZE / 2, this.y - 4, label, '#38bdf8');
    game.spawnBurst(this.x + TILE_SIZE / 2, this.y + TILE_SIZE / 2, '#38bdf8', 12);
  }

  activateStar(frames = 390) {
    this.starFrames = frames;
    game.consecutiveEatenGhosts = 0;
    game.triggerFrightenedMode(frames * 16.7);
    sounds.startStarLoop();
    game.addPopup(this.x + TILE_SIZE / 2, this.y - 6, 'ÉTOILE SUPERNOVA !', '#facc15');
    game.spawnBurst(this.x + TILE_SIZE / 2, this.y + TILE_SIZE / 2, '#facc15', 18);
  }

  toggleManualNitro() {
    if (this.manualBoostActive) return;
    if (this.nitro >= 40) {
      this.manualBoostActive = true;
      sounds.playBoost();
      game.addPopup(this.x + TILE_SIZE / 2, this.y - 4, 'NITRO !', '#38bdf8');
    }
  }

  update() {
    if (this.isDying) {
      this.deathFrame++;
      if (this.deathFrame > 55) {
        game.handleDeath();
      }
      return;
    }

    // Update Timers
    if (this.padCooldown > 0) this.padCooldown--;
    if (this.turboFrames > 0) this.turboFrames--;

    if (this.starFrames > 0) {
      this.starFrames--;
      if (this.starFrames === 0) {
        sounds.stopStarLoop();
      }
    }

    if (this.manualBoostActive) {
      this.nitro = Math.max(0, this.nitro - 0.85);
      if (this.nitro <= 0) {
        this.manualBoostActive = false;
      }
    }

    // Compute dynamic speed
    let speedMult = 1.0;
    if (this.starFrames > 0) speedMult = 1.42;
    else if (this.turboFrames > 0) speedMult = 1.5;
    else if (this.manualBoostActive) speedMult = 1.38;
    this.speed = Math.min(this.baseSpeed * speedMult, 4.4);

    // Instant 180-degree reversal
    if (this.nextDir.x === -this.dir.x && this.nextDir.y === -this.dir.y) {
      this.dir = this.nextDir;
      this.facingDir = this.dir;
    }

    let movedX = this.dir.x * this.speed;
    let movedY = this.dir.y * this.speed;

    if (this.dir.x !== 0) {
      const nextX = this.x + movedX;
      const center = getNextTileCenter(this.x, this.dir.x);

      if ((this.dir.x > 0 && nextX >= center) || (this.dir.x < 0 && nextX <= center)) {
        this.x = center;
        this.gridX = Math.round(center / TILE_SIZE);
        this.gridY = Math.round(this.y / TILE_SIZE);

        // Warp Tunnels
        if (this.gridX < 0) {
          this.gridX = COLS - 1;
          this.x = this.gridX * TILE_SIZE;
        } else if (this.gridX >= COLS) {
          this.gridX = 0;
          this.x = this.gridX * TILE_SIZE;
        }

        if (this.isValidMove(this.nextDir)) {
          if (this.nextDir !== this.dir) {
            this.spawnDriftSparks();
          }
          this.dir = this.nextDir;
          this.facingDir = this.dir;
          movedX = this.dir.x * this.speed;
        } else if (!this.isValidMove(this.dir)) {
          this.dir = { x: 0, y: 0, angle: this.dir.angle };
          movedX = 0;
        }
      } else {
        this.x = nextX;
      }
    } else if (this.dir.y !== 0) {
      const nextY = this.y + movedY;
      const center = getNextTileCenter(this.y, this.dir.y);

      if ((this.dir.y > 0 && nextY >= center) || (this.dir.y < 0 && nextY <= center)) {
        this.y = center;
        this.gridX = Math.round(this.x / TILE_SIZE);
        this.gridY = Math.round(center / TILE_SIZE);

        if (this.isValidMove(this.nextDir)) {
          if (this.nextDir !== this.dir) {
            this.spawnDriftSparks();
          }
          this.dir = this.nextDir;
          this.facingDir = this.dir;
          movedY = this.dir.y * this.speed;
        } else if (!this.isValidMove(this.dir)) {
          this.dir = { x: 0, y: 0, angle: this.dir.angle };
          movedY = 0;
        }
      } else {
        this.y = nextY;
      }
    } else {
      if (this.isValidMove(this.nextDir)) {
        this.dir = this.nextDir;
        this.facingDir = this.dir;
      }
    }

    const isMoving = movedX !== 0 || movedY !== 0;
    const targetKmh = isMoving ? Math.round(this.speed * 78) : 0;
    this.displaySpeedKmh += (targetKmh - this.displaySpeedKmh) * 0.25;

    // Thruster particles
    if (isMoving && (this.isBoosted() || game.frameCount % 3 === 0)) {
      const trailColor = this.starFrames > 0
        ? `hsl(${(game.frameCount * 16) % 360}, 95%, 60%)`
        : this.isBoosted() ? '#38bdf8' : '#facc15';
      game.particles.push(new Particle(
        this.x + TILE_SIZE / 2 - this.facingDir.x * 8,
        this.y + TILE_SIZE / 2 - this.facingDir.y * 8,
        -this.facingDir.x * (this.isBoosted() ? 2.2 : 0.9) + (Math.random() - 0.5) * 0.8,
        -this.facingDir.y * (this.isBoosted() ? 2.2 : 0.9) + (Math.random() - 0.5) * 0.8,
        trailColor,
        this.isBoosted() ? 3.8 : 2.3,
        this.isBoosted() ? 16 : 10
      ));
    }

    // Tile pickups & track pads
    const gx = Math.round(this.x / TILE_SIZE);
    const gy = Math.round(this.y / TILE_SIZE);

    if (gx >= 0 && gx < COLS && gy >= 0 && gy < ROWS) {
      const tile = game.currentMap[gy][gx];
      if (tile === 2) {
        game.currentMap[gy][gx] = 0;
        game.score += 10;
        game.dotsEaten++;
        this.nitro = Math.min(100, this.nitro + 3.2);
        sounds.playCoin();
        game.spawnBurst(gx * TILE_SIZE + TILE_SIZE / 2, gy * TILE_SIZE + TILE_SIZE / 2, '#facc15', 4);
        game.checkWin();
      } else if (tile === 3) {
        game.currentMap[gy][gx] = 0;
        game.score += 50;
        game.scheduleItemBoxRespawn(gx, gy);
        game.triggerItemRoulette();
        game.spawnBurst(gx * TILE_SIZE + TILE_SIZE / 2, gy * TILE_SIZE + TILE_SIZE / 2, '#38bdf8', 14);
      } else if (tile === 4 && this.padCooldown === 0) {
        this.padCooldown = 45;
        game.score += 25;
        this.activateTimedTurbo(70, 'BOOST PAD !');
      }
    }

    // Visor pulse
    if (isMoving) {
      if (this.visorOpening) {
        this.visorPhase += 0.035;
        if (this.visorPhase >= 0.42) this.visorOpening = false;
      } else {
        this.visorPhase -= 0.035;
        if (this.visorPhase <= 0.08) this.visorOpening = true;
      }
    } else {
      this.visorPhase = 0.2;
    }
  }

  spawnDriftSparks() {
    const cx = this.x + TILE_SIZE / 2;
    const cy = this.y + TILE_SIZE / 2;
    for (let i = 0; i < 5; i++) {
      game.particles.push(new Particle(
        cx, cy,
        (Math.random() - 0.5) * 3.5,
        (Math.random() - 0.5) * 3.5,
        this.isBoosted() ? '#fb923c' : '#38bdf8',
        2.5,
        14
      ));
    }
  }

  isValidMove(direction) {
    if (direction.x === 0 && direction.y === 0) return true;
    const gx = Math.round(this.x / TILE_SIZE);
    const gy = Math.round(this.y / TILE_SIZE);
    const nextGx = gx + direction.x;
    const nextGy = gy + direction.y;

    if (nextGy === 14 && (nextGx < 0 || nextGx >= COLS)) return true;
    if (nextGx < 0 || nextGx >= COLS || nextGy < 0 || nextGy >= ROWS) return false;

    const tile = game.currentMap[nextGy][nextGx];
    return tile !== 1 && tile !== 5;
  }

  draw(ctx, frameCount) {
    if (this.isDying) {
      this.drawCrashAnimation(ctx);
      return;
    }

    const cx = this.x + TILE_SIZE / 2;
    const cy = this.y + TILE_SIZE / 2;
    const r = TILE_SIZE / 2 - 1;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.facingDir.angle);

    // Super Star rainbow aura
    if (this.starFrames > 0) {
      const hue = (frameCount * 14) % 360;
      ctx.fillStyle = `hsla(${hue}, 95%, 60%, 0.25)`;
      ctx.beginPath();
      ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.isBoosted()) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.beginPath();
      ctx.arc(-2, 0, r + 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Twin Rear Hover Thrusters
    const flameLen = this.isBoosted() ? 9 + (frameCount % 4) : 4 + (frameCount % 2);
    ctx.fillStyle = this.isBoosted() ? '#38bdf8' : '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(-r + 1, -5);
    ctx.lineTo(-r - flameLen, -3.5);
    ctx.lineTo(-r + 1, -2);
    ctx.moveTo(-r + 1, 2);
    ctx.lineTo(-r - flameLen, 3.5);
    ctx.lineTo(-r + 1, 5);
    ctx.fill();

    // Aerodynamic Kart Chassis (sleek Pac-pod)
    const bodyGrad = ctx.createLinearGradient(-r, -r, r, r);
    if (this.starFrames > 0) {
      const h1 = (frameCount * 14) % 360;
      const h2 = (h1 + 60) % 360;
      bodyGrad.addColorStop(0, `hsl(${h1}, 95%, 62%)`);
      bodyGrad.addColorStop(1, `hsl(${h2}, 95%, 52%)`);
    } else {
      bodyGrad.addColorStop(0, '#fef08a');
      bodyGrad.addColorStop(0.55, '#facc15');
      bodyGrad.addColorStop(1, '#ca8a04');
    }

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, this.visorPhase * Math.PI * 0.72, (2 - this.visorPhase * 0.72) * Math.PI);
    ctx.lineTo(1, 0);
    ctx.closePath();
    ctx.fill();

    // Side Aero Wings
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-5, -r - 0.5, 6, 2.5);
    ctx.fillRect(-5, r - 2, 6, 2.5);

    // Cockpit Visor Strip
    ctx.strokeStyle = this.isBoosted() ? '#38bdf8' : '#0f172a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-1, 0, r * 0.52, -0.7, 0.7);
    ctx.stroke();

    ctx.restore();
  }

  drawCrashAnimation(ctx) {
    const cx = this.x + TILE_SIZE / 2;
    const cy = this.y + TILE_SIZE / 2;
    const progress = Math.min(this.deathFrame / 45, 1);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(progress * Math.PI * 4);
    ctx.globalAlpha = 1 - progress;

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 6 + progress * 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, 0, (TILE_SIZE / 2 - 1) * (1 - progress), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// 5. Rival Cyber-Kart Entity (Ghosts)
class RivalKart {
  constructor(name, color, accent, startGridX, startGridY, scatterX, scatterY, exitDelay) {
    this.name = name;
    this.color = color;
    this.accent = accent;
    this.startGridX = startGridX;
    this.startGridY = startGridY;
    this.scatterTargetX = scatterX;
    this.scatterTargetY = scatterY;
    this.exitDelay = exitDelay;
    this.baseSpeed = 2.05;
    this.reset();
  }

  reset() {
    this.gridX = this.startGridX;
    this.gridY = this.startGridY;
    this.x = this.gridX * TILE_SIZE;
    this.y = this.gridY * TILE_SIZE;

    this.dir = DIR_UP;
    this.speed = this.baseSpeed;
    this.state = 'house'; // house, exit-house, chase, scatter, frightened, eaten
    this.targetTile = { x: 0, y: 0 };
    this.spawnTimer = Date.now();
    this.isFlashing = false;
    this.stunTimer = 0;
  }

  update() {
    if (this.stunTimer > 0) {
      this.stunTimer--;
      return;
    }

    if (this.state === 'house') {
      if (Date.now() - this.spawnTimer > this.exitDelay) {
        this.state = 'exit-house';
      } else {
        this.y += this.dir.y * (this.baseSpeed * 0.7);
        const tileY = Math.floor(this.y / TILE_SIZE);
        if (tileY <= 13) this.dir = DIR_DOWN;
        if (tileY >= 15) this.dir = DIR_UP;
        return;
      }
    }

    if (this.state === 'frightened') {
      this.speed = this.baseSpeed * 0.6;
    } else if (this.state === 'eaten') {
      this.speed = this.baseSpeed * 2.2;
    } else {
      this.speed = this.baseSpeed;
    }

    const movedX = this.dir.x * this.speed;
    const movedY = this.dir.y * this.speed;

    if (this.dir.x !== 0) {
      const nextX = this.x + movedX;
      const center = getNextTileCenter(this.x, this.dir.x);
      if ((this.dir.x > 0 && nextX >= center) || (this.dir.x < 0 && nextX <= center)) {
        this.x = center;
        this.gridX = Math.round(center / TILE_SIZE);
        this.gridY = Math.round(this.y / TILE_SIZE);

        if (this.gridX < 0) {
          this.gridX = COLS - 1;
          this.x = this.gridX * TILE_SIZE;
        } else if (this.gridX >= COLS) {
          this.gridX = 0;
          this.x = this.gridX * TILE_SIZE;
        }
        this.decideAtCenter();
      } else {
        this.x = nextX;
      }
    } else if (this.dir.y !== 0) {
      const nextY = this.y + movedY;
      const center = getNextTileCenter(this.y, this.dir.y);
      if ((this.dir.y > 0 && nextY >= center) || (this.dir.y < 0 && nextY <= center)) {
        this.y = center;
        this.gridX = Math.round(this.x / TILE_SIZE);
        this.gridY = Math.round(center / TILE_SIZE);
        this.decideAtCenter();
      } else {
        this.y = nextY;
      }
    }
  }

  decideAtCenter() {
    if (this.state === 'exit-house') {
      if (this.gridX === 13 || this.gridX === 14) {
        if (this.gridY > 11) {
          this.dir = DIR_UP;
        } else {
          this.gridY = 11;
          this.y = 11 * TILE_SIZE;
          this.state = game.pacman.starFrames > 0 ? 'frightened' : game.globalState;
          this.dir = DIR_LEFT;
        }
      } else {
        this.dir = this.gridX < 13 ? DIR_RIGHT : DIR_LEFT;
      }
    } else if (this.state === 'eaten') {
      this.targetTile = { x: 13, y: 11 };
      if (this.gridX === 13 && this.gridY === 11) {
        this.state = 'house';
        this.spawnTimer = Date.now();
        this.exitDelay = 1500;
      } else {
        this.chooseNextDirection();
      }
    } else if (this.state === 'frightened') {
      this.chooseFrightenedDirection();
    } else {
      this.updateTarget();
      this.chooseNextDirection();
    }
  }

  updateTarget() {
    if (game.globalState === 'scatter') {
      this.targetTile = { x: this.scatterTargetX, y: this.scatterTargetY };
      return;
    }

    const p = game.pacman;
    switch (this.name) {
      case 'Blinky':
        this.targetTile = { x: p.gridX, y: p.gridY };
        break;
      case 'Pinky':
        this.targetTile = { x: p.gridX + p.facingDir.x * 4, y: p.gridY + p.facingDir.y * 4 };
        break;
      case 'Inky': {
        const aheadX = p.gridX + p.facingDir.x * 2;
        const aheadY = p.gridY + p.facingDir.y * 2;
        const blinky = game.ghosts[0];
        this.targetTile = {
          x: blinky.gridX + (aheadX - blinky.gridX) * 2,
          y: blinky.gridY + (aheadY - blinky.gridY) * 2
        };
        break;
      }
      case 'Clyde': {
        const dx = p.gridX - this.gridX;
        const dy = p.gridY - this.gridY;
        if (dx * dx + dy * dy > 64) {
          this.targetTile = { x: p.gridX, y: p.gridY };
        } else {
          this.targetTile = { x: this.scatterTargetX, y: this.scatterTargetY };
        }
        break;
      }
    }
  }

  chooseNextDirection() {
    const directions = [DIR_UP, DIR_LEFT, DIR_DOWN, DIR_RIGHT];
    let bestDir = null;
    let minDist = Infinity;

    directions.forEach(d => {
      if (d.x === -this.dir.x && d.y === -this.dir.y) return;
      const nx = this.gridX + d.x;
      const ny = this.gridY + d.y;
      if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS) {
        const tile = game.currentMap[ny][nx];
        if (tile !== 1) {
          if (tile === 5 && this.state !== 'exit-house' && this.state !== 'eaten') return;
          const dx = nx - this.targetTile.x;
          const dy = ny - this.targetTile.y;
          const dist = dx * dx + dy * dy;
          if (dist < minDist) {
            minDist = dist;
            bestDir = d;
          }
        }
      }
    });

    if (bestDir) this.dir = bestDir;
  }

  chooseFrightenedDirection() {
    const directions = [DIR_UP, DIR_LEFT, DIR_DOWN, DIR_RIGHT];
    const valid = [];
    directions.forEach(d => {
      if (d.x === -this.dir.x && d.y === -this.dir.y) return;
      const nx = this.gridX + d.x;
      const ny = this.gridY + d.y;
      if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS) {
        const tile = game.currentMap[ny][nx];
        if (tile !== 1 && tile !== 5) valid.push(d);
      }
    });
    if (valid.length > 0) {
      this.dir = valid[Math.floor(Math.random() * valid.length)];
    } else {
      this.dir = { x: -this.dir.x, y: -this.dir.y, angle: this.dir.angle + Math.PI };
    }
  }

  draw(ctx, frameCount) {
    const cx = this.x + TILE_SIZE / 2;
    const cy = this.y + TILE_SIZE / 2;
    const r = TILE_SIZE / 2 - 1;

    ctx.save();
    ctx.translate(cx, cy);

    if (this.stunTimer > 0) {
      ctx.rotate(frameCount * 0.45);
    }

    // Eaten: Returning drone core
    if (this.state === 'eaten') {
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const isVulnerable = this.state === 'frightened';
    const flash = isVulnerable && this.isFlashing && (Math.floor(Date.now() / 180) % 2 === 0);
    const hullColor = isVulnerable ? (flash ? '#f8fafc' : '#1d4ed8') : this.color;

    // Hover Pod Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 4, r - 1, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Futuristic Cyber-Pod Hull
    ctx.fillStyle = hullColor;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r - 1, -2);
    ctx.lineTo(r - 2, r - 1);
    ctx.lineTo(0, r - 3);
    ctx.lineTo(-r + 2, r - 1);
    ctx.lineTo(-r + 1, -2);
    ctx.closePath();
    ctx.fill();

    // Metallic Cockpit Visor
    ctx.fillStyle = '#090d14';
    ctx.beginPath();
    ctx.roundRect(-6, -4.5, 12, 5, 2.5);
    ctx.fill();

    // Glowing Twin Optics
    const ox = this.dir.x * 1.8;
    const oy = this.dir.y * 1.2;
    ctx.fillStyle = isVulnerable ? (flash ? '#ef4444' : '#93c5fd') : '#f8fafc';
    ctx.fillRect(-4 + ox, -3 + oy, 3, 2.2);
    ctx.fillRect(1 + ox, -3 + oy, 3, 2.2);

    // Stunned ring indicator
    if (this.stunTimer > 0) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3, 0, Math.PI * 1.5);
      ctx.stroke();
    }

    ctx.restore();
  }
}

// 6. Main Game Manager
class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('packart_highscore')) || 0;
    this.level = 1;
    this.dotsEaten = 0;

    this.state = 'insert-coin'; // insert-coin, ready, playing, paused, dying, win-flash, game-over
    this.globalState = 'scatter';

    this.pacman = new PacKart();
    this.ghosts = [
      new RivalKart('Blinky', '#ef4444', '#fca5a5', 13.5, 11, 27, -3, 0),
      new RivalKart('Pinky',  '#f472b6', '#fbcfe8', 13.5, 14, 2,  -3, 2500),
      new RivalKart('Inky',   '#06b6d4', '#a5f3fc', 11.5, 14, 27, 32, 6000),
      new RivalKart('Clyde',  '#f97316', '#fed7aa', 15.5, 14, 0,  32, 9500)
    ];

    this.currentMap = this.cloneMap(MAP);
    this.particles = [];
    this.popups = [];
    this.shells = [];
    this.mines = [];
    this.respawnTimers = [];

    // Mario Kart Item Roulette State
    this.heldItem = null;
    this.isRollingItem = false;
    this.rouletteTimer = null;

    // Countdown & Rocket Start
    this.countdownStep = 3;
    this.countdownTimer = null;
    this.rocketStartWindow = false;
    this.rocketStartClaimed = false;

    this.stateTimer = 0;
    this.frightenedDuration = 6500;
    this.frightenedStart = 0;
    this.consecutiveEatenGhosts = 0;
    this.winFlashFrame = 0;
    this.frameCount = 0;
    this.shakeFrames = 0;
    this.keysPressed = {};
  }

  init() {
    this.updateCircuitLabel();
    this.updateStatsDisplay();
    this.updateItemSlotUI();
    this.setupListeners();
    this.gameLoop();
  }

  cloneMap(arr) {
    return arr.map(row => row.slice());
  }

  getCircuitTheme() {
    return CIRCUITS[(this.level - 1) % CIRCUITS.length];
  }

  updateCircuitLabel() {
    const el = document.getElementById('circuit-name');
    if (el) el.textContent = this.getCircuitTheme().name;
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      this.keysPressed[e.code] = true;
      this.handleInput(e.code, e.key);
    });

    window.addEventListener('keyup', (e) => {
      delete this.keysPressed[e.code];
      this.updateDpadVisual(null);
    });

    // D-Pad pointer controls (supports sliding thumb across buttons)
    const dpad = document.getElementById('dpad');
    if (dpad) {
      let dpadActive = false;
      const pickDpadDir = (clientX, clientY) => {
        const el = document.elementFromPoint(clientX, clientY);
        const btn = el?.closest?.('.dpad-btn');
        if (btn && btn.dataset.dir) {
          this.setDirection(btn.dataset.dir);
          this.updateDpadVisual(btn.dataset.dir);
        }
      };

      dpad.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        dpadActive = true;
        dpad.setPointerCapture?.(e.pointerId);
        pickDpadDir(e.clientX, e.clientY);
      });

      dpad.addEventListener('pointermove', (e) => {
        if (!dpadActive) return;
        e.preventDefault();
        pickDpadDir(e.clientX, e.clientY);
      });

      const endDpad = () => {
        if (!dpadActive) return;
        dpadActive = false;
        this.updateDpadVisual(null);
      };
      dpad.addEventListener('pointerup', endDpad);
      dpad.addEventListener('pointercancel', endDpad);
    }

    // Direct swipe steering on the game canvas + tap for Rocket Start
    const stage = document.getElementById('screen-container');
    if (stage) {
      let swipeStartX = 0;
      let swipeStartY = 0;
      let isSwiping = false;
      const SWIPE_THRESHOLD = 18;

      stage.addEventListener('touchstart', (e) => {
        if (e.target.closest('button')) return;
        if (this.state === 'ready' && this.rocketStartWindow && !this.rocketStartClaimed) {
          this.rocketStartClaimed = true;
        }
        if (e.touches.length === 1) {
          swipeStartX = e.touches[0].clientX;
          swipeStartY = e.touches[0].clientY;
          isSwiping = true;
        }
      }, { passive: true });

      stage.addEventListener('touchmove', (e) => {
        if (!isSwiping || e.touches.length !== 1) return;
        if (this.state === 'playing' || this.state === 'ready') {
          e.preventDefault();
          const dx = e.touches[0].clientX - swipeStartX;
          const dy = e.touches[0].clientY - swipeStartY;
          if (Math.abs(dx) >= SWIPE_THRESHOLD || Math.abs(dy) >= SWIPE_THRESHOLD) {
            if (Math.abs(dx) > Math.abs(dy)) {
              this.setDirection(dx > 0 ? 'right' : 'left');
            } else {
              this.setDirection(dy > 0 ? 'down' : 'up');
            }
            // Reset anchor for fluid chained turns without lifting finger
            swipeStartX = e.touches[0].clientX;
            swipeStartY = e.touches[0].clientY;
          }
        }
      }, { passive: false });

      const endSwipe = () => {
        isSwiping = false;
        this.updateDpadVisual(null);
      };
      stage.addEventListener('touchend', endSwipe, { passive: true });
      stage.addEventListener('touchcancel', endSwipe, { passive: true });
    }

    // UI Buttons
    document.getElementById('btn-sound')?.addEventListener('click', () => sounds.toggle());
    document.getElementById('btn-pause')?.addEventListener('click', () => this.togglePause());
    document.getElementById('resume-btn')?.addEventListener('click', () => this.togglePause());
    document.getElementById('insert-coin-btn')?.addEventListener('click', () => this.startRace());
    document.getElementById('restart-btn')?.addEventListener('click', () => this.restartGame());
    document.getElementById('item-slot-btn')?.addEventListener('click', () => this.useHeldItem());
    document.getElementById('boost-btn')?.addEventListener('click', () => {
      if (this.state === 'playing') this.pacman.toggleManualNitro();
    });
  }

  updateDpadVisual(activeDir) {
    document.querySelectorAll('.dpad-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.dir === activeDir);
    });
  }

  setDirection(dirName) {
    if (this.state !== 'playing' && this.state !== 'ready') return;
    switch (dirName) {
      case 'up':    this.pacman.nextDir = DIR_UP; break;
      case 'down':  this.pacman.nextDir = DIR_DOWN; break;
      case 'left':  this.pacman.nextDir = DIR_LEFT; break;
      case 'right': this.pacman.nextDir = DIR_RIGHT; break;
    }
    this.updateDpadVisual(dirName);
  }

  handleInput(keyCode, key = '') {
    if (this.state === 'insert-coin') {
      if (keyCode === 'Space' || keyCode === 'Enter') {
        this.startRace();
      }
      return;
    }

    if (this.state === 'game-over') {
      if (keyCode === 'Space' || keyCode === 'Enter') {
        this.restartGame();
      }
      return;
    }

    if (keyCode === 'KeyP') {
      this.togglePause();
      return;
    }

    if (keyCode === 'KeyM') {
      sounds.toggle();
      return;
    }

    if (this.state === 'ready' && keyCode === 'Space') {
      if (this.rocketStartWindow && !this.rocketStartClaimed) {
        this.rocketStartClaimed = true;
      }
      return;
    }

    if (this.state === 'playing') {
      if (keyCode === 'Space') {
        this.useHeldItem();
        return;
      }
      if (keyCode === 'ShiftLeft' || keyCode === 'ShiftRight') {
        this.pacman.toggleManualNitro();
        return;
      }
    }

    if (this.state === 'playing' || this.state === 'ready') {
      const k = key.toLowerCase();
      if (keyCode === 'ArrowUp' || keyCode === 'KeyW' || k === 'w' || k === 'z') {
        this.setDirection('up');
      } else if (keyCode === 'ArrowDown' || keyCode === 'KeyS' || k === 's') {
        this.setDirection('down');
      } else if (keyCode === 'ArrowLeft' || keyCode === 'KeyA' || k === 'a' || k === 'q') {
        this.setDirection('left');
      } else if (keyCode === 'ArrowRight' || keyCode === 'KeyD' || k === 'd') {
        this.setDirection('right');
      }
    }
  }

  startRace() {
    if (this.state !== 'insert-coin') return;
    sounds.init();
    document.getElementById('start-screen')?.classList.add('hidden');
    this.startReadyCountdown();
  }

  startReadyCountdown() {
    this.state = 'ready';
    this.rocketStartWindow = false;
    this.rocketStartClaimed = false;

    const screen = document.getElementById('ready-screen');
    const numEl = document.getElementById('countdown-number');
    screen?.classList.remove('hidden');

    let step = 3;
    const tick = () => {
      if (this.state !== 'ready') return;
      if (step > 0) {
        if (numEl) {
          numEl.textContent = String(step);
          numEl.classList.remove('go');
        }
        sounds.playCountdown(false);
        if (step === 1) {
          this.rocketStartWindow = true;
        }
        step--;
        this.countdownTimer = setTimeout(tick, 620);
      } else {
        if (numEl) {
          numEl.textContent = 'GO!';
          numEl.classList.add('go');
        }
        sounds.playCountdown(true);
        this.state = 'playing';
        this.stateTimer = Date.now();
        this.ghosts.forEach(g => g.spawnTimer = Date.now());

        if (this.rocketStartClaimed) {
          this.score += 150;
          this.pacman.activateTimedTurbo(110, 'DÉPART TURBO ! +150');
        }

        setTimeout(() => {
          screen?.classList.add('hidden');
        }, 420);
      }
    };

    clearTimeout(this.countdownTimer);
    tick();
  }

  togglePause() {
    if (this.state !== 'playing' && this.state !== 'paused') return;
    const screen = document.getElementById('paused-screen');
    if (this.state === 'playing') {
      this.state = 'paused';
      screen?.classList.remove('hidden');
      sounds.stopStarLoop();
    } else {
      this.state = 'playing';
      screen?.classList.add('hidden');
      if (this.pacman.starFrames > 0) sounds.startStarLoop();
    }
  }

  // Mario Kart Item Box Roulette
  scheduleItemBoxRespawn(gx, gy) {
    this.respawnTimers.push({ gx, gy, framesLeft: 900 }); // 15s respawn
  }

  triggerItemRoulette() {
    if (this.heldItem || this.isRollingItem) {
      // Already holding an item: convert pickup to Nitro charge!
      this.pacman.nitro = Math.min(100, this.pacman.nitro + 30);
      this.addPopup(this.pacman.x + TILE_SIZE / 2, this.pacman.y - 6, '+30% NITRO', '#38bdf8');
      sounds.playItemLock();
      return;
    }

    this.isRollingItem = true;
    const slotBtn = document.getElementById('item-slot-btn');
    slotBtn?.classList.remove('empty');
    slotBtn?.classList.add('roulette');

    let ticks = 0;
    const maxTicks = 12;
    const stepRoulette = () => {
      const previewKey = ITEM_KEYS[ticks % ITEM_KEYS.length];
      this.renderItemPreview(ITEMS[previewKey]);
      sounds.playRouletteTick(ticks);
      ticks++;

      if (ticks < maxTicks) {
        this.rouletteTimer = setTimeout(stepRoulette, 70 + ticks * 6);
      } else {
        const chosenKey = ITEM_KEYS[Math.floor(Math.random() * ITEM_KEYS.length)];
        this.heldItem = ITEMS[chosenKey];
        this.isRollingItem = false;
        slotBtn?.classList.remove('roulette');
        this.updateItemSlotUI();
        sounds.playItemLock();
        this.addPopup(this.pacman.x + TILE_SIZE / 2, this.pacman.y - 8, this.heldItem.label, '#facc15');
      }
    };

    clearTimeout(this.rouletteTimer);
    stepRoulette();
  }

  renderItemPreview(item) {
    const iconEl = document.getElementById('item-icon');
    const nameEl = document.getElementById('item-name');
    const slotBtn = document.getElementById('item-slot-btn');
    if (iconEl) iconEl.textContent = item.icon;
    if (nameEl) nameEl.textContent = item.label;
    if (slotBtn) {
      slotBtn.classList.remove('has-turbo', 'has-shell', 'has-star', 'has-emp');
      slotBtn.classList.add(item.cssClass);
    }
  }

  updateItemSlotUI() {
    const iconEl = document.getElementById('item-icon');
    const nameEl = document.getElementById('item-name');
    const slotBtn = document.getElementById('item-slot-btn');
    if (!slotBtn) return;

    slotBtn.classList.remove('has-turbo', 'has-shell', 'has-star', 'has-emp', 'empty');
    if (this.heldItem) {
      if (iconEl) iconEl.textContent = this.heldItem.icon;
      if (nameEl) nameEl.textContent = this.heldItem.label;
      slotBtn.classList.add(this.heldItem.cssClass);
    } else {
      if (iconEl) iconEl.textContent = '?';
      if (nameEl) nameEl.textContent = 'AUCUN OBJET';
      slotBtn.classList.add('empty');
    }
  }

  useHeldItem() {
    if (!this.heldItem || this.state !== 'playing') return;
    const item = this.heldItem;
    this.heldItem = null;
    this.updateItemSlotUI();

    switch (item.id) {
      case 'turbo':
        this.pacman.activateTimedTurbo(155, 'NITRO TURBO !');
        break;
      case 'shell':
        this.shells.push(new PlasmaShell(this.pacman.x, this.pacman.y, this.pacman.facingDir));
        sounds.playShellLaunch();
        this.addPopup(this.pacman.x + TILE_SIZE / 2, this.pacman.y - 6, 'CARAPACE !', '#10b981');
        break;
      case 'star':
        this.pacman.activateStar(390);
        break;
      case 'emp': {
        const dropX = this.pacman.x - this.pacman.facingDir.x * TILE_SIZE;
        const dropY = this.pacman.y - this.pacman.facingDir.y * TILE_SIZE;
        this.mines.push(new EmpMine(dropX, dropY));
        sounds.playEmpDrop();
        this.addPopup(this.pacman.x + TILE_SIZE / 2, this.pacman.y - 6, 'MINE EMP !', '#f59e0b');
        break;
      }
    }
  }

  triggerFrightenedMode(durationMs = 6500) {
    this.frightenedDuration = durationMs;
    this.frightenedStart = Date.now();
    this.ghosts.forEach(ghost => {
      if (ghost.state !== 'house' && ghost.state !== 'eaten') {
        ghost.state = 'frightened';
        ghost.isFlashing = false;
      }
    });
  }

  knockoutRival(rival, points, label) {
    rival.state = 'eaten';
    rival.stunTimer = 0;
    this.score += points;
    this.shakeFrames = 8;
    sounds.playKO();
    this.spawnBurst(rival.x + TILE_SIZE / 2, rival.y + TILE_SIZE / 2, rival.color, 18);
    this.addPopup(rival.x + TILE_SIZE / 2, rival.y, label, '#facc15');
  }

  handleDeath() {
    sounds.stopStarLoop();
    this.pacman.lives--;
    this.updateStatsDisplay();

    if (this.pacman.lives <= 0) {
      this.state = 'game-over';
      const finalEl = document.getElementById('final-score');
      if (finalEl) finalEl.textContent = String(this.score).padStart(5, '0');
      document.getElementById('game-over-screen')?.classList.remove('hidden');
    } else {
      this.resetEntities();
      this.startReadyCountdown();
    }
  }

  resetEntities() {
    this.pacman.reset();
    this.ghosts.forEach(g => g.reset());
    this.shells = [];
    this.mines = [];
    this.globalState = 'scatter';
  }

  restartGame() {
    document.getElementById('game-over-screen')?.classList.add('hidden');
    this.score = 0;
    this.level = 1;
    this.currentMap = this.cloneMap(MAP);
    this.dotsEaten = 0;
    this.pacman.lives = 3;
    this.pacman.baseSpeed = 2.35;
    this.ghosts.forEach(g => g.baseSpeed = 2.05);
    this.heldItem = null;
    this.isRollingItem = false;
    this.respawnTimers = [];
    this.updateCircuitLabel();
    this.updateItemSlotUI();
    this.resetEntities();
    this.updateStatsDisplay();
    this.startReadyCountdown();
  }

  countRemainingCoins() {
    let coins = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (this.currentMap[r][c] === 2) coins++;
      }
    }
    return coins;
  }

  checkWin() {
    if (this.countRemainingCoins() === 0) {
      this.state = 'win-flash';
      sounds.stopStarLoop();
      sounds.playVictory();
      this.winFlashFrame = 0;
      this.addPopup(this.canvas.width / 2, this.canvas.height / 2, 'CIRCUIT TERMINÉ !', '#10b981');
    }
  }

  advanceLevel() {
    this.level++;
    this.currentMap = this.cloneMap(MAP);
    this.dotsEaten = 0;
    this.respawnTimers = [];

    const mult = 1 + (this.level - 1) * 0.08;
    this.pacman.baseSpeed = Math.min(2.35 * mult, 3.1);
    this.ghosts.forEach(g => {
      g.baseSpeed = Math.min(2.05 * mult, 2.85);
    });

    this.updateCircuitLabel();
    this.resetEntities();
    this.updateStatsDisplay();
    this.startReadyCountdown();
  }

  spawnBurst(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 1 + Math.random() * 3.2;
      this.particles.push(new Particle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, color, 2.8, 18 + Math.random() * 10));
    }
  }

  addPopup(x, y, text, color) {
    this.popups.push(new FloatingText(x, y, text, color));
  }

  updateStatsDisplay() {
    const scoreEl = document.getElementById('score');
    if (scoreEl) scoreEl.textContent = String(this.score).padStart(5, '0');

    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('packart_highscore', this.highScore);
    }
    const highEl = document.getElementById('high-score');
    if (highEl) highEl.textContent = String(this.highScore).padStart(5, '0');

    const speedEl = document.getElementById('speed-display');
    if (speedEl) {
      speedEl.innerHTML = `${Math.round(this.pacman.displaySpeedKmh)} <small>KM/H</small>`;
    }

    const levelEl = document.getElementById('level-display');
    if (levelEl) levelEl.textContent = `GP ${this.level}`;

    // Nitro Bar
    const pct = Math.round(this.pacman.nitro);
    const fillEl = document.getElementById('nitro-fill');
    const pctEl = document.getElementById('nitro-pct');
    const boostBtn = document.getElementById('boost-btn');
    if (fillEl) {
      fillEl.style.width = `${pct}%`;
      fillEl.classList.toggle('ready', pct >= 40);
    }
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (boostBtn) boostBtn.disabled = pct < 40 || this.state !== 'playing';

    // Coins remaining
    const remEl = document.getElementById('coins-remaining');
    if (remEl) remEl.textContent = `${this.countRemainingCoins()} PIÈCES`;

    // Shields (Lives)
    const livesDiv = document.getElementById('lives-display');
    if (livesDiv) {
      const count = Math.max(0, this.pacman.lives);
      if (livesDiv.childElementCount !== count) {
        livesDiv.innerHTML = '';
        for (let i = 0; i < count; i++) {
          livesDiv.innerHTML += `
            <span class="shield-pip" title="Bouclier actif">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M12 2 L20 5.5 V11.5 C20 16.5 16.5 20.5 12 22 C7.5 20.5 4 16.5 4 11.5 V5.5 Z" fill="#facc15"/>
              </svg>
            </span>`;
        }
      }
    }
  }

  gameLoop() {
    this.frameCount++;

    if (this.state === 'playing') {
      this.updatePlayingState();
    } else if (this.state === 'dying') {
      this.pacman.update();
    } else if (this.state === 'win-flash') {
      this.winFlashFrame++;
      if (this.winFlashFrame > 100) {
        this.advanceLevel();
      }
    }

    // Always update particles & popups for smooth juice
    this.particles.forEach(p => p.update());
    this.particles = this.particles.filter(p => p.life > 0);
    this.popups.forEach(t => t.update());
    this.popups = this.popups.filter(t => t.life > 0);
    if (this.shakeFrames > 0) this.shakeFrames--;

    this.drawGame();
    requestAnimationFrame(() => this.gameLoop());
  }

  updatePlayingState() {
    this.pacman.update();

    // Item Box respawns
    for (let i = this.respawnTimers.length - 1; i >= 0; i--) {
      const r = this.respawnTimers[i];
      r.framesLeft--;
      if (r.framesLeft <= 0) {
        this.currentMap[r.gy][r.gx] = 3;
        this.spawnBurst(r.gx * TILE_SIZE + TILE_SIZE / 2, r.gy * TILE_SIZE + TILE_SIZE / 2, '#38bdf8', 8);
        this.respawnTimers.splice(i, 1);
      }
    }

    // Scatter / Chase cycle
    const elapsed = Date.now() - this.stateTimer;
    if (this.globalState === 'scatter' && elapsed > 7000) {
      this.globalState = 'chase';
      this.stateTimer = Date.now();
      this.ghosts.forEach(g => {
        if (g.state === 'chase' || g.state === 'scatter') g.state = 'chase';
      });
    } else if (this.globalState === 'chase' && elapsed > 20000) {
      this.globalState = 'scatter';
      this.stateTimer = Date.now();
      this.ghosts.forEach(g => {
        if (g.state === 'chase' || g.state === 'scatter') g.state = 'scatter';
      });
    }

    // Frightened / Star timer
    const frigTime = Date.now() - this.frightenedStart;
    if (this.ghosts.some(g => g.state === 'frightened')) {
      if (frigTime > this.frightenedDuration) {
        this.ghosts.forEach(g => {
          if (g.state === 'frightened') g.state = this.globalState;
        });
      } else {
        const flash = (this.frightenedDuration - frigTime) < 1800;
        this.ghosts.forEach(g => {
          if (g.state === 'frightened') g.isFlashing = flash;
        });
      }
    }

    // Update Shells & EMP Mines
    this.shells.forEach(s => s.update());
    this.shells = this.shells.filter(s => s.alive);
    this.mines.forEach(m => m.update());
    this.mines = this.mines.filter(m => m.alive);

    // Update Rivals & Collisions
    this.ghosts.forEach(rival => {
      rival.update();
      this.checkCollisions(rival);
    });

    this.updateStatsDisplay();
  }

  checkCollisions(rival) {
    if (this.pacman.isDying || rival.state === 'eaten' || rival.state === 'house') return;

    const dx = this.pacman.x - rival.x;
    const dy = this.pacman.y - rival.y;
    if (dx * dx + dy * dy < 180) {
      // Can ram rivals if Star active, Frightened, Stunned, or Turbo-Mushroom smashing!
      if (rival.state === 'frightened' || this.pacman.starFrames > 0 || this.pacman.turboFrames > 0 || rival.stunTimer > 0) {
        this.consecutiveEatenGhosts++;
        const pts = 200 * Math.pow(2, Math.min(this.consecutiveEatenGhosts - 1, 3));
        this.knockoutRival(rival, pts, `KO ! +${pts}`);
      } else {
        this.state = 'dying';
        this.pacman.isDying = true;
        this.pacman.deathFrame = 0;
        this.shakeFrames = 14;
        sounds.playCrash();
        this.spawnBurst(this.pacman.x + TILE_SIZE / 2, this.pacman.y + TILE_SIZE / 2, '#ef4444', 22);
      }
    }
  }

  drawGame() {
    const ctx = this.ctx;
    const theme = this.getCircuitTheme();

    ctx.save();
    if (this.shakeFrames > 0) {
      const mag = this.shakeFrames * 0.45;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    // Track Asphalt Surface
    ctx.fillStyle = theme.track;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawCircuit(ctx, theme);
    this.drawTrackItems(ctx);

    this.mines.forEach(m => m.draw(ctx, this.frameCount));
    this.shells.forEach(s => s.draw(ctx, this.frameCount));

    if (this.state !== 'insert-coin') {
      this.pacman.draw(ctx, this.frameCount);
      this.ghosts.forEach(rival => rival.draw(ctx, this.frameCount));
    }

    this.particles.forEach(p => p.draw(ctx));
    this.popups.forEach(t => t.draw(ctx));

    ctx.restore();
  }

  drawCircuit(ctx, theme) {
    const winFlash = this.state === 'win-flash' && (Math.floor(this.winFlashFrame / 8) % 2 === 0);
    const edgeColor = winFlash ? '#f8fafc' : theme.wallEdge;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const tile = this.currentMap[r][c];
        const x = c * TILE_SIZE;
        const y = r * TILE_SIZE;

        if (tile === 1) {
          // Metallic Futuristic Barrier Block
          ctx.fillStyle = theme.wallBody;
          ctx.beginPath();
          ctx.roundRect(x + 1, y + 1, TILE_SIZE - 2, TILE_SIZE - 2, 4);
          ctx.fill();

          // Subtle bevel border only on edges touching open track
          ctx.strokeStyle = edgeColor;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          if (r > 0 && this.currentMap[r - 1][c] !== 1) {
            ctx.moveTo(x + 2, y + 1.5);
            ctx.lineTo(x + TILE_SIZE - 2, y + 1.5);
          }
          if (r < ROWS - 1 && this.currentMap[r + 1][c] !== 1) {
            ctx.moveTo(x + 2, y + TILE_SIZE - 1.5);
            ctx.lineTo(x + TILE_SIZE - 2, y + TILE_SIZE - 1.5);
          }
          if (c > 0 && this.currentMap[r][c - 1] !== 1) {
            ctx.moveTo(x + 1.5, y + 2);
            ctx.lineTo(x + 1.5, y + TILE_SIZE - 2);
          }
          if (c < COLS - 1 && this.currentMap[r][c + 1] !== 1) {
            ctx.moveTo(x + TILE_SIZE - 1.5, y + 2);
            ctx.lineTo(x + TILE_SIZE - 1.5, y + TILE_SIZE - 2);
          }
          ctx.stroke();
        } else if (tile === 5) {
          // Laser Pit Gate
          ctx.fillStyle = 'rgba(244, 114, 182, 0.75)';
          ctx.fillRect(x, y + TILE_SIZE / 2 - 2, TILE_SIZE, 4);
        } else if (tile === 4) {
          // Mario Kart Chevron Boost Pad
          const pulse = 0.65 + Math.sin(this.frameCount * 0.25) * 0.35;
          ctx.fillStyle = `rgba(56, 189, 248, ${0.22 * pulse})`;
          ctx.beginPath();
          ctx.roundRect(x + 2, y + 3, TILE_SIZE - 4, TILE_SIZE - 6, 4);
          ctx.fill();

          ctx.strokeStyle = (Math.floor(this.frameCount / 6) % 2 === 0) ? '#38bdf8' : '#facc15';
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let offset of [-4, 2]) {
            ctx.beginPath();
            ctx.moveTo(x + 7 + offset, y + 6);
            ctx.lineTo(x + 11 + offset, y + TILE_SIZE / 2);
            ctx.lineTo(x + 7 + offset, y + TILE_SIZE - 6);
            ctx.stroke();
          }
        }
      }
    }
  }

  drawTrackItems(ctx) {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const tile = this.currentMap[r][c];
        const cx = c * TILE_SIZE + TILE_SIZE / 2;
        const cy = r * TILE_SIZE + TILE_SIZE / 2;

        if (tile === 2) {
          // Energy Coin
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(cx, cy, 2.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fef9c3';
          ctx.beginPath();
          ctx.arc(cx - 0.7, cy - 0.7, 1, 0, Math.PI * 2);
          ctx.fill();
        } else if (tile === 3) {
          // Mario Kart Holographic Item Box (?)
          const bob = Math.sin(this.frameCount * 0.12 + c) * 1.6;
          const hue = (this.frameCount * 3 + r * 20) % 360;

          ctx.save();
          ctx.translate(cx, cy + bob);

          ctx.fillStyle = `hsla(${hue}, 85%, 58%, 0.25)`;
          ctx.beginPath();
          ctx.roundRect(-8, -8, 16, 16, 4);
          ctx.fill();

          ctx.strokeStyle = `hsl(${hue}, 90%, 68%)`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(-6.5, -6.5, 13, 13, 3);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = '800 10px "Exo 2", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', 0, 0.5);

          ctx.restore();
        }
      }
    }
  }
}

const game = new Game();
window.onload = () => {
  game.init();
};
