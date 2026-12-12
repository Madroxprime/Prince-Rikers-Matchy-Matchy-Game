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
    name: 'Bonus: Plastic Spring',
    room: 'dresser',
    bonus: true,
    unlockToy: 'spring',
    goalToyMatches: { kind: 'spring', count: 2, label: 'Springs', icon: '🌀' },
    moves: 8,
    dbGoal: 55,
    items: ['spring', 'glasses', 'earbuds', 'remote', 'socks'],
    tip: 'Bonus: Match Plastic Springs 2× to see them boing & unlock them!',
    blockers: []
  },
  {
    id: 5,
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
    id: 6,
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
    id: 7,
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
    id: 8,
    name: 'Bonus: Mousey Toy',
    room: 'nightstand',
    bonus: true,
    unlockToy: 'catnipmouse',
    goalToyMatches: { kind: 'catnipmouse', count: 2, label: 'Mousey', icon: '🐭' },
    moves: 9,
    dbGoal: 75,
    items: ['catnipmouse', 'glasses', 'coffeepens', 'socks', 'plasticbag'],
    tip: 'Bonus: Match Mousey Toys 2× to pounce neighbors & unlock them!',
    blockers: [
      { r: 4, c: 2, kind: 'putty', hp: 1 },
      { r: 4, c: 4, kind: 'putty', hp: 1 }
    ]
  },
  {
    id: 9,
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
    id: 10,
    name: 'Nightstand Raid',
    room: 'nightstand',
    moves: 11,
    dbGoal: 95,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'earbuds', 'remote', 'coffeepens', 'plasticbag'],
    tip: 'Goal: Clear all taped items! Pens in coffee cups are 6 dB each!',
    blockers: [
      { r: 2, c: 2, kind: 'tape', hp: 1 },
      { r: 2, c: 4, kind: 'tape', hp: 1 },
      { r: 4, c: 1, kind: 'cardboard', hp: 2 },
      { r: 4, c: 5, kind: 'cardboard', hp: 2 },
      { r: 5, c: 3, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 11,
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
    id: 12,
    name: 'Bonus: Tennis Ball',
    room: 'desk',
    bonus: true,
    unlockToy: 'tennisball',
    goalToyMatches: { kind: 'tennisball', count: 2, label: 'Tennis', icon: '🎾' },
    moves: 10,
    dbGoal: 95,
    items: ['tennisball', 'glasses', 'coffeepens', 'remote', 'plasticbag'],
    tip: 'Bonus: Match Tennis Balls 2× to roll across rows & unlock them!',
    blockers: [
      { r: 3, c: 2, kind: 'tape', hp: 1 },
      { r: 3, c: 4, kind: 'tape', hp: 1 }
    ]
  },
  {
    id: 13,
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
    id: 14,
    name: 'Deep Sleep Mode',
    room: 'dresser',
    moves: 12,
    dbGoal: 120,
    goalBlocker: { kind: 'tape', label: 'Tape', icon: '🩹' },
    items: ['glasses', 'earbuds', 'remote', 'coffeepens', 'plasticbag', 'socks'],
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
    id: 15,
    name: 'Maximum Cat-Proofing',
    room: 'nightstand',
    moves: 12,
    dbGoal: 130,
    goalBlocker: { kind: 'putty', label: 'Putty', icon: '🟢' },
    items: ['glasses', 'socks', 'coffeepens', 'plasticbag', 'remote', 'earbuds'],
    tip: 'Riker Boss: Clear all puttied items and bring maximum clatter!',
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
    id: 16,
    name: 'Bonus: Rainbow Ribbon',
    room: 'nightstand',
    bonus: true,
    unlockToy: 'rainbowribbon',
    goalToyMatches: { kind: 'rainbowribbon', count: 2, label: 'Ribbon', icon: '🎀' },
    moves: 11,
    dbGoal: 120,
    items: ['rainbowribbon', 'glasses', 'socks', 'coffeepens', 'plasticbag'],
    tip: 'Bonus: Match Rainbow Ribbons 2× to whip down columns & unlock them!',
    blockers: [
      { r: 3, c: 2, kind: 'padded', hp: 2 },
      { r: 3, c: 4, kind: 'padded', hp: 2 }
    ]
  }
];
