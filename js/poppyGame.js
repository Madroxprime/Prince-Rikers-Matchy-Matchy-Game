import { ITEMS } from './items.js';

// Cozy, no-fail Poppy Peek-a-Boo mini-game!
// Tilt your phone (or drag gently) to shift the furniture and spot Poppy peeking out.

const PROPS = [
  {
    id: 'curtain',
    x: 8, y: 6, w: 34, h: 38, depth: 1.5,
    svg: `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect x="4" y="4" width="92" height="92" rx="10" fill="#312e81" stroke="#6366f1" stroke-width="3"/>
      <path d="M18 6 Q26 50 14 94 M42 6 Q50 50 38 94 M66 6 Q74 50 62 94 M84 6 Q90 50 82 94" stroke="#4f46e5" stroke-width="5" fill="none"/>
      <rect x="0" y="2" width="100" height="8" rx="4" fill="#94a3b8"/>
    </svg>`
  },
  {
    id: 'box',
    x: 52, y: 10, w: 26, h: 28, depth: 1.4,
    svg: `<svg viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect x="6" y="18" width="88" height="76" rx="8" fill="#b45309" stroke="#f59e0b" stroke-width="3"/>
      <polygon points="6,18 24,4 76,4 94,18" fill="#d97706" stroke="#f59e0b" stroke-width="2"/>
      <line x1="50" y1="4" x2="50" y2="94" stroke="#78350f" stroke-width="3" stroke-dasharray="6 4"/>
    </svg>`
  },
  {
    id: 'plant',
    x: 78, y: 12, w: 18, h: 32, depth: 1.7,
    svg: `<svg viewBox="0 0 80 120" preserveAspectRatio="none">
      <ellipse cx="40" cy="36" rx="28" ry="26" fill="#059669"/>
      <ellipse cx="24" cy="48" rx="18" ry="16" fill="#10b981"/>
      <ellipse cx="56" cy="48" rx="18" ry="16" fill="#10b981"/>
      <polygon points="20,66 60,66 52,114 28,114" fill="#b45309" stroke="#f59e0b" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'dresser',
    x: 4, y: 50, w: 28, h: 42, depth: 1.15,
    svg: `<svg viewBox="0 0 100 120" preserveAspectRatio="none">
      <rect x="4" y="6" width="92" height="108" rx="8" fill="#7c2d12" stroke="#c2410c" stroke-width="3"/>
      <rect x="14" y="18" width="72" height="24" rx="4" fill="#9a3412"/>
      <rect x="14" y="50" width="72" height="24" rx="4" fill="#9a3412"/>
      <rect x="14" y="82" width="72" height="24" rx="4" fill="#9a3412"/>
      <circle cx="50" cy="30" r="3.5" fill="#fbbf24"/>
      <circle cx="50" cy="62" r="3.5" fill="#fbbf24"/>
      <circle cx="50" cy="94" r="3.5" fill="#fbbf24"/>
    </svg>`
  },
  {
    id: 'bed',
    x: 34, y: 48, w: 36, h: 38, depth: 1.35,
    svg: `<svg viewBox="0 0 120 100" preserveAspectRatio="none">
      <rect x="4" y="18" width="112" height="74" rx="12" fill="#4338ca" stroke="#818cf8" stroke-width="3"/>
      <rect x="12" y="8" width="44" height="22" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="64" y="8" width="44" height="22" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M4 44 H116" stroke="#6366f1" stroke-width="6"/>
    </svg>`
  },
  {
    id: 'hamper',
    x: 72, y: 50, w: 24, h: 40, depth: 1.6,
    svg: `<svg viewBox="0 0 90 110" preserveAspectRatio="none">
      <polygon points="10,20 80,20 72,104 18,104" fill="#475569" stroke="#94a3b8" stroke-width="3"/>
      <rect x="6" y="14" width="78" height="10" rx="4" fill="#64748b"/>
      <line x1="16" y1="44" x2="74" y2="44" stroke="#334155" stroke-width="3"/>
      <line x1="18" y1="68" x2="72" y2="68" stroke="#334155" stroke-width="3"/>
      <path d="M18 14 Q32 0 46 12 Q60 0 74 14 Z" fill="#f472b6"/>
    </svg>`
  }
];

export class PoppyGame {
  constructor(container, level, alreadyFoundToy, onFindToy, onWin) {
    this.container = container;
    this.level = level;
    this.alreadyFoundToy = alreadyFoundToy;
    this.toyCollected = alreadyFoundToy;
    this.onFindToy = onFindToy;
    this.onWin = onWin;

    this.roundsNeeded = level.poppyRounds || 3;
    this.roundsFound = 0;

    this.tiltX = 0;
    this.tiltY = 0;
    this.lastBeta = null;
    this.lastGamma = null;
    this.lastDrag = null;
    this.cooldownUntil = 0;
    this.finished = false;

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
    // Place Poppy near the edge of the prop so she's easy to spot when peeking!
    const side = Math.random() < 0.5 ? -1 : 1;
    this.poppyOffset = {
      dx: side * (next.w * 0.42),
      dy: (Math.random() - 0.5) * 8
    };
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

  attachEvents() {
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', this.boundOrientation);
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
        if (speed > (this.level.speedLimit || 1.4)) {
          this.scurryPoppy();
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
              tiltBtn.remove();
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
        const toyName = ITEMS[this.level.hiddenToy]?.name || 'Toy';
        this.showStatus(`🎁 Found ${toyName}!`, 'good');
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

    this.tiltX = clamp(e.gamma / 26, -1, 1);
    this.tiltY = clamp((e.beta - 35) / 26, -1, 1);
    this.updateParallax();

    const delta = Math.hypot(dBeta, dGamma);
    if (delta > (this.level.gyroJerkLimit || 8.5)) {
      this.scurryPoppy();
    }
  }

  scurryPoppy() {
    const now = performance.now();
    if (now < this.cooldownUntil || this.finished) return;
    this.cooldownUntil = now + 900;
    this.showStatus('~scurry~', '');
    this.pickNewHidingSpot();
    this.positionPoppy();
  }

  handleFoundPoppy() {
    this.roundsFound++;
    if (navigator.vibrate) navigator.vibrate(18);
    this.showStatus(`Mrrp! ♥ (${this.roundsFound}/${this.roundsNeeded})`, 'good');

    if (this.roundsFound >= this.roundsNeeded) {
      this.finished = true;
      this.destroy();
      setTimeout(() => this.onWin(3, this.toyCollected && !this.alreadyFoundToy), 550);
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
    if (foundEl) foundEl.textContent = `${this.roundsFound} / ${this.roundsNeeded}`;
    this.positionPoppy();
  }

  positionPoppy() {
    const poppyEl = this.container.querySelector('#poppy-target');
    if (poppyEl && this.hidingSpot) {
      const cx = this.hidingSpot.x + this.hidingSpot.w * 0.36 + this.poppyOffset.dx;
      const cy = this.hidingSpot.y + this.hidingSpot.h * 0.25 + this.poppyOffset.dy;
      poppyEl.style.left = `${clamp(cx, 6, 82)}%`;
      poppyEl.style.top = `${clamp(cy, 6, 76)}%`;
    }

    const toyEl = this.container.querySelector('#toy-target');
    if (toyEl && this.toySpot) {
      toyEl.style.left = `${clamp(this.toySpot.x + this.toySpot.w * 0.3, 6, 84)}%`;
      toyEl.style.top = `${clamp(this.toySpot.y + this.toySpot.h * 0.25, 6, 78)}%`;
    }
  }

  updateParallax() {
    const props = this.container.querySelectorAll('.poppy-prop');
    props.forEach((el) => {
      const depth = Number(el.dataset.depth || 1.2);
      const tx = this.tiltX * 30 * depth;
      const ty = this.tiltY * 22 * depth;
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
          <span>🐾 <strong id="poppy-found-count">${this.roundsFound} / ${this.roundsNeeded}</strong></span>
          <span id="poppy-status" class="poppy-status">~ ~ ~</span>
        </div>
        ${needsIosPerm ? '<button id="btn-enable-tilt" class="btn-secondary poppy-tilt-btn">📱 Enable Tilt</button>' : ''}
        <div class="poppy-stage">
          <!-- Poppy peeking out with glowing emerald eyes -->
          <button id="poppy-target" class="poppy-target poppy-glow" aria-label="Pet Poppy">
            <svg viewBox="0 0 64 64" width="60" height="60">
              <ellipse cx="32" cy="40" rx="15" ry="12" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
              <ellipse cx="32" cy="44" rx="8" ry="8" fill="#f8fafc"/>
              <circle cx="32" cy="25" r="12.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
              <polygon points="21,19 23,6 29,15" fill="#94a3b8"/>
              <polygon points="35,15 41,6 43,19" fill="#94a3b8"/>
              <polygon points="22.5,17.5 23.8,9.5 27.5,15" fill="#fbcfe8"/>
              <polygon points="36.5,15 40.2,9.5 41.5,17.5" fill="#fbcfe8"/>
              <ellipse cx="32" cy="29" rx="6.5" ry="4.5" fill="#f8fafc"/>
              <circle cx="27" cy="23.5" r="2.6" fill="#34d399"/>
              <circle cx="37" cy="23.5" r="2.6" fill="#34d399"/>
              <circle cx="27" cy="23.5" r="1.1" fill="#0f172a"/>
              <circle cx="37" cy="23.5" r="1.1" fill="#0f172a"/>
              <polygon points="30.5,27 33.5,27 32,29" fill="#fb7185"/>
            </svg>
          </button>

          <!-- Hidden Collectible Toy -->
          ${this.toySpot && this.level.hiddenToy && ITEMS[this.level.hiddenToy] ? `
            <button id="toy-target" class="poppy-target toy-target" aria-label="Collect hidden toy">
              <div style="width:44px;height:44px">${ITEMS[this.level.hiddenToy].svg}</div>
            </button>
          ` : ''}

          <!-- Drawn SVG Foreground Parallax Furniture -->
          ${props.map(p => `
            <div class="poppy-prop-svg poppy-prop" data-depth="${p.depth}" style="left:${p.x}%; top:${p.y}%; width:${p.w}%; height:${p.h}%;">
              ${p.svg}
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
