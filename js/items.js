// Riker's favorite midnight clatter items!
export const ITEMS = {
  glasses: {
    id: 'glasses',
    name: "Amanda's Glasses",
    db: 4,
    words: ['CLINK!', 'SLIDE!', 'TINK!'],
    color: '#38bdf8',
    svg: `<svg viewBox="0 0 48 48">
      <rect x="4" y="18" width="16" height="12" rx="4" fill="#bae6fd" fill-opacity="0.35" stroke="#38bdf8" stroke-width="3"/>
      <rect x="28" y="18" width="16" height="12" rx="4" fill="#bae6fd" fill-opacity="0.35" stroke="#38bdf8" stroke-width="3"/>
      <path d="M20 22 Q24 19 28 22" stroke="#38bdf8" stroke-width="3" fill="none"/>
      <path d="M4 20 L10 11 M44 20 L38 11" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  earbuds: {
    id: 'earbuds',
    name: 'Earbuds',
    db: 4,
    words: ['TAP!', 'RATTLE!', 'PING!'],
    color: '#e2e8f0',
    svg: `<svg viewBox="0 0 48 48">
      <rect x="10" y="10" width="28" height="28" rx="9" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>
      <line x1="10" y1="20" x2="38" y2="20" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="19" cy="27" r="3.5" fill="#14b8a6"/>
      <circle cx="29" cy="27" r="3.5" fill="#14b8a6"/>
      <rect x="20" y="13" width="8" height="2.5" rx="1.2" fill="#64748b"/>
    </svg>`
  },
  remote: {
    id: 'remote',
    name: 'TV Remote',
    db: 5,
    words: ['THUD!', 'CLACK!', 'BEEP!'],
    color: '#a855f7',
    svg: `<svg viewBox="0 0 48 48">
      <rect x="15" y="5" width="18" height="38" rx="5" fill="#334155" stroke="#a855f7" stroke-width="2.5"/>
      <circle cx="24" cy="12" r="2.8" fill="#ef4444"/>
      <circle cx="24" cy="21" r="4" fill="#94a3b8"/>
      <circle cx="20" cy="30" r="1.8" fill="#e2e8f0"/>
      <circle cx="28" cy="30" r="1.8" fill="#e2e8f0"/>
      <circle cx="20" cy="36" r="1.8" fill="#e2e8f0"/>
      <circle cx="28" cy="36" r="1.8" fill="#e2e8f0"/>
    </svg>`
  },
  socks: {
    id: 'socks',
    name: 'Drawer Socks',
    db: 3,
    words: ['FLOP!', 'YANK!', 'POOF!'],
    color: '#fb7185',
    svg: `<svg viewBox="0 0 48 48">
      <path d="M16 8 H28 V24 L37 32 C40 35 38 41 33 41 C29 41 25 38 22 35 L16 29 Z" fill="#fb7185" stroke="#ffe4e6" stroke-width="2" stroke-linejoin="round"/>
      <rect x="16" y="8" width="12" height="5" rx="1.5" fill="#fda4af"/>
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
      <line x1="18" y1="7" x2="21" y2="21" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="28" y1="6" x2="26" y2="21" stroke="#f43f5e" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="23" y1="9" x2="23" y2="21" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
      <rect x="12" y="19" width="22" height="22" rx="4" fill="#f59e0b" stroke="#fef3c7" stroke-width="2"/>
      <path d="M34 23 H39 C42 23 42 33 39 33 H34" fill="none" stroke="#fef3c7" stroke-width="2.5"/>
    </svg>`
  },
  plasticbag: {
    id: 'plasticbag',
    name: 'Crinkly Plastic Bag',
    db: 5,
    words: ['CRINKLE!', 'RUSTLE!', 'BAP!'],
    color: '#34d399',
    svg: `<svg viewBox="0 0 48 48">
      <path d="M14 14 C14 7 19 7 19 14 H29 C29 7 34 7 34 14 L38 39 C38 41 36 42 24 42 C12 42 10 41 10 39 Z" fill="#6ee7b7" fill-opacity="0.78" stroke="#10b981" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M18 24 Q24 28 30 23 M16 32 Q24 35 32 31" stroke="#065f46" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    </svg>`
  }
};

export const ITEM_KEYS = Object.keys(ITEMS);
