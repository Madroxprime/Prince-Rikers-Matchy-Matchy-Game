export const LEVELS = [
  {
    id: 1,
    name: 'The Nightstand',
    room: 'nightstand',
    moves: 8,
    dbGoal: 40,
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens'],
    tip: 'Match 3+ items to plan Riker’s midnight clatter!',
    blockers: []
  },
  {
    id: 2,
    name: 'Sock Drawer Raid',
    room: 'dresser',
    moves: 8,
    dbGoal: 50,
    items: ['glasses', 'earbuds', 'remote', 'socks', 'plasticbag'],
    tip: 'Match 4 in a row for Zoomies! Match L or T for a Pounce Bomb!',
    blockers: []
  },
  {
    id: 3,
    name: "Painter's Tape",
    room: 'dresser',
    moves: 9,
    dbGoal: 55,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens'],
    tip: 'Goal: Clear all taped items! Match next to tape to rip it.',
    blockers: [
      { r: 3, c: 2, kind: 'tape', hp: 1 },
      { r: 3, c: 4, kind: 'tape', hp: 1 },
      { r: 4, c: 3, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 4,
    name: 'Pens in the Mug',
    room: 'desk',
    moves: 9,
    dbGoal: 65,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'earbuds', 'remote', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all taped items! Pens in coffee cups are extra loud.',
    blockers: [
      { r: 2, c: 1, kind: 'tape', hp: 1 },
      { r: 2, c: 5, kind: 'tape', hp: 1 },
      { r: 5, c: 2, kind: 'tape', hp: 1 },
      { r: 5, c: 4, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 5,
    name: 'Museum Putty',
    room: 'nightstand',
    moves: 10,
    dbGoal: 70,
    goalBlocker: { kind: 'putty', label: 'Putty', icon: '🟢' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all puttied items! Match on sticky tiles to unstick.',
    blockers: [
      { r: 3, c: 2, kind: 'putty', hp: 1 },
      { r: 3, c: 3, kind: 'putty', hp: 1 },
      { r: 3, c: 4, kind: 'putty', hp: 1 },
      { r: 4, c: 2, kind: 'putty', hp: 1 },
      { r: 4, c: 3, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 6,
    name: 'Plastic Bag Symphony',
    room: 'dresser',
    moves: 10,
    dbGoal: 80,
    goalBlocker: { kind: 'putty', label: 'Putty', icon: '🟢' },
    items: ['glasses', 'earbuds', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all puttied items! Riker loves crinkly plastic bags.',
    blockers: [
      { r: 2, c: 3, kind: 'tape', hp: 1 },
      { r: 5, c: 3, kind: 'tape', hp: 1 },
      { r: 3, c: 1, kind: 'putty', hp: 1 },
      { r: 3, c: 5, kind: 'putty', hp: 1 },
      { r: 4, c: 1, kind: 'putty', hp: 1 },
      { r: 4, c: 5, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 7,
    name: 'Cardboard Barricade',
    room: 'desk',
    moves: 10,
    dbGoal: 85,
    goalBlocker: { kind: 'cardboard', label: 'Boxes', icon: '📦' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Shred all cardboard boxes! Match adjacent twice.',
    blockers: [
      { r: 3, c: 1, kind: 'cardboard', hp: 2 },
      { r: 3, c: 3, kind: 'cardboard', hp: 2 },
      { r: 3, c: 5, kind: 'cardboard', hp: 2 },
      { r: 4, c: 2, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 8,
    name: 'Double-Taped Nightstand',
    room: 'nightstand',
    moves: 11,
    dbGoal: 95,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'earbuds', 'remote', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all taped items! Match 5 for Midnight Yowl.',
    blockers: [
      { r: 2, c: 2, kind: 'tape', hp: 1 },
      { r: 2, c: 4, kind: 'tape', hp: 1 },
      { r: 4, c: 1, kind: 'cardboard', hp: 2 },
      { r: 4, c: 5, kind: 'cardboard', hp: 2 },
      { r: 5, c: 3, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 9,
    name: 'Felt-Padded Coasters',
    room: 'desk',
    moves: 11,
    dbGoal: 100,
    goalBlocker: { kind: 'padded', label: 'Pads', icon: '🛡️' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all padded items! Hit padded items twice.',
    blockers: [
      { r: 3, c: 2, kind: 'padded', hp: 2 },
      { r: 3, c: 3, kind: 'padded', hp: 2 },
      { r: 3, c: 4, kind: 'padded', hp: 2 },
      { r: 4, c: 2, kind: 'padded', hp: 2 },
      { r: 4, c: 4, kind: 'padded', hp: 2 }
    ]
  },
  {
    id: 10,
    name: 'Fortress Bedroom',
    room: 'nightstand',
    moves: 12,
    dbGoal: 110,
    goalBlocker: { kind: 'padded', label: 'Pads', icon: '🛡️' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all padded items! Combine boosters for massive chaos.',
    blockers: [
      { r: 2, c: 1, kind: 'cardboard', hp: 2 },
      { r: 2, c: 5, kind: 'cardboard', hp: 2 },
      { r: 3, c: 3, kind: 'tape', hp: 1 },
      { r: 4, c: 2, kind: 'padded', hp: 2 },
      { r: 4, c: 4, kind: 'padded', hp: 2 },
      { r: 5, c: 3, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 11,
    name: 'Deep Sleep Mode',
    room: 'dresser',
    moves: 12,
    dbGoal: 120,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all taped items! Make as much noise as you can!',
    blockers: [
      { r: 2, c: 3, kind: 'cardboard', hp: 2 },
      { r: 3, c: 1, kind: 'tape', hp: 1 },
      { r: 3, c: 5, kind: 'tape', hp: 1 },
      { r: 4, c: 2, kind: 'padded', hp: 2 },
      { r: 4, c: 3, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'padded', hp: 2 },
      { r: 5, c: 2, kind: 'tape', hp: 1 },
      { r: 5, c: 4, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 12,
    name: 'Maximum Cat-Proofing',
    room: 'nightstand',
    moves: 12,
    dbGoal: 130,
    goalBlocker: { kind: 'putty', label: 'Putty', icon: '🟢' },
    items: ['glasses', 'earbuds', 'remote', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Final boss: Clear all puttied items and bring maximum clatter!',
    blockers: [
      { r: 2, c: 2, kind: 'cardboard', hp: 2 },
      { r: 2, c: 4, kind: 'cardboard', hp: 2 },
      { r: 3, c: 1, kind: 'padded', hp: 2 },
      { r: 3, c: 3, kind: 'tape', hp: 1 },
      { r: 3, c: 5, kind: 'padded', hp: 2 },
      { r: 4, c: 2, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'putty', hp: 1 },
      { r: 5, c: 1, kind: 'tape', hp: 1 },
      { r: 5, c: 3, kind: 'cardboard', hp: 2 },
      { r: 5, c: 5, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 13,
    name: "Poppy's Hide & Seek",
    mode: 'poppy',
    poppy: true,
    hiddenToy: 'rabbitsfoot',
    poppyRounds: 3,
    maxStartles: 4,
    propCount: 4,
    speedLimit: 1.5,
    gyroJerkLimit: 9.5,
    tip: "Poppy Mode! Tilt slowly to find Poppy & the hidden Rabbit's Foot!"
  },
  {
    id: 14,
    name: 'House Keys Clatter',
    room: 'dresser',
    poppy: true,
    moves: 11,
    dbGoal: 80,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'keys', 'jingleball', 'plasticbag', 'socks'],
    tip: 'Goal: Clear all taped items! House keys are super loud (6 dB)!',
    blockers: [
      { r: 2, c: 2, kind: 'tape', hp: 1 },
      { r: 2, c: 4, kind: 'tape', hp: 1 },
      { r: 5, c: 2, kind: 'tape', hp: 1 },
      { r: 5, c: 4, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 15,
    name: 'Shy Huntress',
    mode: 'poppy',
    poppy: true,
    hiddenToy: 'spring',
    poppyRounds: 4,
    maxStartles: 3,
    propCount: 5,
    speedLimit: 1.25,
    gyroJerkLimit: 7.5,
    tip: 'Poppy Mode! Find Poppy & the hidden Plastic Spring!'
  },
  {
    id: 16,
    name: 'Hamper Ambush',
    room: 'dresser',
    poppy: true,
    moves: 12,
    dbGoal: 105,
    goalBlocker: { kind: 'cardboard', label: 'Boxes', icon: '📦' },
    items: ['glasses', 'keys', 'jingleball', 'socks', 'plasticbag', 'remote'],
    tip: 'Goal: Shred all cardboard boxes! Watch Poppy peek from the hamper.',
    blockers: [
      { r: 2, c: 3, kind: 'cardboard', hp: 2 },
      { r: 3, c: 2, kind: 'cardboard', hp: 2 },
      { r: 3, c: 4, kind: 'cardboard', hp: 2 },
      { r: 5, c: 1, kind: 'tape', hp: 1 },
      { r: 5, c: 5, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 17,
    name: 'Stealth Master',
    mode: 'poppy',
    poppy: true,
    hiddenToy: 'catnipmouse',
    poppyRounds: 5,
    maxStartles: 3,
    propCount: 6,
    speedLimit: 1.05,
    gyroJerkLimit: 6.5,
    tip: 'Poppy Mode! Find Poppy & the hidden Mouse Toy!'
  },
  {
    id: 18,
    name: 'Two-Cat Symphony',
    room: 'nightstand',
    poppy: true,
    moves: 12,
    dbGoal: 135,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['keys', 'jingleball', 'coffeepens', 'plasticbag', 'remote', 'earbuds'],
    tip: 'Clear all taped items & unleash maximum two-cat chaos!',
    blockers: [
      { r: 2, c: 2, kind: 'cardboard', hp: 2 },
      { r: 2, c: 4, kind: 'cardboard', hp: 2 },
      { r: 3, c: 1, kind: 'tape', hp: 1 },
      { r: 3, c: 3, kind: 'padded', hp: 2 },
      { r: 3, c: 5, kind: 'tape', hp: 1 },
      { r: 4, c: 2, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'putty', hp: 1 },
      { r: 5, c: 3, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 19,
    name: "Poppy's Toy Stash",
    mode: 'poppy',
    poppy: true,
    hiddenToy: 'tennisball',
    poppyRounds: 5,
    maxStartles: 3,
    propCount: 6,
    speedLimit: 1.0,
    gyroJerkLimit: 6.0,
    tip: 'Poppy Mode! Find Poppy & the hidden Tennis Ball!'
  }
];
