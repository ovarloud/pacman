// Pac-Man Arcade Classique - Game Engine

// 1. Map Layout (28x31)
// 1 = Wall, 2 = Dot, 3 = Power Pellet, 0 = Empty, 5 = Ghost Gate
const MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
  [0,0,0,0,0,1,2,1,1,0,1,1,1,5,5,1,1,1,0,1,1,2,1,0,0,0,0,0],
  [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
  [0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,0,0], // Tunnel Row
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
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const TILE_SIZE = 16;
const COLS = 28;
const ROWS = 31;

// Directions
const DIR_UP = { x: 0, y: -1, angle: 1.5 * Math.PI };
const DIR_DOWN = { x: 0, y: 1, angle: 0.5 * Math.PI };
const DIR_LEFT = { x: -1, y: 0, angle: Math.PI };
const DIR_RIGHT = { x: 1, y: 0, angle: 0 };

// Grid-Alignment math helper
function getNextTileCenter(currentVal, dirVal) {
  if (dirVal > 0) {
    return Math.floor(currentVal / TILE_SIZE) * TILE_SIZE + TILE_SIZE;
  } else if (dirVal < 0) {
    return Math.ceil(currentVal / TILE_SIZE) * TILE_SIZE - TILE_SIZE;
  }
  return currentVal;
}

// 2. Synthesized Audio Engine (Web Audio API)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.sirenInterval = null;
    this.wakaAlt = false;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    const btnCap = document.querySelector('#btn-sound .btn-cap');
    if (this.enabled) {
      document.getElementById('btn-sound').classList.remove('muted');
      if (btnCap) btnCap.style.background = 'radial-gradient(circle at 35% 35%, #ff4d4d, #cc0000)';
    } else {
      document.getElementById('btn-sound').classList.add('muted');
      if (btnCap) btnCap.style.background = 'radial-gradient(circle at 35% 35%, #555, #222)';
    }
    return this.enabled;
  }

  playTone(frequency, type, duration, volume = 0.1, startTimeOffset = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, this.ctx.currentTime + startTimeOffset);
      
      gain.gain.setValueAtTime(volume, this.ctx.currentTime + startTimeOffset);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + startTimeOffset + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(this.ctx.currentTime + startTimeOffset);
      osc.stop(this.ctx.currentTime + startTimeOffset + duration);
    } catch (e) {
      console.warn("Audio play blocked/failed:", e);
    }
  }

  playCoin() {
    this.init();
    this.playTone(988, 'sine', 0.08, 0.1, 0);
    this.playTone(1318, 'sine', 0.25, 0.1, 0.08);
  }

  playStartTheme() {
    this.init();
    if (!this.enabled) return;
    
    // Iconic Intro notes & timings
    const introNotes = [
      { f: 494, d: 0.1 }, { f: 988, d: 0.1 }, { f: 740, d: 0.1 }, { f: 622, d: 0.1 },
      { f: 988, d: 0.05 }, { f: 740, d: 0.05 }, { f: 622, d: 0.15 },
      { f: 523, d: 0.1 }, { f: 1047, d: 0.1 }, { f: 784, d: 0.1 }, { f: 659, d: 0.1 },
      { f: 1047, d: 0.05 }, { f: 784, d: 0.05 }, { f: 659, d: 0.15 },
      { f: 494, d: 0.1 }, { f: 988, d: 0.1 }, { f: 740, d: 0.1 }, { f: 622, d: 0.1 },
      { f: 988, d: 0.05 }, { f: 740, d: 0.05 }, { f: 622, d: 0.15 },
      { f: 622, d: 0.05 }, { f: 659, d: 0.05 }, { f: 698, d: 0.05 },
      { f: 698, d: 0.05 }, { f: 740, d: 0.05 }, { f: 784, d: 0.05 },
      { f: 784, d: 0.05 }, { f: 831, d: 0.05 }, { f: 880, d: 0.05 },
      { f: 988, d: 0.2 }
    ];

    let accumTime = 0;
    introNotes.forEach(note => {
      this.playTone(note.f, 'triangle', note.d, 0.15, accumTime);
      accumTime += note.d;
    });
  }

  playWaka() {
    if (!this.enabled) return;
    this.wakaAlt = !this.wakaAlt;
    const freq = this.wakaAlt ? 320 : 440;
    this.playTone(freq, 'triangle', 0.08, 0.08);
  }

  playPowerPelletSiren() {
    if (!this.enabled) return;
    this.playTone(180, 'sine', 0.1, 0.05);
    this.playTone(280, 'sine', 0.1, 0.05, 0.05);
  }

  playEatGhost() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.4);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } catch (e) {
      console.warn(e);
    }
  }

  playDeath() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, now);
      osc.frequency.linearRampToValueAtTime(50, now + 1.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 1.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.2);
      
      // Add a small noise/crackle overlay for disintegration effect
      setTimeout(() => {
        this.playTone(80, 'square', 0.2, 0.1);
        this.playTone(40, 'square', 0.3, 0.1, 0.1);
      }, 400);
    } catch (e) {
      console.warn(e);
    }
  }

  playSirenLoop() {
    if (this.sirenInterval) return;
    this.sirenInterval = setInterval(() => {
      if (this.enabled && this.ctx && game.state === 'playing') {
        const baseFreq = 250 + Math.sin(Date.now() / 200) * 50;
        this.playTone(baseFreq, 'triangle', 0.15, 0.03);
      }
    }, 150);
  }

  stopSirenLoop() {
    if (this.sirenInterval) {
      clearInterval(this.sirenInterval);
      this.sirenInterval = null;
    }
  }
}

