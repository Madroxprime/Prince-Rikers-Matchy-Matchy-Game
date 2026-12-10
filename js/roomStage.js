import { ITEMS } from './items.js';
import { sfx } from './audio.js';

// Coordinates in the 360x136 SVG viewBox (left-to-right bedroom layout)
const SPOTS = {
  coffeepens: { x: 38, y: 42 },  // Top of tall dresser
  socks: { x: 42, y: 74 },       // Tall dresser drawer
  plasticbag: { x: 78, y: 102 }, // Floor in front of dresser
  glasses: { x: 108, y: 78 },    // Nightstand
  remote: { x: 126, y: 78 },     // Nightstand
  earbuds: { x: 318, y: 82 },    // Laundry hamper on far side of bed
  bed: { x: 202, y: 74 }         // Amanda in bed
};

export function renderHomeHero(container) {
  container.innerHTML = `
    <svg viewBox="0 0 360 120" width="100%" height="100%">
      <!-- Moonlit window -->
      <rect x="25" y="14" width="66" height="58" rx="6" fill="#0f172a" stroke="#334155" stroke-width="3"/>
      <line x1="58" y1="14" x2="58" y2="72" stroke="#334155" stroke-width="2"/>
      <line x1="25" y1="43" x2="91" y2="43" stroke="#334155" stroke-width="2"/>
      <circle cx="72" cy="30" r="9" fill="#fde68a"/>
      <!-- Cozy floor -->
      <rect x="0" y="96" width="360" height="24" fill="#1e293b"/>
      <!-- Amanda sleeping on left -->
      ${amandaSVG(138, 72, false)}
      <!-- Riker prowling with mischievous grin -->
      ${rikerSVG(255, 86, false, false)}
      <!-- Floating Zzz -->
      <text x="148" y="34" fill="#93c5fd" font-size="13" font-weight="800">z z Z</text>
    </svg>
  `;
}

function amandaSVG(x, y, awake, inArms = false) {
  if (!awake) {
    // Sleeping in bed: round face, blonde hair, small mouth, cozy blanket
    return `
      <g transform="translate(${x}, ${y})">
        <!-- Headboard & pillow -->
        <rect x="-56" y="-22" width="12" height="48" rx="3" fill="#78350f"/>
        <ellipse cx="-24" cy="-2" rx="18" ry="10" fill="#f1f5f9"/>
        <!-- Blonde hair -->
        <circle cx="-24" cy="-6" r="14" fill="#facc15"/>
        <!-- Round face -->
        <circle cx="-22" cy="-4" r="11.5" fill="#fde2c8"/>
        <!-- Blonde bangs -->
        <path d="M-33 -8 Q-22 -17 -11 -7 Q-18 -11 -27 -9 Z" fill="#eab308"/>
        <!-- Closed eyes -->
        <path d="M-27 -5 Q-24 -3 -21 -5" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M-18 -5 Q-15 -3 -12 -5" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <!-- Small mouth -->
        <circle cx="-20" cy="1" r="1.3" fill="#e11d48"/>
        <!-- Slender body under quilt -->
        <rect x="-46" y="8" width="94" height="22" rx="8" fill="#4f46e5"/>
        <path d="M-10 8 H40 Q48 8 48 16 V30 H-10 Z" fill="#6366f1"/>
        <!-- Bed frame -->
        <rect x="-50" y="26" width="104" height="8" rx="2" fill="#92400e"/>
      </g>
    `;
  }

  // Awake! Sitting up in bed with glasses, blonde hair, round face, small smile, arms ready for Riker
  return `
    <g transform="translate(${x}, ${y})">
      <rect x="-56" y="-24" width="12" height="52" rx="3" fill="#78350f"/>
      <!-- Slender torso sitting up -->
      <path d="M-38 22 L-34 -4 Q-24 -8 -14 -4 L-10 22 Z" fill="#a5b4fc"/>
      <!-- Blonde hair -->
      <circle cx="-24" cy="-20" r="15" fill="#facc15"/>
      <path d="M-38 -18 Q-40 -2 -33 4" stroke="#eab308" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-10 -18 Q-8 -2 -15 4" stroke="#eab308" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- Round face -->
      <circle cx="-24" cy="-18" r="11.5" fill="#fde2c8"/>
      <!-- Bangs -->
      <path d="M-35 -23 Q-24 -31 -13 -22 Q-20 -25 -29 -24 Z" fill="#eab308"/>
      <!-- Glasses: blank white fields (no pupils) -->
      <rect x="-32" y="-21" width="7" height="5" rx="1.5" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
      <rect x="-22" y="-21" width="7" height="5" rx="1.5" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
      <line x1="-25" y1="-19" x2="-22" y2="-19" stroke="#334155" stroke-width="1.3"/>
      ${!inArms ? `
        <!-- Angry eyebrows until Riker jumps into her arms -->
        <line x1="-32" y1="-24" x2="-25" y2="-21.5" stroke="#854d0e" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="-15" y1="-24" x2="-22" y2="-21.5" stroke="#854d0e" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Small grumpy mouth -->
        <path d="M-26 -11 Q-24 -13 -22 -11" stroke="#e11d48" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      ` : `
        <!-- Small happy mouth once Riker is in her arms -->
        <path d="M-26 -12 Q-24 -10 -22 -12" stroke="#e11d48" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      `}
      <!-- Arms reaching out to hug Riker -->
      <path d="M-15 0 Q-2 2 6 -3" stroke="#fde2c8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Quilt & bed -->
      <rect x="-46" y="12" width="94" height="18" rx="7" fill="#6366f1"/>
      <rect x="-50" y="26" width="104" height="8" rx="2" fill="#92400e"/>
    </g>
  `;
}

