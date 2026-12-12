import { ITEMS } from './items.js';

// Coordinates in the 360x136 SVG viewBox (left-to-right bedroom layout)
const SPOTS = {
  coffeepens: { x: 38, y: 42 },  // Top of tall dresser
  socks: { x: 42, y: 74 },       // Tall dresser drawer
  plasticbag: { x: 78, y: 102 }, // Floor in front of dresser
  glasses: { x: 108, y: 78 },    // Nightstand
  remote: { x: 126, y: 78 },     // Nightstand
  keys: { x: 116, y: 78 },       // Nightstand
  earbuds: { x: 318, y: 82 },    // Laundry hamper on far side of bed
  catnipmouse: { x: 306, y: 98 },// By the hamper
  jingleball: { x: 280, y: 106 },// Floor near bed/hamper
  rainbowribbon: { x: 294, y: 104 },// Near hamper
  spring: { x: 84, y: 104 },     // Floor by dresser
  tennisball: { x: 158, y: 106 },// Under edge of bed
  bed: { x: 202, y: 74 }         // Amanda in bed
};

export function renderHomeHero(container, accessory = 'none') {
  container.innerHTML = `
    <svg viewBox="0 0 360 120" width="100%" height="100%">
      <defs>
        <linearGradient id="heroWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e274d"/>
          <stop offset="100%" stop-color="#131832"/>
        </linearGradient>
        <radialGradient id="heroMoon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="360" height="120" fill="url(#heroWall)"/>
      <!-- Moonlit window -->
      <rect x="22" y="12" width="74" height="60" rx="6" fill="#0b1224" stroke="#475569" stroke-width="3"/>
      <circle cx="72" cy="30" r="24" fill="url(#heroMoon)"/>
      <circle cx="72" cy="30" r="9" fill="#fde68a"/>
      <line x1="59" y1="12" x2="59" y2="72" stroke="#334155" stroke-width="2"/>
      <line x1="22" y1="42" x2="96" y2="42" stroke="#334155" stroke-width="2"/>
      <circle cx="38" cy="24" r="1.3" fill="#e2e8f0"/>
      <circle cx="48" cy="54" r="1" fill="#e2e8f0"/>
      <!-- Cozy floor -->
      <rect x="0" y="96" width="360" height="24" fill="#1e293b"/>
      <line x1="0" y1="96" x2="360" y2="96" stroke="#334155" stroke-width="1.5"/>
      <!-- Amanda sleeping -->
      ${amandaSVG(150, 72, false, false)}
      <!-- Riker prowling -->
      ${rikerSVG(262, 86, false, false, -1, 1, false, accessory)}
      <text x="152" y="34" fill="#93c5fd" font-size="13" font-weight="900">z z Z</text>
    </svg>
  `;
}

