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
    name: "Poppy's Prowl",
    room: 'nightstand',
    poppy: true,
    moves: 10,
    dbGoal: 65,
    items: ['glasses', 'earbuds', 'catnipmouse', 'jingleball', 'socks'],
    tip: 'Poppy joins the midnight hunt! Match her catnip mice & jingle balls.',
    blockers: [
      { r: 3, c: 2, kind: 'putty', hp: 1 },
      { r: 3, c: 4, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 14,
    name: 'Shy Huntress',
    room: 'dresser',
    poppy: true,
    moves: 11,
    dbGoal: 80,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'keys', 'catnipmouse', 'jingleball', 'plasticbag'],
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
    name: 'Jingle Ball Chaos',
    room: 'desk',
    poppy: true,
    moves: 11,
    dbGoal: 95,
    goalBlocker: { kind: 'putty', label: 'Putty', icon: '🟢' },
    items: ['keys', 'catnipmouse', 'jingleball', 'coffeepens', 'remote'],
    tip: 'Goal: Clear all puttied items! Poppy bats jingle balls everywhere.',
    blockers: [
      { r: 3, c: 1, kind: 'putty', hp: 1 },
      { r: 3, c: 3, kind: 'putty', hp: 1 },
      { r: 3, c: 5, kind: 'putty', hp: 1 },
      { r: 4, c: 2, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 16,
    name: 'Hamper Ambush',
    room: 'dresser',
    poppy: true,
    moves: 12,
    dbGoal: 105,
    goalBlocker: { kind: 'cardboard', label: 'Boxes', icon: '📦' },
    items: ['glasses', 'keys', 'catnipmouse', 'jingleball', 'socks', 'plasticbag'],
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
    name: 'Double Trouble',
    room: 'nightstand',
    poppy: true,
    moves: 12,
    dbGoal: 120,
    goalBlocker: { kind: 'padded', label: 'Pads', icon: '🛡️' },
    items: ['keys', 'catnipmouse', 'jingleball', 'coffeepens', 'earbuds', 'glasses'],
    tip: 'Goal: Clear all padded items! Riker & Poppy team up for big clatter.',
    blockers: [
      { r: 3, c: 1, kind: 'padded', hp: 2 },
      { r: 3, c: 3, kind: 'padded', hp: 2 },
      { r: 3, c: 5, kind: 'padded', hp: 2 },
      { r: 4, c: 2, kind: 'tape', hp: 1 },
      { r: 4, c: 4, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 18,
    name: 'Two-Cat Symphony',
    room: 'nightstand',
    poppy: true,
    moves: 12,
    dbGoal: 135,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['keys', 'catnipmouse', 'jingleball', 'coffeepens', 'plasticbag', 'remote'],
    tip: 'Final Poppy Night: Clear all taped items & unleash maximum chaos!',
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
  }
];