function rikerSVG(x, y, jumping = false, inArms = false, facing = 1, tailSwish = 0, crouching = false) {
  const scaleX = inArms ? 0.92 : crouching ? 1.08 : 1;
  const scaleY = inArms ? 0.92 : crouching ? 0.72 : 1;
  const rot = jumping ? -14 : 0;
  const yOff = crouching ? y + 5 : y;
  const tailEnd = tailSwish ? 'M-14 4 Q-28 -10 -16 -20' : 'M-14 4 Q-24 2 -24 -12';
  return `
    <g transform="translate(${x}, ${yOff}) rotate(${rot}) scale(${facing * scaleX}, ${scaleY})">
      <!-- Swishing Tail -->
      <path d="${tailEnd}" stroke="#eab06b" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- Body (buff ginger) -->
      <ellipse cx="0" cy="4" rx="16" ry="11" fill="#eab06b"/>
      <!-- White chest patch! -->
      <ellipse cx="9" cy="6" rx="6.5" ry="7.5" fill="#fff7ed"/>
      <!-- Buff tabby back stripes -->
      <path d="M-8 -4 L-6 1 M-2 -5 L-1 1 M4 -4 L4 1" stroke="#be7a38" stroke-width="2" stroke-linecap="round"/>
      <!-- Paws -->
      <ellipse cx="-8" cy="14" rx="4" ry="2.5" fill="#fff7ed"/>
      <ellipse cx="8" cy="14" rx="4" ry="2.5" fill="#fff7ed"/>
      <!-- Head -->
      <circle cx="11" cy="-9" r="10.5" fill="#eab06b"/>
      <!-- Ears -->
      <polygon points="3,-16 5,-25 11,-18" fill="#eab06b"/>
      <polygon points="12,-18 18,-25 20,-15" fill="#eab06b"/>
      <!-- White muzzle -->
      <ellipse cx="13" cy="-5.5" rx="5.5" ry="4" fill="#fff7ed"/>
      <!-- Teal collar! -->
      <path d="M3 -1 Q11 4 19 -1" stroke="#14b8a6" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <circle cx="13" cy="2" r="2.2" fill="#fbbf24"/>
      <!-- Eyes (closed happy arcs when in Amanda's arms) -->
      ${inArms ? `
        <path d="M6 -9.5 Q8 -12 10 -9.5" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M14 -9.5 Q16 -12 18 -9.5" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      ` : `
        <circle cx="8" cy="-10" r="1.6" fill="#1e293b"/>
        <circle cx="16" cy="-10" r="1.6" fill="#1e293b"/>
      `}
      <!-- Cute pink nose -->
      <polygon points="12,-7 14.5,-7 13.2,-5.2" fill="#fb7185"/>
    </g>
  `;
}

export class RoomStage {
  constructor(container) {
    this.container = container;
    this.rikerX = 244;
    this.rikerY = 82;
    this.facing = -1;
    this.tailSwish = 0;
    this.paceCount = 0;
    this.paceTimer = null;
    this.awake = false;
    this.inArms = false;
    this.jumping = false;
    this.crouching = false;
    this.shakeItem = null;
    this.speech = '';
    this.replayBanner = false;
    this.render();
  }