const sounds = new SoundEngine();

// 3. Pac-Man Entity
class Pacman {
  constructor() {
    this.reset();
  }

  reset() {
    this.gridX = 13;
    this.gridY = 23;
    this.x = 216; // Starts exactly at gridX = 13.5 (halfway)
    this.y = 368;
    
    this.dir = DIR_LEFT;
    this.nextDir = DIR_LEFT;
    
    this.speed = 1.9;
    this.mouthAngle = 0.2;
    this.mouthSpeed = 0.02;
    this.mouthOpening = true;
    this.lives = 3;
    this.isDying = false;
    this.deathFrame = 0;
  }

  update() {
    if (this.isDying) {
      this.deathFrame++;
      if (this.deathFrame > 60) {
        game.handleDeath();
      }
      return;
    }

    // Allow instant reversal of direction (very responsive)
    if (this.nextDir.x === -this.dir.x && this.nextDir.y === -this.dir.y) {
      this.dir = this.nextDir;
    }

    let movedX = this.dir.x * this.speed;
    let movedY = this.dir.y * this.speed;

    if (this.dir.x !== 0) {
      const nextX = this.x + movedX;
      const center = getNextTileCenter(this.x, this.dir.x);

      // Check if we crossed the center of the next tile
      if ((this.dir.x > 0 && nextX >= center) || (this.dir.x < 0 && nextX <= center)) {
        this.x = center;
        this.gridX = Math.round(center / TILE_SIZE);
        this.gridY = Math.round(this.y / TILE_SIZE);

        // Handle Warp Tunnels
        if (this.gridX < 0) {
          this.gridX = COLS - 1;
          this.x = this.gridX * TILE_SIZE;
        } else if (this.gridX >= COLS) {
          this.gridX = 0;
          this.x = this.gridX * TILE_SIZE;
        }

        // At tile center: change direction if nextDir is valid, otherwise continue or stop
        if (this.isValidMove(this.nextDir)) {
          this.dir = this.nextDir;
          movedX = this.dir.x * this.speed;
        } else if (!this.isValidMove(this.dir)) {
          this.dir = { x: 0, y: 0, angle: this.dir.angle }; // Stop at wall
          movedX = 0;
        }
      } else {
        this.x = nextX;
      }
    } else if (this.dir.y !== 0) {
      const nextY = this.y + movedY;
      const center = getNextTileCenter(this.y, this.dir.y);

      // Check if we crossed the center
      if ((this.dir.y > 0 && nextY >= center) || (this.dir.y < 0 && nextY <= center)) {
        this.y = center;
        this.gridX = Math.round(this.x / TILE_SIZE);
        this.gridY = Math.round(center / TILE_SIZE);

        if (this.isValidMove(this.nextDir)) {
          this.dir = this.nextDir;
          movedY = this.dir.y * this.speed;
        } else if (!this.isValidMove(this.dir)) {
          this.dir = { x: 0, y: 0, angle: this.dir.angle }; // Stop
          movedY = 0;
        }
      } else {
        this.y = nextY;
      }
    } else {
      // Stopped: check if nextDir is now a valid path
      if (this.isValidMove(this.nextDir)) {
        this.dir = this.nextDir;
      }
    }

    // 2. Check for dots eating (based on rounded position)
    const currentGridX = Math.round(this.x / TILE_SIZE);
    const currentGridY = Math.round(this.y / TILE_SIZE);
    
    if (currentGridX >= 0 && currentGridX < COLS && currentGridY >= 0 && currentGridY < ROWS) {
      const tile = game.currentMap[currentGridY][currentGridX];
      if (tile === 2) { // Dot
        game.currentMap[currentGridY][currentGridX] = 0;
        game.score += 10;
        game.dotsEaten++;
        sounds.playWaka();
        game.checkWin();
      } else if (tile === 3) { // Power Pellet
        game.currentMap[currentGridY][currentGridX] = 0;
        game.score += 50;
        game.dotsEaten++;
        sounds.playTone(330, 'square', 0.25, 0.1);
        game.triggerFrightenedMode();
        game.checkWin();
      }
    }

    // Mouth animation speed control
    if (movedX !== 0 || movedY !== 0) {
      if (this.mouthOpening) {
        this.mouthAngle += this.mouthSpeed;
        if (this.mouthAngle >= 0.4) this.mouthOpening = false;
      } else {
        this.mouthAngle -= this.mouthSpeed;
        if (this.mouthAngle <= 0.05) this.mouthOpening = true;
      }
    } else {
      this.mouthAngle = 0.2;
    }
  }

