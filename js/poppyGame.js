import { ITEMS } from './items.js';

// Poppy's Gyroscope Hide & Seek mini-game!
// Tilt your phone slowly (or drag gently) to shift foreground props and peek behind them.
// Move too fast and shy Poppy gets startled and darts to a new spot!

const PROPS = [
  { id: 'curtain', label: 'Curtains', x: 16, y: 12, w: 34, h: 42, depth: 1.5, color: '#4338ca', icon: '🪟' },
  { id: 'dresser', label: 'Dresser', x: 6, y: 52, w: 28, h: 40, depth: 1.1, color: '#9a3412', icon: '🗄️' },
  { id: 'bed', label: 'Quilt', x: 36, y: 46, w: 34, h: 36, depth: 1.35, color: '#4f46e5', icon: '🛏️' },
  { id: 'hamper', label: 'Hamper', x: 72, y: 50, w: 24, h: 40, depth: 1.6, color: '#475569', icon: '🧺' },
  { id: 'box', label: 'Box', x: 54, y: 16, w: 26, h: 28, depth: 1.45, color: '#b45309', icon: '📦' },
  { id: 'plant', label: 'Plant', x: 76, y: 14, w: 20, h: 32, depth: 1.7, color: '#047857', icon: '🪴' }
];

export class PoppyGame {
  constructor(container, level, alreadyFoundToy, onFindToy, onWin, onLoss) {
    this.container = container;
    this.level = level;
    this.alreadyFoundToy = alreadyFoundToy;
    this.toyCollected = alreadyFoundToy;
    this.onFindToy = onFindToy;
    this.onWin = onWin;
    this.onLoss = onLoss;

    this.roundsNeeded = level.poppyRounds || 3;
    this.roundsFound = 0;
    this.maxStartles = level.maxStartles || 4;
    this.startles = 0;

    this.tiltX = 0; // -1 to 1
    this.tiltY = 0; // -1 to 1
    this.lastBeta = null;
    this.lastGamma = null;
    this.lastDrag = null;
    this.cooldownUntil = 0;
    this.finished = false;
    this.gyroActive = false;

    this.hidingSpot = null;
    this.poppyOffset = { dx: 0, dy: 0 };
    this.toySpot = null;

    this.boundOrientation = this.handleOrientation.bind(this);
    this.init();
  }

  init() {
    this.pickNewHidingSpot();
    this.pickToySpot();
    this.render();
    this.attachEvents();
  }

  pickToySpot() {
    if (!this.level.hiddenToy || this.toyCollected) {
      this.toySpot = null;
      return;
    }
    const count = Math.min(PROPS.length, this.level.propCount || 5);
    const pool = PROPS.slice(0, count).filter(p => !this.hidingSpot || p.id !== this.hidingSpot.id);
    this.toySpot = pool[Math.floor(Math.random() * pool.length)] || PROPS[0];
  }

  destroy() {
    window.removeEventListener('deviceorientation', this.boundOrientation);
  }

  pickNewHidingSpot() {
    const count = Math.min(PROPS.length, this.level.propCount || 5);
    const pool = PROPS.slice(0, count);
    let next;
    do {
      next = pool[Math.floor(Math.random() * pool.length)];
    } while (this.hidingSpot && next.id === this.hidingSpot.id && pool.length > 1);

    this.hidingSpot = next;
    // Offset Poppy slightly behind the prop so tilting reveals her!
    const angle = Math.random() * Math.PI * 2;
    this.poppyOffset = {
      dx: Math.cos(angle) * 14,
      dy: Math.sin(angle) * 10
    };
  }

  attachEvents() {
    // Try listening immediately (works on Android & non-iOS)
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', this.boundOrientation);
      this.gyroActive = true;
    }

    const stage = this.container.querySelector('.poppy-stage');
    if (stage) {
      stage.addEventListener('pointerdown', (e) => {
        this.lastDrag = { x: e.clientX, y: e.clientY, t: performance.now() };
      });
      stage.addEventListener('pointermove', (e) => {
        if (!this.lastDrag || this.finished) return;
        const dx = e.clientX - this.lastDrag.x;
        const dy = e.clientY - this.lastDrag.y;
        const dt = Math.max(16, performance.now() - this.lastDrag.t);
        const speed = Math.hypot(dx, dy) / dt;

        this.tiltX = clamp(this.tiltX + dx * 0.008, -1, 1);
        this.tiltY = clamp(this.tiltY + dy * 0.008, -1, 1);
        this.lastDrag = { x: e.clientX, y: e.clientY, t: performance.now() };

        this.updateParallax();
        if (speed > (this.level.speedLimit || 1.35)) {
          this.triggerStartle();
        }
      });
      stage.addEventListener('pointerup', () => {
        this.lastDrag = null;
      });
    }