  reset() {
    this.stopPacing();
    this.rikerX = 244;
    this.rikerY = 82;
    this.facing = -1;
    this.tailSwish = 0;
    this.paceCount = 0;
    this.awake = false;
    this.inArms = false;
    this.jumping = false;
    this.crouching = false;
    this.shakeItem = null;
    this.speech = '';
    this.replayBanner = false;
    this.render();
  }

  startPacing() {
    this.stopPacing();
    this.paceTimer = setInterval(() => {
      if (this.awake || this.replayBanner) return;
      // Sit on the bed, swish tail idly, and look back and forth
      this.tailSwish = this.tailSwish ? 0 : 1;
      this.paceCount++;
      if (this.paceCount % 3 === 0) {
        this.facing = this.facing === 1 ? -1 : 1;
      }
      // ~5% chance for a runaway farm-equipment snore to swing out of the scene!
      if (Math.random() < 0.05) {
        this.spawnRunawaySnore();
      }
      this.render();
    }, 450);
  }

  spawnRunawaySnore() {
    const host = this.container.parentElement || this.container;
    const el = document.createElement('div');
    el.className = 'snore-runaway';
    el.textContent = Math.random() < 0.5 ? 'ZZZ!!' : 'Z-Z-Z!';
    const offset = (Math.random() - 0.5) * 28;
    el.style.left = `${((SPOTS.bed.x + offset) / 360) * 100}%`;
    el.style.bottom = '116px';
    host.appendChild(el);
    setTimeout(() => el.remove(), 1450);
  }

  stopPacing() {
    if (this.paceTimer) {
      clearInterval(this.paceTimer);
      this.paceTimer = null;
    }
  }

  triggerClatter(itemType, customWord = null, fast = false) {
    const spot = SPOTS[itemType] || SPOTS.coffeepens;
    this.facing = spot.x >= this.rikerX ? 1 : -1;
    this.rikerX = spot.x - 16;
    this.rikerY = spot.y + 4;
    this.jumping = true;
    this.shakeItem = itemType;
    this.render();

    const item = ITEMS[itemType] || ITEMS.coffeepens;
    const word = customWord || item.words[Math.floor(Math.random() * item.words.length)];
    this.spawnPopup(spot.x, spot.y - 16, word);

    setTimeout(() => {
      this.jumping = false;
      this.shakeItem = null;
      this.render();
    }, fast ? 85 : 220);
  }

  spawnPopup(x, y, text) {
    const el = document.createElement('div');
    el.className = 'clatter-popup';
    el.textContent = text;
    el.style.left = `${(x / 360) * 100}%`;
    el.style.top = `${(y / 136) * 100}%`;
    this.container.appendChild(el);
    setTimeout(() => el.remove(), 650);
  }

  async playFastMotionReplay(events) {
    this.stopPacing();
    this.replayBanner = true;
    this.awake = false;
    this.inArms = false;
    this.render();

    // Keep fast-motion replay punchy (~14 steps max), always preserving special events
    const sample = events.length > 14
      ? events.filter((ev, idx) => ev.special || idx % Math.ceil(events.length / 14) === 0 || idx === events.length - 1)
      : events;

    for (const ev of sample) {
      if (ev.special === 'yowl') {
        await this.playSpecialYowl();
      } else if (ev.special === 'bomb') {
        await this.playSpecialBomb(ev.itemType);
      } else if (ev.special === 'row' || ev.special === 'col') {
        await this.playSpecialZoomies(ev.itemType);
      } else {
        this.triggerClatter(ev.itemType, ev.word, true);
        sfx.playClatter(ev.itemType, true);
        await wait(115);
      }
    }

    // Clear remaining clatter popups before Amanda wakes up so the ending feels calm & sweet
    this.container.querySelectorAll('.clatter-popup').forEach(el => el.remove());

    // Climax: Amanda wakes up and yells at Riker!
    this.replayBanner = false;
    this.awake = true;
    this.facing = SPOTS.bed.x >= this.rikerX ? 1 : -1;
    this.speech = 'Riker!!';
    sfx.playMeow();
    this.render();
    await wait(420);

    // A couple of beats: Riker crouches down low like he's scared
    this.crouching = true;
    this.render();
    await wait(800);
    this.crouching = false;

    // Animate Riker jumping in an arc onto the bed toward Amanda!
    const startX = this.rikerX;
    const targetX = SPOTS.bed.x + 12;
    const jumpArc = [
      { x: startX + (targetX - startX) * 0.25, y: 74, jumping: true },
      { x: startX + (targetX - startX) * 0.55, y: 50, jumping: true },
      { x: startX + (targetX - startX) * 0.85, y: 56, jumping: true },
      { x: targetX, y: SPOTS.bed.y - 6, jumping: true }
    ];
    for (const step of jumpArc) {
      this.rikerX = step.x;
      this.rikerY = step.y;
      this.jumping = step.jumping;
      this.render();
      await wait(110);
    }

    // Riker lands in her arms with little hearts floating up!
    this.rikerX = SPOTS.bed.x + 8;
    this.rikerY = SPOTS.bed.y - 4;
    this.jumping = false;
    this.facing = 1;
    this.inArms = true;
    this.speech = 'Purrrr ♥';
    sfx.playWin();
    this.render();
    await wait(1200);
  }