  isValidMove(direction) {
    if (direction.x === 0 && direction.y === 0) return true;

    // Current grid position (snapped)
    const gx = Math.round(this.x / TILE_SIZE);
    const gy = Math.round(this.y / TILE_SIZE);

    // Next grid cell
    const nextGx = gx + direction.x;
    const nextGy = gy + direction.y;

    // Boundary check / Warp Tunnel check
    if (nextGy === 14 && (nextGx < 0 || nextGx >= COLS)) {
      return true;
    }

    if (nextGx < 0 || nextGx >= COLS || nextGy < 0 || nextGy >= ROWS) {
      return false;
    }

    const tile = game.currentMap[nextGy][nextGx];
    return tile !== 1 && tile !== 5; // Can't walk on walls (1) or Ghost Gate (5)
  }

  draw(ctx) {
    if (this.isDying) {
      this.drawDeathAnimation(ctx);
      return;
    }

    ctx.save();
    ctx.fillStyle = '#ffff00';
    ctx.shadowBlur = 4;
    ctx.shadowColor = '#ffff00';

    ctx.translate(this.x + TILE_SIZE / 2, this.y + TILE_SIZE / 2);
    ctx.rotate(this.dir.angle);

    ctx.beginPath();
    ctx.arc(0, 0, TILE_SIZE / 2 - 1, this.mouthAngle * Math.PI, (2 - this.mouthAngle) * Math.PI);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  drawDeathAnimation(ctx) {
    ctx.save();
    ctx.fillStyle = '#ffff00';
    ctx.translate(this.x + TILE_SIZE / 2, this.y + TILE_SIZE / 2);

    const maxFrames = 50;
    const progress = Math.min(this.deathFrame / maxFrames, 1);
    const angleOffset = progress * Math.PI;

    if (progress < 1) {
      ctx.beginPath();
      ctx.arc(0, 0, TILE_SIZE / 2 - 1, angleOffset, 2 * Math.PI - angleOffset);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#ffcc00';
      const particleProgress = (this.deathFrame - maxFrames) / 10;
      if (particleProgress > 0) {
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const r = (TILE_SIZE / 2) * (1 + particleProgress * 1.5);
          ctx.beginPath();
          ctx.arc(Math.cos(angle) * r, Math.sin(angle) * r, 2 - particleProgress, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }
}

// 4. Ghost Entity
class Ghost {
  constructor(name, color, startGridX, startGridY, scatterTargetX, scatterTargetY, exitDelay) {
    this.name = name;
    this.color = color;
    this.startGridX = startGridX;
    this.startGridY = startGridY;
    this.scatterTargetX = scatterTargetX;
    this.scatterTargetY = scatterTargetY;
    this.exitDelay = exitDelay;
    
    this.reset();
  }

  reset() {
    this.gridX = this.startGridX;
    this.gridY = this.startGridY;
    this.x = this.gridX * TILE_SIZE;
    this.y = this.gridY * TILE_SIZE;
    
    this.dir = DIR_UP;
    this.speed = 1.7;
    this.baseSpeed = 1.7;
    
    this.state = 'house'; // house, exit-house, chase, scatter, frightened, eaten
    this.targetTile = { x: 0, y: 0 };
    this.spawnTimer = Date.now();
    this.frightenedTimer = 0;
    this.isFlashing = false;
  }

  update() {
    if (this.state === 'house') {
      if (Date.now() - this.spawnTimer > this.exitDelay) {
        this.state = 'exit-house';
      } else {
        // Bounce up and down inside the house
        this.y += this.dir.y * this.speed;
        const currentTileY = Math.floor(this.y / TILE_SIZE);
        if (currentTileY <= 13) this.dir = DIR_DOWN;
        if (currentTileY >= 15) this.dir = DIR_UP;
        return;
      }
    }

    // Set Speed depending on State
    if (this.state === 'frightened') {
      this.speed = this.baseSpeed * 0.55;
    } else if (this.state === 'eaten') {
      this.speed = this.baseSpeed * 2.2;
    } else {
      this.speed = this.baseSpeed;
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

        if (this.gridX < 0) {
          this.gridX = COLS - 1;
          this.x = this.gridX * TILE_SIZE;
        } else if (this.gridX >= COLS) {
          this.gridX = 0;
          this.x = this.gridX * TILE_SIZE;
        }

        this.ghostDecisionAtCenter();
        movedX = this.dir.x * this.speed;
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

        this.ghostDecisionAtCenter();
        movedY = this.dir.y * this.speed;
      } else {
        this.y = nextY;
      }
    }
  }

  ghostDecisionAtCenter() {
    if (this.state === 'exit-house') {
      if (this.gridX === 13 || this.gridX === 14) {
        if (this.gridY > 11) {
          this.dir = DIR_UP;
        } else {
          this.gridY = 11;
          this.y = 11 * TILE_SIZE;
          this.state = game.globalState;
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
        this.exitDelay = 1000;
      } else {
        this.chooseNextDirection();
      }
    } else if (this.state === 'frightened') {
      this.chooseFrightenedDirection();
    } else if (this.state === 'chase' || this.state === 'scatter') {
      this.updateTarget();
      this.chooseNextDirection();
    }
  }

  updateTarget() {
    if (game.globalState === 'scatter') {
      this.targetTile = { x: this.scatterTargetX, y: this.scatterTargetY };
      return;
    }

    switch (this.name) {
      case 'Blinky':
        this.targetTile = { x: game.pacman.gridX, y: game.pacman.gridY };
        break;

      case 'Pinky':
        this.targetTile = {
          x: game.pacman.gridX + game.pacman.dir.x * 4,
          y: game.pacman.gridY + game.pacman.dir.y * 4
        };
        break;

      case 'Inky':
        const pAheadX = game.pacman.gridX + game.pacman.dir.x * 2;
        const pAheadY = game.pacman.gridY + game.pacman.dir.y * 2;
        const vecX = pAheadX - game.ghosts[0].gridX;
        const vecY = pAheadY - game.ghosts[0].gridY;
        this.targetTile = {
          x: game.ghosts[0].gridX + vecX * 2,
          y: game.ghosts[0].gridY + vecY * 2
        };
        break;

      case 'Clyde':
        const dx = game.pacman.gridX - this.gridX;
        const dy = game.pacman.gridY - this.gridY;
        const distSq = dx * dx + dy * dy;
        if (distSq > 64) {
          this.targetTile = { x: game.pacman.gridX, y: game.pacman.gridY };
        } else {
          this.targetTile = { x: this.scatterTargetX, y: this.scatterTargetY };
        }
        break;
    }
  }

  chooseNextDirection() {
    const directions = [DIR_UP, DIR_LEFT, DIR_DOWN, DIR_RIGHT];
    let bestDir = null;
    let minDistance = Infinity;

    directions.forEach(direction => {
      if (direction.x === -this.dir.x && direction.y === -this.dir.y) {
        return;
      }

      const nextGx = this.gridX + direction.x;
      const nextGy = this.gridY + direction.y;

      if (nextGx >= 0 && nextGx < COLS && nextGy >= 0 && nextGy < ROWS) {
        const tile = game.currentMap[nextGy][nextGx];
        
        if (tile !== 1) {
          if (tile === 5 && this.state !== 'exit-house' && this.state !== 'eaten') {
            return;
          }

          const dx = nextGx - this.targetTile.x;
          const dy = nextGy - this.targetTile.y;
          const distance = dx * dx + dy * dy;

          if (distance < minDistance) {
            minDistance = distance;
            bestDir = direction;
          }
        }
      }
    });

    if (bestDir) {
      this.dir = bestDir;
    }
  }

  chooseFrightenedDirection() {
    const directions = [DIR_UP, DIR_LEFT, DIR_DOWN, DIR_RIGHT];
    const validMoves = [];

    directions.forEach(direction => {
      if (direction.x === -this.dir.x && direction.y === -this.dir.y) return;

      const nextGx = this.gridX + direction.x;
      const nextGy = this.gridY + direction.y;

      if (nextGx >= 0 && nextGx < COLS && nextGy >= 0 && nextGy < ROWS) {
        const tile = game.currentMap[nextGy][nextGx];
        if (tile !== 1 && tile !== 5) {
          validMoves.push(direction);
        }
      }
    });

    if (validMoves.length > 0) {
      this.dir = validMoves[Math.floor(Math.random() * validMoves.length)];
    } else {
      this.dir = { x: -this.dir.x, y: -this.dir.y, angle: this.dir.angle + Math.PI };
    }
  }

  draw(ctx, frameCount) {
    ctx.save();
    ctx.shadowBlur = 4;
    ctx.shadowColor = this.state === 'frightened' ? (this.isFlashing ? '#fff' : '#2121ff') : this.color;

    const rx = this.x;
    const ry = this.y;
    const radius = TILE_SIZE / 2;

    if (this.state === 'eaten') {
      this.drawEyes(ctx, rx + radius, ry + radius);
      ctx.restore();
      return;
    }

    const wavePhase = Math.floor(frameCount / 8) % 2;
    ctx.fillStyle = this.state === 'frightened' 
      ? (this.isFlashing ? '#ffffff' : '#2121ff') 
      : this.color;

    ctx.beginPath();
    ctx.arc(rx + radius, ry + radius, radius - 0.5, Math.PI, 0, false);
    ctx.lineTo(rx + TILE_SIZE - 0.5, ry + TILE_SIZE);
    
    if (wavePhase === 0) {
      ctx.lineTo(rx + TILE_SIZE * 0.85, ry + TILE_SIZE * 0.85);
      ctx.lineTo(rx + TILE_SIZE * 0.7, ry + TILE_SIZE);
      ctx.lineTo(rx + TILE_SIZE * 0.5, ry + TILE_SIZE * 0.85);
      ctx.lineTo(rx + TILE_SIZE * 0.3, ry + TILE_SIZE);
      ctx.lineTo(rx + TILE_SIZE * 0.15, ry + TILE_SIZE * 0.85);
    } else {
      ctx.lineTo(rx + TILE_SIZE * 0.85, ry + TILE_SIZE);
      ctx.lineTo(rx + TILE_SIZE * 0.65, ry + TILE_SIZE * 0.85);
      ctx.lineTo(rx + TILE_SIZE * 0.5, ry + TILE_SIZE);
      ctx.lineTo(rx + TILE_SIZE * 0.35, ry + TILE_SIZE * 0.85);
      ctx.lineTo(rx + TILE_SIZE * 0.15, ry + TILE_SIZE);
    }
    
    ctx.lineTo(rx + 0.5, ry + TILE_SIZE);
    ctx.closePath();
    ctx.fill();

    if (this.state === 'frightened') {
      this.drawFrightenedFace(ctx, rx + radius, ry + radius);
    } else {
      this.drawEyes(ctx, rx + radius, ry + radius);
    }

    ctx.restore();
  }

  drawEyes(ctx, centerX, centerY) {
    ctx.fillStyle = '#ffffff';
    const ox = this.dir.x * 2.5;
    const oy = this.dir.y * 2.5;

    ctx.beginPath();
    ctx.arc(centerX - 3.5, centerY - 2, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX + 3.5, centerY - 2, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1111bb';
    ctx.beginPath();
    ctx.arc(centerX - 3.5 + ox, centerY - 2 + oy, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX + 3.5 + ox, centerY - 2 + oy, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  drawFrightenedFace(ctx, centerX, centerY) {
    const isFlashingRed = this.isFlashing && (Math.floor(Date.now() / 250) % 2 === 0);
    ctx.fillStyle = isFlashingRed ? '#ff0000' : '#ffb852';

    ctx.fillRect(centerX - 4.5, centerY - 3, 2, 2);
    ctx.fillRect(centerX + 2.5, centerY - 3, 2, 2);

    ctx.strokeStyle = isFlashingRed ? '#ff0000' : '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(centerX - 6, centerY + 3);
    ctx.lineTo(centerX - 4, centerY + 1);
    ctx.lineTo(centerX - 2, centerY + 3);
    ctx.lineTo(centerX,     centerY + 1);
    ctx.lineTo(centerX + 2, centerY + 3);
    ctx.lineTo(centerX + 4, centerY + 1);
    ctx.lineTo(centerX + 6, centerY + 3);
    ctx.stroke();
  }
}

// 5. Game Manager
class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('pacman_highscore')) || 0;
    this.level = 1;
    this.dotsEaten = 0;
    
    this.state = 'insert-coin';
    this.globalState = 'scatter';
    
    this.pacman = new Pacman();
    this.ghosts = [
      new Ghost('Blinky', '#ff0000', 13.5, 11, 27, -3, 0),
      new Ghost('Pinky', '#ffb8ff', 13.5, 14, 2, -3, 3000),
      new Ghost('Inky', '#00ffff', 11.5, 14, 27, 32, 7000),
      new Ghost('Clyde', '#ffb852', 15.5, 14, 0, 32, 12000)
    ];

    this.currentMap = this.cloneMap(MAP);
    
    this.timer = 0;
    this.stateTimer = 0;
    this.frightenedDuration = 6000;
    this.frightenedStart = 0;
    
    this.consecutiveEatenGhosts = 0;
    this.winFlashFrame = 0;
    this.frameCount = 0;
    this.keysPressed = {};

    this.joystickShaft = document.getElementById('joystick-shaft');
  }

  init() {
    this.updateStatsDisplay();
    this.setupListeners();
    this.gameLoop();
  }

  cloneMap(mapArray) {
    return mapArray.map(arr => arr.slice());
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => {
      this.keysPressed[e.code] = true;
      this.handleInput(e.code);
    });

    window.addEventListener('keyup', (e) => {
      delete this.keysPressed[e.code];
      this.resetJoystickVisual();
    });

    document.getElementById('btn-sound').addEventListener('click', () => sounds.toggle());
    document.getElementById('btn-pause').addEventListener('click', () => this.togglePause());
    document.getElementById('insert-coin-btn').addEventListener('click', () => this.insertCoin());
    
    document.getElementById('coin-lamp').classList.add('lamp-flash');
  }

  handleInput(keyCode) {
    if (this.state === 'insert-coin') {
      if (keyCode === 'Space') {
        this.insertCoin();
      }
      return;
    }

    if (this.state === 'game-over') {
      if (keyCode === 'Space') {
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

    if (this.state === 'playing') {
      switch (keyCode) {
        case 'ArrowUp':
        case 'KeyW':
          this.pacman.nextDir = DIR_UP;
          this.animateJoystick('up');
          break;
        case 'ArrowDown':
        case 'KeyS':
          this.pacman.nextDir = DIR_DOWN;
          this.animateJoystick('down');
          break;
        case 'ArrowLeft':
        case 'KeyA':
          this.pacman.nextDir = DIR_LEFT;
          this.animateJoystick('left');
          break;
        case 'ArrowRight':
        case 'KeyD':
          this.pacman.nextDir = DIR_RIGHT;
          this.animateJoystick('right');
          break;
      }
    }
  }

  animateJoystick(direction) {
    if (!this.joystickShaft) return;
    switch (direction) {
      case 'up':
        this.joystickShaft.style.transform = 'rotateX(-25deg)';
        break;
      case 'down':
        this.joystickShaft.style.transform = 'rotateX(25deg)';
        break;
      case 'left':
        this.joystickShaft.style.transform = 'rotateY(-25deg) rotateZ(-10deg)';
        break;
      case 'right':
        this.joystickShaft.style.transform = 'rotateY(25deg) rotateZ(10deg)';
        break;
    }
  }

  resetJoystickVisual() {
    if (!this.joystickShaft) return;
    if (this.keysPressed['ArrowUp'] || this.keysPressed['KeyW']) this.animateJoystick('up');
    else if (this.keysPressed['ArrowDown'] || this.keysPressed['KeyS']) this.animateJoystick('down');
    else if (this.keysPressed['ArrowLeft'] || this.keysPressed['KeyA']) this.animateJoystick('left');
    else if (this.keysPressed['ArrowRight'] || this.keysPressed['KeyD']) this.animateJoystick('right');
    else this.joystickShaft.style.transform = 'rotate(0deg)';
  }

  insertCoin() {
    if (this.state !== 'insert-coin') return;
    sounds.playCoin();
    
    const coinLamp = document.getElementById('coin-lamp');
    coinLamp.classList.remove('lamp-flash');
    coinLamp.classList.add('lamp-active');
    coinLamp.textContent = 'CREDIT 1';

    document.getElementById('start-screen').classList.add('hidden');
    this.startReadyState();
  }

  startReadyState() {
    this.state = 'ready';
    document.getElementById('ready-screen').classList.remove('hidden');
    
    sounds.playStartTheme();
    
    setTimeout(() => {
      document.getElementById('ready-screen').classList.add('hidden');
      this.state = 'playing';
      this.stateTimer = Date.now();
      
      this.ghosts.forEach(g => g.spawnTimer = Date.now());
      sounds.playSirenLoop();
    }, 4500);
  }

  togglePause() {
    if (this.state !== 'playing' && this.state !== 'paused') return;
    
    if (this.state === 'playing') {
      this.state = 'paused';
      document.getElementById('paused-screen').classList.remove('hidden');
      sounds.stopSirenLoop();
    } else {
      this.state = 'playing';
      document.getElementById('paused-screen').classList.add('hidden');
      sounds.playSirenLoop();
    }
  }

  triggerFrightenedMode() {
    this.consecutiveEatenGhosts = 0;
    this.ghosts.forEach(ghost => {
      if (ghost.state !== 'house' && ghost.state !== 'eaten') {
        ghost.state = 'frightened';
        ghost.isFlashing = false;
      }
    });
    this.frightenedStart = Date.now();
  }

  handleDeath() {
    sounds.stopSirenLoop();
    this.pacman.lives--;
    this.updateStatsDisplay();

    if (this.pacman.lives < 0) {
      this.state = 'game-over';
      document.getElementById('game-over-screen').classList.remove('hidden');
    } else {
      this.resetEntities();
      this.startReadyState();
    }
  }

  resetEntities() {
    this.pacman.reset();
    this.ghosts.forEach(g => g.reset());
    this.globalState = 'scatter';
  }

  restartGame() {
    document.getElementById('game-over-screen').classList.add('hidden');
    this.score = 0;
    this.level = 1;
    this.currentMap = this.cloneMap(MAP);
    this.dotsEaten = 0;
    this.pacman.lives = 3;
    this.resetEntities();
    this.updateStatsDisplay();
    this.startReadyState();
  }

  checkWin() {
    let dots = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (this.currentMap[r][c] === 2 || this.currentMap[r][c] === 3) {
          dots++;
        }
      }
    }

    if (dots === 0) {
      this.state = 'win-flash';
      sounds.stopSirenLoop();
      this.winFlashFrame = 0;
    }
  }

  advanceLevel() {
    this.level++;
    this.currentMap = this.cloneMap(MAP);
    this.dotsEaten = 0;
    
    const speedMultiplier = 1 + (this.level - 1) * 0.12;
    this.pacman.speed = Math.min(1.9 * speedMultiplier, 3.2);
    this.ghosts.forEach(ghost => {
      ghost.baseSpeed = Math.min(1.7 * speedMultiplier, 2.9);
    });

    this.resetEntities();
    this.updateStatsDisplay();
    this.startReadyState();
  }

  updateStatsDisplay() {
    document.getElementById('score').textContent = this.score.toString().padStart(2, '0');
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('pacman_highscore', this.highScore);
    }
    document.getElementById('high-score').textContent = this.highScore.toString().padStart(2, '0');
    document.getElementById('level-display').textContent = this.level;

    const livesDiv = document.getElementById('lives-display');
    livesDiv.innerHTML = '';
    for (let i = 0; i < Math.max(0, this.pacman.lives); i++) {
      livesDiv.innerHTML += `
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" />
          <polygon points="50,50 100,20 100,80" fill="black" />
        </svg>`;
    }
  }

  gameLoop() {
    this.frameCount++;
    
    if (this.state === 'playing') {
      this.updatePlayingState();
    } else if (this.state === 'win-flash') {
      this.updateWinFlashState();
    }

    this.drawGame();
    requestAnimationFrame(() => this.gameLoop());
  }

  updatePlayingState() {
    this.pacman.update();
    
    const timeElapsed = Date.now() - this.stateTimer;
    if (this.globalState === 'scatter' && timeElapsed > 7000) {
      this.globalState = 'chase';
      this.stateTimer = Date.now();
      this.ghosts.forEach(g => {
        if (g.state === 'chase' || g.state === 'scatter') g.state = 'chase';
      });
    } else if (this.globalState === 'chase' && timeElapsed > 20000) {
      this.globalState = 'scatter';
      this.stateTimer = Date.now();
      this.ghosts.forEach(g => {
        if (g.state === 'chase' || g.state === 'scatter') g.state = 'scatter';
      });
    }

    const frigTime = Date.now() - this.frightenedStart;
    const isFrightenedActive = this.ghosts.some(g => g.state === 'frightened');
    
    if (isFrightenedActive) {
      if (frigTime > this.frightenedDuration) {
        this.ghosts.forEach(g => {
          if (g.state === 'frightened') g.state = this.globalState;
        });
      } else {
        const startFlashing = (this.frightenedDuration - frigTime) < 2000;
        this.ghosts.forEach(g => {
          if (g.state === 'frightened') {
            g.isFlashing = startFlashing;
          }
        });
        
        if (this.frameCount % 12 === 0) {
          sounds.playPowerPelletSiren();
        }
      }
    }

    this.ghosts.forEach(ghost => {
      ghost.update();
      this.checkCollisions(ghost);
    });

    this.updateStatsDisplay();
  }

  checkCollisions(ghost) {
    if (this.pacman.isDying || ghost.state === 'eaten') return;

    const dx = this.pacman.x - ghost.x;
    const dy = this.pacman.y - ghost.y;
    const distSq = dx * dx + dy * dy;

    if (distSq < 100) {
      if (ghost.state === 'frightened') {
        ghost.state = 'eaten';
        this.consecutiveEatenGhosts++;
        const points = 200 * Math.pow(2, this.consecutiveEatenGhosts - 1);
        this.score += points;
        sounds.playEatGhost();
      } else if (ghost.state === 'chase' || ghost.state === 'scatter') {
        this.state = 'dying';
        this.pacman.isDying = true;
        this.pacman.deathFrame = 0;
        sounds.playDeath();
      }
    }
  }

  updateWinFlashState() {
    this.winFlashFrame++;
    if (this.winFlashFrame > 120) {
      this.advanceLevel();
    }
  }

  drawGame() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.drawMaze();
    this.drawCollectibles();

    if (this.state !== 'insert-coin') {
      this.pacman.draw(this.ctx);
      this.ghosts.forEach(ghost => ghost.draw(this.ctx, this.frameCount));
    }
  }

  drawMaze() {
    const flashWallColor = (this.state === 'win-flash' && Math.floor(this.winFlashFrame / 10) % 2 === 0);
    this.ctx.lineWidth = 2;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const tile = this.currentMap[r][c];
        const x = c * TILE_SIZE;
        const y = r * TILE_SIZE;

        if (tile === 1) {
          this.ctx.fillStyle = flashWallColor ? '#ffffff' : '#2121ff';
          this.ctx.shadowBlur = flashWallColor ? 12 : 4;
          this.ctx.shadowColor = flashWallColor ? '#ffffff' : '#2121ff';
          
          this.ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
          
          this.ctx.fillStyle = '#000000';
          this.ctx.shadowBlur = 0;
          this.ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, TILE_SIZE - 8);
        } else if (tile === 5) {
          this.ctx.fillStyle = '#ffb8ff';
          this.ctx.shadowBlur = 6;
          this.ctx.shadowColor = '#ffb8ff';
          this.ctx.fillRect(x, y + 6, TILE_SIZE, 4);
          this.ctx.shadowBlur = 0;
        }
      }
    }
  }

  drawCollectibles() {
    this.ctx.shadowBlur = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const tile = this.currentMap[r][c];
        const x = c * TILE_SIZE + TILE_SIZE / 2;
        const y = r * TILE_SIZE + TILE_SIZE / 2;

        if (tile === 2) {
          this.ctx.fillStyle = '#ffb8ae';
          this.ctx.fillRect(x - 2, y - 2, 4, 4);
        } else if (tile === 3) {
          if (Math.floor(this.frameCount / 15) % 2 === 0) {
            this.ctx.fillStyle = '#ffb8ae';
            this.ctx.shadowBlur = 8;
            this.ctx.shadowColor = '#ffb8ae';
            this.ctx.beginPath();
            this.ctx.arc(x, y, 6, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
          }
        }
      }
    }
  }
}

const game = new Game();
window.onload = () => {
  game.init();
};