function amandaSVG(x, y, awake, inArms = false) {
  if (!awake) {
    return `
      <g transform="translate(${x}, ${y})">
        <!-- Headboard & pillow -->
        <rect x="-56" y="-24" width="13" height="52" rx="4" fill="#78350f" stroke="#92400e" stroke-width="1"/>
        <ellipse cx="-24" cy="-2" rx="19" ry="10.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
        <!-- Blonde hair -->
        <circle cx="-24" cy="-6" r="14.5" fill="#facc15"/>
        <circle cx="-26" cy="-9" r="11" fill="#fde047" opacity="0.45"/>
        <!-- Round face & rosy cheek -->
        <circle cx="-22" cy="-4" r="11.5" fill="#fde2c8"/>
        <circle cx="-16" cy="-1" r="2.2" fill="#fda4af" opacity="0.55"/>
        <!-- Blonde bangs -->
        <path d="M-33 -8 Q-22 -17 -11 -7 Q-18 -11 -27 -9 Z" fill="#eab308"/>
        <!-- Closed eyes -->
        <path d="M-27 -5 Q-24 -3 -21 -5" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M-18 -5 Q-15 -3 -12 -5" stroke="#475569" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <!-- Small mouth -->
        <circle cx="-20" cy="1" r="1.4" fill="#e11d48"/>
        <!-- Slender body under layered quilt -->
        <rect x="-46" y="8" width="96" height="22" rx="8" fill="#4338ca"/>
        <path d="M-12 8 H42 Q50 8 50 16 V30 H-12 Z" fill="#6366f1"/>
        <path d="M-12 8 H42 Q50 8 50 14 H-12 Z" fill="#818cf8" opacity="0.5"/>
        <!-- Bed frame -->
        <rect x="-50" y="26" width="106" height="8" rx="2.5" fill="#92400e"/>
      </g>
    `;
  }

  return `
    <g transform="translate(${x}, ${y})">
      <rect x="-56" y="-26" width="13" height="54" rx="4" fill="#78350f" stroke="#92400e" stroke-width="1"/>
      <!-- Slender torso sitting up -->
      <path d="M-38 22 L-34 -4 Q-24 -8 -14 -4 L-10 22 Z" fill="#a5b4fc"/>
      <!-- Blonde hair + highlights -->
      <circle cx="-24" cy="-20" r="15.5" fill="#facc15"/>
      <path d="M-38 -18 Q-40 -2 -33 4" stroke="#eab308" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-10 -18 Q-8 -2 -15 4" stroke="#eab308" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- Round face & rosy cheeks -->
      <circle cx="-24" cy="-18" r="11.5" fill="#fde2c8"/>
      <circle cx="-30" cy="-14" r="2" fill="#fda4af" opacity="0.5"/>
      <circle cx="-18" cy="-14" r="2" fill="#fda4af" opacity="0.5"/>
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
        <path d="M-26 -11 Q-24 -13 -22 -11" stroke="#e11d48" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      ` : `
        <path d="M-26 -12 Q-24 -10 -22 -12" stroke="#e11d48" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      `}
      <!-- Arms reaching out -->
      <path d="M-15 0 Q-2 2 6 -3" stroke="#fde2c8" stroke-width="4" fill="none" stroke-linecap="round"/>
      <!-- Quilt & bed -->
      <rect x="-46" y="12" width="96" height="18" rx="7" fill="#6366f1"/>
      <rect x="-50" y="26" width="106" height="8" rx="2.5" fill="#92400e"/>
    </g>
  `;
}

function rikerAccessorySVG(accessory) {
  switch (accessory) {
    case 'bowtie':
      return `
        <polygon points="10,2 6,-1 6,5" fill="#e11d48"/>
        <polygon points="10,2 14,-1 14,5" fill="#e11d48"/>
        <circle cx="10" cy="2" r="1.6" fill="#fb7185"/>
      `;
    case 'crown':
      return `
        <polygon points="5,-19 7,-27 10,-22 13,-28 16,-22 18,-27 19,-19" fill="#fbbf24" stroke="#b45309" stroke-width="0.8"/>
        <circle cx="12" cy="-21" r="1" fill="#ef4444"/>
      `;
    case 'shades':
      return `
        <rect x="4" y="-12.5" width="6.5" height="4.2" rx="1" fill="#0f172a" stroke="#38bdf8" stroke-width="0.9"/>
        <rect x="12.5" y="-12.5" width="6.5" height="4.2" rx="1" fill="#0f172a" stroke="#38bdf8" stroke-width="0.9"/>
        <line x1="10.5" y1="-10.5" x2="12.5" y2="-10.5" stroke="#38bdf8" stroke-width="1"/>
      `;
    case 'wizard':
      return `
        <ellipse cx="11" cy="-18" rx="11" ry="2.5" fill="#312e81"/>
        <polygon points="4,-18 11,-34 18,-18" fill="#4338ca"/>
        <circle cx="11" cy="-24" r="1.4" fill="#fde047"/>
      `;
    case 'scarf':
      return `
        <path d="M2 0 Q11 5 20 0" stroke="#ef4444" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <rect x="13" y="1" width="4" height="9" rx="1.5" fill="#dc2626"/>
      `;
    default:
      return '';
  }
}

function poppySVG(x, y, shyDuck = false) {
  const yPos = shyDuck ? y + 8 : y;
  return `
    <g transform="translate(${x}, ${yPos})">
      <!-- Slender grey & white huntress Poppy -->
      <path d="M10 4 Q20 -6 16 -16" stroke="#94a3b8" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <!-- Slender body -->
      <ellipse cx="0" cy="4" rx="12" ry="8.5" fill="#94a3b8"/>
      <!-- White chest -->
      <ellipse cx="-6" cy="5" rx="4.5" ry="6" fill="#f8fafc"/>
      <!-- Paws -->
      <ellipse cx="-5" cy="12" rx="3" ry="2" fill="#f8fafc"/>
      <ellipse cx="5" cy="12" rx="3" ry="2" fill="#f8fafc"/>
      <!-- Head -->
      <circle cx="-8" cy="-8" r="8.5" fill="#94a3b8"/>
      <!-- Ears -->
      <polygon points="-15,-13 -14,-22 -9,-15" fill="#94a3b8"/>
      <polygon points="-7,-15 -2,-22 -1,-13" fill="#94a3b8"/>
      <polygon points="-13.5,-14 -13,-19.5 -10,-15" fill="#fbcfe8"/>
      <!-- White muzzle -->
      <ellipse cx="-10" cy="-5" rx="4.5" ry="3.2" fill="#f8fafc"/>
      <!-- Alert huntress eyes -->
      <circle cx="-11.5" cy="-9" r="1.5" fill="#10b981"/>
      <circle cx="-5.5" cy="-9" r="1.5" fill="#10b981"/>
      <circle cx="-11.5" cy="-9" r="0.7" fill="#0f172a"/>
      <circle cx="-5.5" cy="-9" r="0.7" fill="#0f172a"/>
      <polygon points="-9,-6.5 -7,-6.5 -8,-5" fill="#fb7185"/>
    </g>
  `;
}

function rikerSVG(x, y, jumping = false, inArms = false, facing = 1, tailSwish = 0, crouching = false, accessory = 'none') {
  const scaleX = inArms ? 0.92 : crouching ? 1.08 : 1;
  const scaleY = inArms ? 0.92 : crouching ? 0.72 : 1;
  const rot = jumping ? -14 : 0;
  const yOff = crouching ? y + 5 : y;
  const tailEnd = tailSwish ? 'M-14 4 Q-28 -10 -16 -20' : 'M-14 4 Q-24 2 -24 -12';
  return `
    <g transform="translate(${x}, ${yOff}) rotate(${rot}) scale(${facing * scaleX}, ${scaleY})">
      <!-- Soft shadow -->
      ${!jumping && !inArms ? '<ellipse cx="0" cy="15" rx="15" ry="3.5" fill="#000000" opacity="0.28"/>' : ''}
      <!-- Swishing Tail -->
      <path d="${tailEnd}" stroke="#eab06b" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- Body (buff ginger) -->
      <ellipse cx="0" cy="4" rx="16" ry="11.5" fill="#eab06b"/>
      <ellipse cx="-2" cy="1" rx="12" ry="7" fill="#f3c58e" opacity="0.35"/>
      <!-- White chest patch -->
      <ellipse cx="9" cy="6" rx="6.8" ry="7.8" fill="#fff7ed"/>
      <!-- Buff tabby back stripes -->
      <path d="M-8 -4 L-6 1 M-2 -5 L-1 1 M4 -4 L4 1" stroke="#be7a38" stroke-width="2" stroke-linecap="round"/>
      <!-- Paws -->
      <ellipse cx="-8" cy="14" rx="4.2" ry="2.6" fill="#fff7ed"/>
      <ellipse cx="8" cy="14" rx="4.2" ry="2.6" fill="#fff7ed"/>
      <!-- Head -->
      <circle cx="11" cy="-9" r="10.8" fill="#eab06b"/>
      <!-- Ears + inner pink -->
      <polygon points="3,-16 5,-26 11,-18" fill="#eab06b"/>
      <polygon points="12,-18 18,-26 20,-15" fill="#eab06b"/>
      <polygon points="5,-17 6.5,-23 9.5,-18" fill="#fde6c4"/>
      <polygon points="13.5,-18 17,-23 18.5,-16" fill="#fde6c4"/>
      <!-- White muzzle -->
      <ellipse cx="13" cy="-5.5" rx="5.8" ry="4.2" fill="#fff7ed"/>
      <!-- Teal collar + shiny bell -->
      <path d="M3 -1 Q11 4 19 -1" stroke="#14b8a6" stroke-width="3.8" fill="none" stroke-linecap="round"/>
      <circle cx="13" cy="2" r="2.4" fill="#fbbf24" stroke="#d97706" stroke-width="0.6"/>
      <!-- Eyes (closed happy arcs when in Amanda's arms) -->
      ${inArms ? `
        <path d="M6 -9.5 Q8 -12 10 -9.5" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M14 -9.5 Q16 -12 18 -9.5" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      ` : `
        <circle cx="8" cy="-10" r="1.7" fill="#1e293b"/>
        <circle cx="16" cy="-10" r="1.7" fill="#1e293b"/>
        <circle cx="8.5" cy="-10.5" r="0.6" fill="#ffffff"/>
        <circle cx="16.5" cy="-10.5" r="0.6" fill="#ffffff"/>
      `}
      <!-- Cute pink nose & whiskers -->
      <polygon points="12,-7 14.5,-7 13.2,-5.2" fill="#fb7185"/>
      <path d="M5 -6 L1 -7 M5 -4 L1 -4 M19 -6 L23 -7 M19 -4 L23 -4" stroke="#7c2d12" stroke-width="0.7" opacity="0.55" stroke-linecap="round"/>
      <!-- Equipped Unlockable -->
      ${rikerAccessorySVG(accessory)}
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
    this.hasPoppy = false;
    this.accessory = 'none';
    this.shakeItem = null;
    this.speech = '';
    this.replayBanner = false;
    this.render();
  }

  reset(hasPoppy = false, accessory = 'none') {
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
    this.hasPoppy = hasPoppy;
    this.accessory = accessory;
    this.shakeItem = null;
    this.speech = '';
    this.replayBanner = false;
    this.render();
  }

  startPacing() {
    this.stopPacing();
    this.paceTimer = setInterval(() => {
      if (this.awake || this.replayBanner) return;
      this.tailSwish = this.tailSwish ? 0 : 1;
      this.paceCount++;
      if (this.paceCount % 3 === 0) {
        this.facing = this.facing === 1 ? -1 : 1;
      }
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
        await wait(115);
      }
    }

    this.container.querySelectorAll('.clatter-popup').forEach(el => el.remove());

    // Climax: Amanda wakes up and yells at Riker!
    this.replayBanner = false;
    this.awake = true;
    this.facing = SPOTS.bed.x >= this.rikerX ? 1 : -1;
    this.speech = 'Riker!!';
    this.render();
    await wait(420);

    // Scared crouch beat
    this.crouching = true;
    this.render();
    await wait(800);
    this.crouching = false;

    // Leap arc onto the bed toward Amanda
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

    // Riker lands in her arms, closes his eyes happily with floating hearts
    this.rikerX = SPOTS.bed.x + 8;
    this.rikerY = SPOTS.bed.y - 4;
    this.jumping = false;
    this.facing = 1;
    this.inArms = true;
    this.speech = 'Purrrr ♥';
    this.render();
    await wait(1200);
  }

  async playSpecialZoomies(itemType) {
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
        <defs>
          <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e274b"/>
            <stop offset="100%" stop-color="#11162e"/>
          </linearGradient>
          <linearGradient id="moonBeam" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stop-color="#fde68a" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#fde68a" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Bedroom wall & floor -->
        <rect width="360" height="112" fill="url(#roomWall)"/>
        <rect x="0" y="112" width="360" height="24" fill="#1e293b"/>
        <line x1="0" y1="112" x2="360" y2="112" stroke="#334155" stroke-width="1.5"/>
        <!-- Cozy rug under bed -->
        <ellipse cx="204" cy="116" rx="82" ry="5" fill="#312e81" opacity="0.65"/>

        <!-- Large window above bed + moonlight beam -->
        <polygon points="150,62 256,62 284,114 134,114" fill="url(#moonBeam)"/>
        <rect x="150" y="4" width="106" height="58" rx="5" fill="#0b1224" stroke="#475569" stroke-width="3"/>
        <line x1="203" y1="4" x2="203" y2="62" stroke="#334155" stroke-width="2"/>
        <line x1="150" y1="33" x2="256" y2="33" stroke="#334155" stroke-width="2"/>
        <circle cx="232" cy="18" r="8" fill="#fde68a" opacity="0.94"/>
        <circle cx="170" cy="16" r="1.4" fill="#e2e8f0" opacity="0.85"/>
        <circle cx="186" cy="24" r="1.1" fill="#e2e8f0" opacity="0.75"/>
        <circle cx="218" cy="46" r="1.2" fill="#e2e8f0" opacity="0.8"/>

        <!-- Warm nightstand lamp glow -->
        <circle cx="117" cy="70" r="32" fill="url(#lampGlow)"/>

        <!-- 1. Tall Dresser (Far Left) for Coffee Cups + Pens & Socks -->
        <rect x="12" y="42" width="50" height="70" rx="3" fill="#7c2d12" stroke="#9a3412" stroke-width="1"/>
        <rect x="10" y="40" width="54" height="4" rx="1.5" fill="#92400e"/>
        <rect x="17" y="48" width="40" height="11" rx="1.5" fill="#9a3412"/>
        <rect x="17" y="63" width="40" height="12" rx="1.5" fill="#9a3412"/>
        <rect x="17" y="79" width="40" height="12" rx="1.5" fill="#9a3412"/>
        <rect x="17" y="95" width="40" height="12" rx="1.5" fill="#9a3412"/>
        <circle cx="37" cy="53.5" r="1.3" fill="#fbbf24"/>
        <circle cx="37" cy="69" r="1.3" fill="#fbbf24"/>
        <circle cx="37" cy="85" r="1.3" fill="#fbbf24"/>
        <circle cx="37" cy="101" r="1.3" fill="#fbbf24"/>
        <g ${shake('coffeepens')}>
          <rect x="28" y="29" width="12" height="11" rx="2" fill="#f59e0b" stroke="#fef3c7" stroke-width="0.8"/>
          <line x1="31" y1="22" x2="33" y2="29" stroke="#38bdf8" stroke-width="2"/>
          <line x1="37" y1="21" x2="35" y2="29" stroke="#f43f5e" stroke-width="2"/>
        </g>
        <g ${shake('socks')}>
          <path d="M32 69 L28 82 L35 84 Z" fill="#fb7185"/>
          <path d="M44 69 L48 81 L41 83 Z" fill="#fda4af"/>
        </g>

        <!-- 2. Floor in front of Dresser for Plastic Bags -->
        <g ${shake('plasticbag')}>
          <path d="M68 109 L72 96 L86 98 L88 110 Z" fill="#6ee7b7" opacity="0.9" stroke="#34d399" stroke-width="0.8"/>
          <path d="M73 102 Q79 105 84 101" stroke="#065f46" stroke-width="1.3" fill="none"/>
        </g>

        <!-- 3. Nightstand for Glasses, Remotes & Cozy Lamp -->
        <rect x="96" y="82" width="42" height="30" rx="3" fill="#78350f"/>
        <rect x="94" y="80" width="46" height="4" rx="1.5" fill="#92400e"/>
        <rect x="100" y="88" width="34" height="8" rx="1.5" fill="#92400e"/>
        <circle cx="117" cy="92" r="1.2" fill="#fbbf24"/>
        <!-- Mini bedside lamp -->
        <rect x="115" y="73" width="4" height="7" fill="#cbd5e1"/>
        <polygon points="109,73 125,73 122,64 112,64" fill="#fde68a" stroke="#f59e0b" stroke-width="0.8"/>
        <g ${shake('glasses')}>
          <circle cx="101" cy="77" r="3" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="108" cy="77" r="3" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
        </g>
        <g ${shake('remote')}>
          <rect x="123" y="75" width="13" height="5.5" rx="2" fill="#334155" stroke="#a855f7" stroke-width="1"/>
        </g>

        <!-- 4. Bed & Amanda (Middle) -->
        ${amandaSVG(202, 84, this.awake, this.inArms)}

        <!-- 5. Other side of Bed (Far Right): Laundry Hamper & Pile -->
        <g ${shake('earbuds')}>
          <path d="M296 76 H340 L334 112 H302 Z" fill="#475569" stroke="#64748b" stroke-width="2"/>
          <rect x="294" y="74" width="48" height="4" rx="2" fill="#64748b"/>
          <line x1="305" y1="84" x2="331" y2="84" stroke="#334155" stroke-width="2"/>
          <line x1="306" y1="94" x2="330" y2="94" stroke="#334155" stroke-width="2"/>
          <line x1="307" y1="104" x2="329" y2="104" stroke="#334155" stroke-width="2"/>
          <path d="M300 74 Q308 64 318 72 Q328 63 338 74 Z" fill="#f472b6"/>
          <path d="M286 112 Q292 100 302 112 Z" fill="#93c5fd"/>
          <rect x="314" y="69" width="9" height="7" rx="2.5" fill="#f8fafc" stroke="#14b8a6" stroke-width="1.2"/>
        </g>

        <!-- Poppy peeking shyly on Poppy levels -->
        ${this.hasPoppy ? poppySVG(286, 98, this.awake) : ''}

        <!-- Riker! -->
        ${rikerSVG(this.rikerX, this.rikerY, this.jumping, this.inArms, this.facing, this.tailSwish, this.crouching, this.accessory)}

        <!-- Little hearts rising from Riker when in Amanda's arms -->
        ${this.inArms ? `
          <g transform="translate(${this.rikerX}, ${this.rikerY - 18})">
            <text x="-8" y="0" fill="#fb7185" font-size="11" class="riker-heart">♥</text>
            <text x="6" y="-5" fill="#f43f5e" font-size="13" class="riker-heart h2">♥</text>
            <text x="18" y="2" fill="#fda4af" font-size="10" class="riker-heart h3">♥</text>
          </g>
        ` : ''}
        ${this.speech ? `
          <rect x="${SPOTS.bed.x + 14}" y="22" width="66" height="20" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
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