  async playSpecialZoomies(itemType) {
    sfx.playBooster();
    const goRight = this.rikerX < 180;
    const xs = goRight ? [60, 180, 305] : [305, 180, 60];
    this.facing = goRight ? 1 : -1;
    this.spawnPopup(180, 56, 'ZOOMIES!!');
    for (const x of xs) {
      this.rikerX = x;
      this.rikerY = 86;
      this.jumping = true;
      this.shakeItem = x < 100 ? 'plasticbag' : x > 250 ? 'earbuds' : itemType;
      this.render();
      await wait(70);
    }
    this.jumping = false;
    this.shakeItem = null;
    this.render();
  }

  async playSpecialBomb(itemType) {
    const spot = SPOTS[itemType] || SPOTS.coffeepens;
    this.facing = spot.x >= this.rikerX ? 1 : -1;
    this.rikerX = spot.x - 14;
    this.rikerY = spot.y - 6;
    this.jumping = true;
    this.shakeItem = 'ALL';
    sfx.playBooster();
    this.spawnPopup(spot.x, Math.max(24, spot.y - 22), 'POUNCE BOOM!');
    this.render();
    await wait(180);
    this.jumping = false;
    this.shakeItem = null;
    this.render();
  }

  async playSpecialYowl() {
    this.rikerX = 180;
    this.rikerY = 78;
    this.jumping = true;
    this.shakeItem = 'ALL';
    sfx.playMeow();
    this.spawnPopup(180, 44, 'MIDNIGHT YOWL!!');
    this.render();
    await wait(240);
    this.jumping = false;
    this.shakeItem = null;
    this.render();
  }

