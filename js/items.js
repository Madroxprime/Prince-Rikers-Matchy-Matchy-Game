// Riker's favorite midnight clatter items — upgraded glossy SVG art!
export const ITEMS = {
  glasses: {
    id: 'glasses',
    name: "Amanda's Glasses",
    db: 4,
    words: ['CLINK!', 'SLIDE!', 'TINK!'],
    color: '#38bdf8',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <linearGradient id="gLens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.35"/>
        </linearGradient>
      </defs>
      <path d="M5 21 L12 10 Q14 8 16 11" stroke="#0284c7" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M43 21 L36 10 Q34 8 32 11" stroke="#0284c7" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <rect x="4" y="18" width="17" height="13" rx="4.5" fill="url(#gLens)" stroke="#38bdf8" stroke-width="2.8"/>
      <rect x="27" y="18" width="17" height="13" rx="4.5" fill="url(#gLens)" stroke="#38bdf8" stroke-width="2.8"/>
      <path d="M21 22 Q24 19 27 22" stroke="#38bdf8" stroke-width="2.8" fill="none"/>
      <path d="M8 21 L14 21 M31 21 L37 21" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
    </svg>`
  },
  earbuds: {
    id: 'earbuds',
    name: 'Earbuds',
    db: 4,
    words: ['TAP!', 'RATTLE!', 'PING!'],
    color: '#e2e8f0',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <linearGradient id="gCase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
      </defs>
      <rect x="9" y="9" width="30" height="30" rx="10" fill="url(#gCase)" stroke="#64748b" stroke-width="2.2"/>
      <line x1="10" y1="20" x2="38" y2="20" stroke="#94a3b8" stroke-width="2"/>
      <rect x="19" y="13" width="10" height="3" rx="1.5" fill="#64748b"/>
      <circle cx="19" cy="28" r="4" fill="#14b8a6"/>
      <circle cx="29" cy="28" r="4" fill="#14b8a6"/>
      <circle cx="18" cy="27" r="1.2" fill="#99f6e4"/>
      <circle cx="28" cy="27" r="1.2" fill="#99f6e4"/>
      <path d="M13 13 Q15 11 20 11" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.9"/>
    </svg>`
  },
  remote: {
    id: 'remote',
    name: 'TV Remote',
    db: 5,
    words: ['THUD!', 'CLACK!', 'BEEP!'],
    color: '#a855f7',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <linearGradient id="gRem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#475569"/>
          <stop offset="100%" stop-color="#1e293b"/>
        </linearGradient>
      </defs>
      <rect x="14" y="4" width="20" height="40" rx="6" fill="url(#gRem)" stroke="#a855f7" stroke-width="2.2"/>
      <circle cx="24" cy="11" r="3" fill="#ef4444"/>
      <circle cx="24" cy="20" r="4.5" fill="#64748b" stroke="#cbd5e1" stroke-width="1"/>
      <circle cx="24" cy="20" r="1.8" fill="#e2e8f0"/>
      <circle cx="19.5" cy="29" r="1.8" fill="#cbd5e1"/>
      <circle cx="24" cy="29" r="1.8" fill="#cbd5e1"/>
      <circle cx="28.5" cy="29" r="1.8" fill="#cbd5e1"/>
      <circle cx="19.5" cy="35" r="1.8" fill="#cbd5e1"/>
      <circle cx="24" cy="35" r="1.8" fill="#cbd5e1"/>
      <circle cx="28.5" cy="35" r="1.8" fill="#cbd5e1"/>
    </svg>`
  },
  socks: {
    id: 'socks',
    name: 'Drawer Socks',
    db: 3,
    words: ['FLOP!', 'YANK!', 'POOF!'],
    color: '#fb7185',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <linearGradient id="gSock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="100%" stop-color="#e11d48"/>
        </linearGradient>
      </defs>
      <path d="M15 8 H28 V23 L37 31 C40 34 38 41 33 41 C29 41 25 38 21 34 L15 28 Z" fill="url(#gSock)" stroke="#ffe4e6" stroke-width="2" stroke-linejoin="round"/>
      <rect x="15" y="7" width="13" height="6" rx="2" fill="#fff1f2" stroke="#fda4af" stroke-width="1.2"/>
      <path d="M18 17 H25 M18 21 H25" stroke="#ffe4e6" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
      <path d="M31 31 Q35 34 35 39" stroke="#ffe4e6" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  coffeepens: {
    id: 'coffeepens',
    name: 'Pens in Coffee Cup',
    db: 6,
    words: ['CLANG!', 'BONG!', 'CLATTER!'],
    color: '#f59e0b',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <linearGradient id="gMug" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fbbf24"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
      </defs>
      <line x1="17" y1="7" x2="20" y2="21" stroke="#38bdf8" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="28" y1="6" x2="26" y2="21" stroke="#f43f5e" stroke-width="3.6" stroke-linecap="round"/>
      <line x1="23" y1="8" x2="23" y2="21" stroke="#fef08a" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M34 23 H39 C43 23 43 34 39 34 H34" fill="none" stroke="#fef3c7" stroke-width="3"/>
      <rect x="11" y="19" width="23" height="22" rx="5" fill="url(#gMug)" stroke="#fef3c7" stroke-width="2"/>
      <ellipse cx="22.5" cy="20" rx="10" ry="2.2" fill="#78350f"/>
      <path d="M15 25 V36" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    </svg>`
  },
  plasticbag: {
    id: 'plasticbag',
    name: 'Crinkly Plastic Bag',
    db: 5,
    words: ['CRINKLE!', 'RUSTLE!', 'BAP!'],
    color: '#34d399',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <linearGradient id="gBag" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a7f3d0" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#10b981" stop-opacity="0.75"/>
        </linearGradient>
      </defs>
      <path d="M14 14 C14 7 19 7 19 14 H29 C29 7 34 7 34 14 L38 39 C38 41 36 42 24 42 C12 42 10 41 10 39 Z" fill="url(#gBag)" stroke="#6ee7b7" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M17 22 Q24 27 31 21 M15 31 Q24 35 33 30" stroke="#065f46" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M16 18 L14 29" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
    </svg>`
  },
  jingleball: {
    id: 'jingleball',
    name: 'Jingle Ball',
    db: 5,
    words: ['JINGLE!', 'DING!', 'ROLL!'],
    color: '#f43f5e',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <radialGradient id="gBall" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#fda4af"/>
          <stop offset="60%" stop-color="#f43f5e"/>
          <stop offset="100%" stop-color="#be123c"/>
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="16" fill="url(#gBall)" stroke="#ffe4e6" stroke-width="2"/>
      <path d="M10 24 Q24 18 38 24" stroke="#ffe4e6" stroke-width="2" fill="none"/>
      <circle cx="24" cy="24" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="1.2"/>
      <circle cx="17" cy="15" r="2.2" fill="#ffffff" opacity="0.6"/>
    </svg>`
  },
  catnipmouse: {
    id: 'catnipmouse',
    name: 'Catnip Mouse',
    db: 4,
    words: ['POUNCE!', 'SQUEAK!', 'BAP!'],
    color: '#a78bfa',
    svg: `<svg viewBox="0 0 48 48">
      <path d="M34 30 Q43 32 41 21" stroke="#f472b6" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="22" cy="26" rx="13" ry="9" fill="#a78bfa" stroke="#ede9fe" stroke-width="2"/>
      <circle cx="14" cy="18" r="4.5" fill="#c4b5fd" stroke="#ede9fe" stroke-width="1.5"/>
      <circle cx="14" cy="18" r="2" fill="#f472b6"/>
      <circle cx="13" cy="25" r="1.6" fill="#1e293b"/>
      <circle cx="9" cy="27" r="2" fill="#fb7185"/>
    </svg>`
  },
  keys: {
    id: 'keys',
    name: 'House Keys',
    db: 6,
    words: ['JANGLE!', 'CLINK!', 'CHIME!'],
    color: '#fbbf24',
    svg: `<svg viewBox="0 0 48 48">
      <circle cx="20" cy="14" r="7" fill="none" stroke="#94a3b8" stroke-width="3"/>
      <g transform="rotate(22 20 18)">
        <circle cx="20" cy="22" r="4.5" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5"/>
        <rect x="18.5" y="26" width="3.5" height="14" rx="1" fill="#fbbf24"/>
        <rect x="22" y="33" width="4" height="2.5" fill="#fbbf24"/>
        <rect x="22" y="37" width="3" height="2.5" fill="#fbbf24"/>
      </g>
      <g transform="rotate(-18 24 18)">
        <circle cx="27" cy="22" r="4" fill="#cbd5e1" stroke="#f8fafc" stroke-width="1.5"/>
        <rect x="25.5" y="25.5" width="3" height="13" rx="1" fill="#cbd5e1"/>
        <rect x="28.5" y="34" width="3.5" height="2.5" fill="#cbd5e1"/>
      </g>
    </svg>`
  },
  rainbowribbon: {
    id: 'rainbowribbon',
    name: 'Rainbow Ribbon',
    db: 5,
    words: ['SWISH!', 'WHIP!', 'FLICK!'],
    color: '#f472b6',
    svg: `<svg viewBox="0 0 48 48">
      <line x1="10" y1="38" x2="22" y2="12" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 12 Q32 8 28 18 Q24 26 36 24 Q42 23 36 33" stroke="#f43f5e" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <path d="M22 13 Q34 11 29 20 Q25 28 37 26" stroke="#facc15" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M22 14 Q35 14 30 22 Q27 29 38 28" stroke="#38bdf8" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <circle cx="22" cy="12" r="2.2" fill="#fbbf24"/>
    </svg>`
  },
  spring: {
    id: 'spring',
    name: 'Plastic Spring',
    db: 5,
    words: ['BOING!', 'SPROING!', 'ZIP!'],
    color: '#38bdf8',
    svg: `<svg viewBox="0 0 48 48">
      <ellipse cx="24" cy="12" rx="11" ry="4" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
      <ellipse cx="24" cy="18" rx="11" ry="4" fill="none" stroke="#f472b6" stroke-width="3.5"/>
      <ellipse cx="24" cy="24" rx="11" ry="4" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
      <ellipse cx="24" cy="30" rx="11" ry="4" fill="none" stroke="#f472b6" stroke-width="3.5"/>
      <ellipse cx="24" cy="36" rx="11" ry="4" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
    </svg>`
  },
  tennisball: {
    id: 'tennisball',
    name: 'Tennis Ball',
    db: 6,
    words: ['BOUNCE!', 'THUD!', 'ROLL!'],
    color: '#a3e635',
    svg: `<svg viewBox="0 0 48 48">
      <defs>
        <radialGradient id="gTennis" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#d9f99d"/>
          <stop offset="65%" stop-color="#84cc16"/>
          <stop offset="100%" stop-color="#4d7c0f"/>
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="16" fill="url(#gTennis)" stroke="#ecfccb" stroke-width="2"/>
      <path d="M12 13 Q22 24 12 35" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M36 13 Q26 24 36 35" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`
  }
};

export const ITEM_KEYS = Object.keys(ITEMS);