    const tiltBtn = this.container.querySelector('#btn-enable-tilt');
    if (tiltBtn) {
      tiltBtn.addEventListener('click', async () => {
        if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') {
          try {
            const res = await DeviceOrientationEvent.requestPermission();
            if (res === 'granted') {
              window.addEventListener('deviceorientation', this.boundOrientation);
              this.gyroActive = true;
              tiltBtn.textContent = '📱 Tilt Active!';
              tiltBtn.disabled = true;
            }
          } catch {}
        }
      });
    }

    const poppyBtn = this.container.querySelector('#poppy-target');
    if (poppyBtn) {
      poppyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.finished) return;
        this.handleFoundPoppy();
      });
    }

    const toyBtn = this.container.querySelector('#toy-target');
    if (toyBtn) {
      toyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.finished || this.toyCollected) return;
        this.toyCollected = true;
        toyBtn.remove();
        const toyName = ITEMS[this.level.hiddenToy]?.name || 'New Toy';
        this.showStatus(`🎁 Found ${toyName}! Added to Riker's tile pool!`, 'good');
        if (navigator.vibrate) navigator.vibrate([15, 25, 15]);
        if (this.onFindToy) this.onFindToy(this.level.hiddenToy);
      });
    }
  }

  handleOrientation(e) {
    if (this.finished || e.beta === null || e.gamma === null) return;
    if (this.lastBeta === null) {
      this.lastBeta = e.beta;
      this.lastGamma = e.gamma;
      return;
    }

    const dBeta = e.beta - this.lastBeta;
    const dGamma = e.gamma - this.lastGamma;
    this.lastBeta = e.beta;
    this.lastGamma = e.gamma;

    // Map gentle tilt (-30..30 deg) to -1..1
    this.tiltX = clamp(e.gamma / 28, -1, 1);
    this.tiltY = clamp((e.beta - 35) / 28, -1, 1);
    this.updateParallax();

    const delta = Math.hypot(dBeta, dGamma);
    if (delta > (this.level.gyroJerkLimit || 8.5)) {
      this.triggerStartle();
    }
  }

  triggerStartle() {
    const now = performance.now();
    if (now < this.cooldownUntil || this.finished) return;
    this.cooldownUntil = now + 1100;

    this.startles++;
    this.showStatus('⚠️ Too fast! Shy Poppy darted away!', 'warn');
    if (navigator.vibrate) navigator.vibrate([30, 40, 30]);

    if (this.startles >= this.maxStartles) {
      this.finished = true;
      this.destroy();
      setTimeout(() => this.onLoss(this.roundsFound, this.roundsNeeded), 550);
      return;
    }

    this.pickNewHidingSpot();
    this.updateUI();
  }

  handleFoundPoppy() {
    this.roundsFound++;
    if (navigator.vibrate) navigator.vibrate(18);
    this.showStatus(`💚 Found Poppy! (${this.roundsFound}/${this.roundsNeeded})`, 'good');

    if (this.roundsFound >= this.roundsNeeded) {
      this.finished = true;
      this.destroy();
      const stars = this.startles === 0 ? 3 : this.startles === 1 ? 2 : 1;
      setTimeout(() => this.onWin(stars, this.startles, this.toyCollected && !this.alreadyFoundToy), 650);
      return;
    }

    this.pickNewHidingSpot();
    this.updateUI();
  }

  showStatus(msg, kind) {
    const el = this.container.querySelector('#poppy-status');
    if (!el) return;
    el.textContent = msg;
    el.className = `poppy-status ${kind}`;
  }

  updateUI() {
    const foundEl = this.container.querySelector('#poppy-found-count');
    const calmEl = this.container.querySelector('#poppy-calm-count');
    if (foundEl) foundEl.textContent = `${this.roundsFound} / ${this.roundsNeeded}`;
    if (calmEl) calmEl.textContent = `${this.maxStartles - this.startles} left`;
    this.positionPoppy();
  }

  positionPoppy() {
    const poppyEl = this.container.querySelector('#poppy-target');
    if (poppyEl && this.hidingSpot) {
      const px = this.hidingSpot.x + this.hidingSpot.w * 0.25 + this.poppyOffset.dx * 0.35;
      const py = this.hidingSpot.y + this.hidingSpot.h * 0.28 + this.poppyOffset.dy * 0.35;
      poppyEl.style.left = `${px}%`;
      poppyEl.style.top = `${py}%`;
    }

    const toyEl = this.container.querySelector('#toy-target');
    if (toyEl && this.toySpot) {
      toyEl.style.left = `${this.toySpot.x + this.toySpot.w * 0.28}%`;
      toyEl.style.top = `${this.toySpot.y + this.toySpot.h * 0.28}%`;
    }
  }

  updateParallax() {
    const props = this.container.querySelectorAll('.poppy-prop');
    props.forEach((el) => {
      const depth = Number(el.dataset.depth || 1.2);
      const tx = this.tiltX * 26 * depth;
      const ty = this.tiltY * 18 * depth;
      el.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  }

  render() {
    const needsIosPerm = window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function';
    const count = Math.min(PROPS.length, this.level.propCount || 5);
    const props = PROPS.slice(0, count);

    this.container.innerHTML = `
      <div class="poppy-wrap">
        <div class="poppy-hud">
          <span>🐾 Found: <strong id="poppy-found-count">${this.roundsFound} / ${this.roundsNeeded}</strong></span>
          <span>🤫 Calm: <strong id="poppy-calm-count">${this.maxStartles - this.startles} left</strong></span>
        </div>
        <div id="poppy-status" class="poppy-status">Tilt slowly (or drag gently) to peek behind furniture!</div>
        ${needsIosPerm ? '<button id="btn-enable-tilt" class="btn-secondary poppy-tilt-btn">📱 Tap to Enable Phone Tilt</button>' : ''}
        <div class="poppy-stage">
          <!-- Poppy hiding behind the furniture layer -->
          <button id="poppy-target" class="poppy-target" aria-label="Tap Poppy">
            <svg viewBox="0 0 64 64" width="54" height="54">
              <ellipse cx="32" cy="40" rx="16" ry="12" fill="#94a3b8"/>
              <ellipse cx="32" cy="44" rx="8" ry="8" fill="#f8fafc"/>
              <circle cx="32" cy="25" r="12" fill="#94a3b8"/>
              <polygon points="21,19 23,7 29,15" fill="#94a3b8"/>
              <polygon points="35,15 41,7 43,19" fill="#94a3b8"/>
              <polygon points="22.5,17.5 23.8,10 27.5,15" fill="#fbcfe8"/>
              <polygon points="36.5,15 40.2,10 41.5,17.5" fill="#fbcfe8"/>
              <ellipse cx="32" cy="29" rx="6.5" ry="4.5" fill="#f8fafc"/>
              <circle cx="27" cy="23.5" r="2.2" fill="#10b981"/>
              <circle cx="37" cy="23.5" r="2.2" fill="#10b981"/>
              <circle cx="27" cy="23.5" r="1" fill="#0f172a"/>
              <circle cx="37" cy="23.5" r="1" fill="#0f172a"/>
              <polygon points="30.5,27 33.5,27 32,29" fill="#fb7185"/>
            </svg>
          </button>

          <!-- Hidden Collectible Toy (if not yet found) -->
          ${this.toySpot && this.level.hiddenToy && ITEMS[this.level.hiddenToy] ? `
            <button id="toy-target" class="poppy-target toy-target" aria-label="Collect hidden toy">
              <div style="width:42px;height:42px">${ITEMS[this.level.hiddenToy].svg}</div>
            </button>
          ` : ''}

          <!-- Foreground Parallax Furniture Layer -->
          ${props.map(p => `
            <div class="poppy-prop" data-depth="${p.depth}" style="left:${p.x}%; top:${p.y}%; width:${p.w}%; height:${p.h}%; background:${p.color};">
              <span class="prop-icon">${p.icon}</span>
              <span class="prop-label">${p.label}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    this.positionPoppy();
  }
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