  render() {
    const shake = (id) => (this.shakeItem === id || this.shakeItem === 'ALL' ? 'transform="translate(2,-3) rotate(8)"' : '');

    this.container.innerHTML = `
      ${this.replayBanner ? '<div class="replay-banner">⚡ FAST-MOTION CLATTER REPLAY!</div>' : ''}
      <svg viewBox="0 0 360 136" preserveAspectRatio="xMidYMid slice">
        <!-- Night wall & large window above bed -->
        <rect x="150" y="4" width="106" height="58" rx="5" fill="#0f172a" stroke="#334155" stroke-width="3"/>
        <line x1="203" y1="4" x2="203" y2="62" stroke="#334155" stroke-width="2"/>
        <line x1="150" y1="33" x2="256" y2="33" stroke="#334155" stroke-width="2"/>
        <circle cx="232" cy="18" r="8" fill="#fde68a" opacity="0.92"/>
        <circle cx="170" cy="16" r="1.3" fill="#e2e8f0" opacity="0.8"/>
        <circle cx="186" cy="24" r="1" fill="#e2e8f0" opacity="0.7"/>
        <circle cx="218" cy="46" r="1.2" fill="#e2e8f0" opacity="0.75"/>
        <!-- Floor -->
        <rect x="0" y="112" width="360" height="24" fill="#1e293b"/>

        <!-- 1. Tall Dresser (Far Left) for Coffee Cups + Pens & Socks -->
        <rect x="12" y="42" width="50" height="70" rx="3" fill="#7c2d12"/>
        <rect x="17" y="48" width="40" height="11" rx="1.5" fill="#9a3412"/>
        <rect x="17" y="63" width="40" height="12" rx="1.5" fill="#9a3412"/>
        <rect x="17" y="79" width="40" height="12" rx="1.5" fill="#9a3412"/>
        <rect x="17" y="95" width="40" height="12" rx="1.5" fill="#9a3412"/>
        <g ${shake('coffeepens')}>
          <rect x="28" y="31" width="12" height="11" rx="2" fill="#f59e0b"/>
          <line x1="31" y1="24" x2="33" y2="31" stroke="#38bdf8" stroke-width="2"/>
          <line x1="37" y1="23" x2="35" y2="31" stroke="#f43f5e" stroke-width="2"/>
        </g>
        <g ${shake('socks')}>
          <path d="M32 69 L28 82 L35 84 Z" fill="#fb7185"/>
          <path d="M44 69 L48 81 L41 83 Z" fill="#fda4af"/>
        </g>

        <!-- 2. Floor in front of Dresser for Plastic Bags -->
        <g ${shake('plasticbag')}>
          <path d="M68 109 L72 96 L86 98 L88 110 Z" fill="#6ee7b7" opacity="0.88"/>
          <path d="M73 102 Q79 105 84 101" stroke="#065f46" stroke-width="1.3" fill="none"/>
        </g>

        <!-- 3. Nightstand for Glasses & Remotes -->
        <rect x="96" y="82" width="42" height="30" rx="3" fill="#78350f"/>
        <rect x="100" y="88" width="34" height="8" rx="1.5" fill="#92400e"/>
        <g ${shake('glasses')}>
          <circle cx="105" cy="78" r="3.5" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
          <circle cx="113" cy="78" r="3.5" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        </g>
        <g ${shake('remote')}>
          <rect x="120" y="75" width="14" height="6" rx="2" fill="#475569" stroke="#a855f7" stroke-width="1"/>
        </g>

        <!-- 4. Bed & Amanda (Middle) -->
        ${amandaSVG(202, 84, this.awake, this.inArms)}

        <!-- 5. Other side of Bed (Far Right): Laundry Hamper & Pile to jump in & dig around -->
        <g ${shake('earbuds')}>
          <!-- Hamper basket -->
          <path d="M296 76 H340 L334 112 H302 Z" fill="#475569" stroke="#64748b" stroke-width="2"/>
          <line x1="305" y1="84" x2="331" y2="84" stroke="#334155" stroke-width="2"/>
          <line x1="306" y1="94" x2="330" y2="94" stroke="#334155" stroke-width="2"/>
          <line x1="307" y1="104" x2="329" y2="104" stroke="#334155" stroke-width="2"/>
          <!-- Laundry clothes sticking out of hamper + pile -->
          <path d="M300 76 Q308 66 318 74 Q328 65 338 76 Z" fill="#f472b6"/>
          <path d="M286 112 Q292 100 302 112 Z" fill="#93c5fd"/>
          <!-- Earbuds peeking out of laundry -->
          <rect x="314" y="71" width="9" height="7" rx="2.5" fill="#f8fafc" stroke="#14b8a6" stroke-width="1.2"/>
        </g>

        <!-- Riker! -->
        ${rikerSVG(this.rikerX, this.rikerY, this.jumping, this.inArms, this.facing, this.tailSwish, this.crouching)}

        <!-- Little hearts rising from Riker when in Amanda's arms -->
        ${this.inArms ? `
          <g transform="translate(${this.rikerX}, ${this.rikerY - 18})">
            <text x="-8" y="0" fill="#fb7185" font-size="11" class="riker-heart">♥</text>
            <text x="6" y="-5" fill="#f43f5e" font-size="13" class="riker-heart h2">♥</text>
            <text x="18" y="2" fill="#fda4af" font-size="10" class="riker-heart h3">♥</text>
          </g>
        ` : ''}
        ${this.speech ? `
          <rect x="${SPOTS.bed.x + 14}" y="22" width="66" height="20" rx="10" fill="#ffffff"/>
          <text x="${SPOTS.bed.x + 47}" y="36" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">${this.speech}</text>
        ` : ''}
        ${!this.awake && !this.replayBanner ? `
          <g transform="translate(${SPOTS.bed.x - 16}, 66)">
            <text x="0" y="0" fill="#93c5fd" font-size="11" class="snore-z">z</text>
            <text x="10" y="-6" fill="#60a5fa" font-size="14" class="snore-z z2">Z</text>
            <text x="22" y="-12" fill="#bfdbfe" font-size="16" class="snore-z z3">Z!</text>
          </g>
        ` : ''}
      </svg>
    `;
  }
}

function wait(ms) {
  return new Promise(res => setTimeout(res, ms));
}
