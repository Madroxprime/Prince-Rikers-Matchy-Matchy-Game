import { ITEMS, ITEM_KEYS } from './items.js';

export const ROWS = 8;
export const COLS = 7;

export function createCell(type, blocker = null) {
  return {
    type, // item key or null if cardboard
    booster: null, // 'row' | 'col' | 'bomb' | 'yowl'
    blocker, // null | { kind: 'putty' | 'tape' | 'cardboard' | 'padded', hp: number }
    fallRows: 0
  };
}

export function countBlockers(board, kind) {
  let count = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c]?.blocker?.kind === kind) count++;
    }
  }
  return count;
}

function randomItem(allowedTypes = ITEM_KEYS) {
  return allowedTypes[Math.floor(Math.random() * allowedTypes.length)];
}

export function createBoard(levelConfig) {
  const allowed = levelConfig.items || ITEM_KEYS;
  const board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));

  // Place blockers from level layout
  const blockerMap = new Map();
  if (levelConfig.blockers) {
    for (const b of levelConfig.blockers) {
      blockerMap.set(`${b.r},${b.c}`, { kind: b.kind, hp: b.hp ?? (b.kind === 'cardboard' || b.kind === 'padded' ? 2 : 1) });
    }
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const blocker = blockerMap.get(`${r},${c}`) || null;
      if (blocker && blocker.kind === 'cardboard') {
        board[r][c] = createCell(null, { ...blocker });
        continue;
      }

      // Avoid initial 3-in-a-row
      let choice;
      let guard = 0;
      do {
        choice = randomItem(allowed);
        guard++;
      } while (
        guard < 20 &&
        ((c >= 2 && board[r][c - 1]?.type === choice && board[r][c - 2]?.type === choice) ||
          (r >= 2 && board[r - 1][c]?.type === choice && board[r - 2][c]?.type === choice))
      );
      board[r][c] = createCell(choice, blocker ? { ...blocker } : null);
    }
  }

  if (!findHintMove(board)) {
    shuffleBoard(board, allowed);
  }
  return board;
}

export function isSwappable(cell) {
  if (!cell || !cell.type) return false;
  if (cell.blocker && (cell.blocker.kind === 'tape' || cell.blocker.kind === 'cardboard')) {
    return false;
  }
  return true;
}

export function areAdjacent(a, b) {
  return Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
}

export function findMatches(board) {
  const horiz = [];
  const vert = [];

  for (let r = 0; r < ROWS; r++) {
    let c = 0;
    while (c < COLS) {
      const t = board[r][c]?.type;
      if (!t) { c++; continue; }
      let end = c + 1;
      while (end < COLS && board[r][end]?.type === t) end++;
      if (end - c >= 3) {
        const cells = [];
        for (let k = c; k < end; k++) cells.push({ r, c: k });
        horiz.push({ type: t, cells, dir: 'h' });
      }
      c = end;
    }
  }

  for (let c = 0; c < COLS; c++) {
    let r = 0;
    while (r < ROWS) {
      const t = board[r][c]?.type;
      if (!t) { r++; continue; }
      let end = r + 1;
      while (end < ROWS && board[end][c]?.type === t) end++;
      if (end - r >= 3) {
        const cells = [];
        for (let k = r; k < end; k++) cells.push({ r: k, c });
        vert.push({ type: t, cells, dir: 'v' });
      }
      r = end;
    }
  }

  // Merge intersecting horizontal and vertical runs of the same type into match groups
  const allRuns = [...horiz, ...vert];
  const visited = new Set();
  const groups = [];

  for (let i = 0; i < allRuns.length; i++) {
    if (visited.has(i)) continue;
    const queue = [i];
    visited.add(i);
    const cellMap = new Map();
    let hasH = false;
    let hasV = false;
    let maxRunLen = 0;
    const type = allRuns[i].type;

    while (queue.length > 0) {
      const idx = queue.shift();
      const run = allRuns[idx];
      if (run.dir === 'h') hasH = true;
      if (run.dir === 'v') hasV = true;
      if (run.cells.length > maxRunLen) maxRunLen = run.cells.length;

      for (const p of run.cells) {
        cellMap.set(`${p.r},${p.c}`, p);
      }

      for (let j = 0; j < allRuns.length; j++) {
        if (visited.has(j) || allRuns[j].type !== type) continue;
        const overlaps = allRuns[j].cells.some(p => cellMap.has(`${p.r},${p.c}`));
        if (overlaps) {
          visited.add(j);
          queue.push(j);
        }
      }
    }

    let spawnBooster = null;
    if (maxRunLen >= 5) {
      spawnBooster = 'yowl';
    } else if (hasH && hasV) {
      spawnBooster = 'bomb';
    } else if (maxRunLen === 4) {
      spawnBooster = hasH ? 'col' : 'row';
    }

    groups.push({
      type,
      cells: Array.from(cellMap.values()),
      spawnBooster
    });
  }

  return groups;
}

export function findHintMove(board) {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const a = { r, c };
      if (!isSwappable(board[r][c])) continue;
      const neighbors = [{ r, c: c + 1 }, { r: r + 1, c }];
      for (const b of neighbors) {
        if (b.r >= ROWS || b.c >= COLS || !isSwappable(board[b.r][b.c])) continue;
        if (board[a.r][a.c].booster && board[b.r][b.c].booster) return [a, b];
        if (board[a.r][a.c].booster === 'yowl' || board[b.r][b.c].booster === 'yowl') return [a, b];
        swapRaw(board, a, b);
        const matches = findMatches(board);
        swapRaw(board, a, b);
        if (matches.length > 0) return [a, b];
      }
    }
  }
  return null;
}

export function hasBottomMove(board) {
  const startRow = ROWS - 3;
  for (let r = startRow; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const a = { r, c };
      if (!isSwappable(board[r][c])) continue;
      const neighbors = [{ r, c: c + 1 }, { r: r + 1, c }, { r: r - 1, c }];
      for (const b of neighbors) {
        if (b.r < 0 || b.r >= ROWS || b.c >= COLS || !isSwappable(board[b.r][b.c])) continue;
        if (board[a.r][a.c].booster && board[b.r][b.c].booster) return true;
        if (board[a.r][a.c].booster === 'yowl' || board[b.r][b.c].booster === 'yowl') return true;
        swapRaw(board, a, b);
        const matches = findMatches(board);
        swapRaw(board, a, b);
        if (matches.length > 0) return true;
      }
    }
  }
  return false;
}

export function stirBottomRows(board, allowedTypes = ITEM_KEYS) {
  const coords = [];
  const types = [];
  for (let r = ROWS - 3; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (isSwappable(board[r][c])) {
        coords.push({ r, c });
        types.push(board[r][c].type);
      }
    }
  }
  if (coords.length < 4) return false;

  for (let attempt = 0; attempt < 20; attempt++) {
    for (let i = types.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [types[i], types[j]] = [types[j], types[i]];
    }
    coords.forEach((pos, idx) => {
      board[pos.r][pos.c].type = types[idx];
    });
    if (findMatches(board).length === 0 && hasBottomMove(board)) return true;
  }
  return shuffleBoard(board, allowedTypes);
}

export function shuffleBoard(board, allowedTypes = ITEM_KEYS) {
  const coords = [];
  const types = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (isSwappable(board[r][c])) {
        coords.push({ r, c });
        types.push(board[r][c].type);
      }
    }
  }
  for (let attempt = 0; attempt < 25; attempt++) {
    for (let i = types.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [types[i], types[j]] = [types[j], types[i]];
    }
    coords.forEach((pos, idx) => {
      board[pos.r][pos.c].type = types[idx];
    });
    if (findMatches(board).length === 0 && findHintMove(board)) return true;
  }
  // Fallback: re-randomize types
  coords.forEach(pos => {
    board[pos.r][pos.c].type = randomItem(allowedTypes);
  });
  return true;
}

export function swapRaw(board, a, b) {
  const tmp = board[a.r][a.c];
  board[a.r][a.c] = board[b.r][b.c];
  board[b.r][b.c] = tmp;
}

/**
 * Resolves a single step of matches + booster activations.
 * Returns { clearedCount, dbGained, events, hasMore }
 */
export function resolveStep(board, groups, pivotPos = null, allowedTypes = ITEM_KEYS) {
  const toClear = new Map();
  const boosterSpawns = [];
  const toySpecials = [];

  for (const g of groups) {
    let spawnAt = null;
    if (g.spawnBooster) {
      spawnAt =
        pivotPos && g.cells.some(p => p.r === pivotPos.r && p.c === pivotPos.c)
          ? pivotPos
          : g.cells[Math.floor(g.cells.length / 2)];
      boosterSpawns.push({ r: spawnAt.r, c: spawnAt.c, type: g.type, booster: g.spawnBooster });
    }
    for (const p of g.cells) {
      toClear.set(`${p.r},${p.c}`, p);
    }

    // Poppy's 4 collectible toys each act as a mini-special that helps stir the board!
    const anchor = g.cells[0];
    if (g.type === 'spring') {
      // Boings to 1 random tile in the bottom half of the board
      const rr = Math.floor(ROWS / 2) + Math.floor(Math.random() * Math.ceil(ROWS / 2));
      const cc = Math.floor(Math.random() * COLS);
      if (board[rr]?.[cc] && !toClear.has(`${rr},${cc}`)) {
        toClear.set(`${rr},${cc}`, { r: rr, c: cc });
        toySpecials.push({ from: anchor, to: { r: rr, c: cc }, groupCells: g.cells, kind: 'spring', label: 'BOING!' });
      }
    } else if (g.type === 'catnipmouse') {
      // Pounces 1 adjacent neighbor (prefers downward to nibble & stir lower rows)
      for (const [dr, dc] of [[1, 0], [0, -1], [0, 1], [-1, 0]]) {
        const nr = anchor.r + dr;
        const nc = anchor.c + dc;
        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !toClear.has(`${nr},${nc}`) && board[nr][nc]) {
          toClear.set(`${nr},${nc}`, { r: nr, c: nc });
          toySpecials.push({ from: anchor, to: { r: nr, c: nc }, groupCells: g.cells, kind: 'catnipmouse', label: 'POUNCE!' });
          break;
        }
      }
    } else if (g.type === 'tennisball') {
      // Rolls and hits 1 extra tile in the same row
      for (let cc = 0; cc < COLS; cc++) {
        if (!toClear.has(`${anchor.r},${cc}`) && board[anchor.r][cc]) {
          toClear.set(`${anchor.r},${cc}`, { r: anchor.r, c: cc });
          toySpecials.push({ from: anchor, to: { r: anchor.r, c: cc }, groupCells: g.cells, kind: 'tennisball', label: 'ROLL!' });
          break;
        }
      }
    } else if (g.type === 'rainbowribbon') {
      // Swishes down to hit the lowest available tile in the same column
      for (let rr = ROWS - 1; rr >= 0; rr--) {
        if (!toClear.has(`${rr},${anchor.c}`) && board[rr][anchor.c]) {
          toClear.set(`${rr},${anchor.c}`, { r: rr, c: anchor.c });
          toySpecials.push({ from: anchor, to: { r: rr, c: anchor.c }, groupCells: g.cells, kind: 'rainbowribbon', label: 'SWISH!' });
          break;
        }
      }
    }
  }

  return executeClears(board, Array.from(toClear.values()), boosterSpawns, allowedTypes, toySpecials);
}

export function findFirstBooster(board) {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c]?.booster) return { r, c };
    }
  }
  return null;
}

export function activateSingleBooster(board, pos, allowedTypes = ITEM_KEYS) {
  return executeClears(board, [pos], [], allowedTypes);
}

export function activateBoosterSwap(board, a, b, allowedTypes = ITEM_KEYS) {
  const cellA = board[a.r][a.c];
  const cellB = board[b.r][b.c];
  const targets = new Map();

  const addCell = (r, c) => {
    if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
      targets.set(`${r},${c}`, { r, c });
    }
  };

  if (cellA.booster === 'yowl' || cellB.booster === 'yowl') {
    const targetType = cellA.booster === 'yowl' ? cellB.type : cellA.type;
    addCell(a.r, a.c);
    addCell(b.r, b.c);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (board[r][c]?.type === targetType) addCell(r, c);
      }
    }
  } else if (cellA.booster && cellB.booster) {
    // Combo! Clear row + col + 3x3 around b
    for (let c = 0; c < COLS; c++) addCell(b.r, c);
    for (let r = 0; r < ROWS; r++) addCell(r, b.c);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) addCell(b.r + dr, b.c + dc);
    }
  }

  return executeClears(board, Array.from(targets.values()), [], allowedTypes);
}

function executeClears(board, initialTargets, boosterSpawns, allowedTypes, toySpecials = []) {
  const clearedMap = new Map();
  const queue = [...initialTargets];
  const adjacentDamage = new Set();
  const triggeredBoosters = [];

  while (queue.length > 0) {
    const { r, c } = queue.shift();
    const key = `${r},${c}`;
    if (clearedMap.has(key)) continue;
    const cell = board[r][c];
    if (!cell) continue;

    clearedMap.set(key, { r, c, type: cell.type });

    // Record neighbors for tape / cardboard splash damage
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        adjacentDamage.add(`${nr},${nc}`);
      }
    }

    // Chain-trigger any booster on this tile
    if (cell.booster) {
      triggeredBoosters.push({ r, c, booster: cell.booster, type: cell.type });
    }
    if (cell.booster === 'row') {
      for (let cc = 0; cc < COLS; cc++) queue.push({ r, c: cc });
    } else if (cell.booster === 'col') {
      for (let rr = 0; rr < ROWS; rr++) queue.push({ r: rr, c });
    } else if (cell.booster === 'bomb') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (r + dr >= 0 && r + dr < ROWS && c + dc >= 0 && c + dc < COLS) {
            queue.push({ r: r + dr, c: c + dc });
          }
        }
      }
    } else if (cell.booster === 'yowl') {
      const t = cell.type;
      for (let rr = 0; rr < ROWS; rr++) {
        for (let cc = 0; cc < COLS; cc++) {
          if (board[rr][cc]?.type === t) queue.push({ r: rr, c: cc });
        }
      }
    }
  }

  let dbGained = 0;
  const itemCounts = {};

  // Apply clears & direct blocker hits
  for (const { r, c, type } of clearedMap.values()) {
    const cell = board[r][c];
    if (!cell) continue;

    if (cell.blocker) {
      cell.blocker.hp -= 1;
      if (cell.blocker.hp <= 0) {
        cell.blocker = null;
      }
      // Padded items make half noise until padding is gone
      if (cell.blocker && cell.blocker.kind === 'padded') {
        dbGained += 2;
        continue;
      }
    }

    if (type && ITEMS[type]) {
      dbGained += ITEMS[type].db;
      itemCounts[type] = (itemCounts[type] || 0) + 1;
    }

    board[r][c] = null;
  }

  // Apply splash damage to adjacent cardboard & tape
  for (const key of adjacentDamage) {
    if (clearedMap.has(key)) continue;
    const [r, c] = key.split(',').map(Number);
    const cell = board[r][c];
    if (cell && cell.blocker && (cell.blocker.kind === 'cardboard' || cell.blocker.kind === 'tape')) {
      cell.blocker.hp -= 1;
      if (cell.blocker.hp <= 0) {
        if (cell.blocker.kind === 'cardboard') {
          board[r][c] = null;
          dbGained += 5;
        } else {
          cell.blocker = null;
          dbGained += 3;
        }
      }
    }
  }

  // Respawn newly earned boosters
  for (const sp of boosterSpawns) {
    board[sp.r][sp.c] = createCell(sp.type, null);
    board[sp.r][sp.c].booster = sp.booster;
  }

  // Clear previous fallRows
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c]) board[r][c].fallRows = 0;
    }
  }

  // Apply gravity per column and track fallRows for smooth visual drop
  for (let c = 0; c < COLS; c++) {
    let writeR = ROWS - 1;
    for (let r = ROWS - 1; r >= 0; r--) {
      const cell = board[r][c];
      if (cell && cell.blocker?.kind === 'cardboard') {
        writeR = r - 1;
        continue;
      }
      if (cell !== null) {
        if (writeR !== r) {
          cell.fallRows = writeR - r;
          board[writeR][c] = cell;
          board[r][c] = null;
        }
        writeR--;
        while (writeR >= 0 && board[writeR][c]?.blocker?.kind === 'cardboard') {
          writeR--;
        }
      }
    }
    // Fill remaining empty slots above
    let spawnCount = 0;
    for (let r = 0; r <= writeR; r++) {
      if (board[r][c] === null) spawnCount++;
    }
    for (let r = writeR; r >= 0; r--) {
      if (board[r][c] === null) {
        const spawned = createCell(randomItem(allowedTypes), null);
        spawned.fallRows = Math.max(1, spawnCount);
        board[r][c] = spawned;
      }
    }
  }

  // Pick dominant item for Riker's clatter event
  let dominantItem = 'coffeepens';
  let bestCount = -1;
  for (const [k, v] of Object.entries(itemCounts)) {
    if (v > bestCount) {
      bestCount = v;
      dominantItem = k;
    }
  }

  return {
    clearedCells: Array.from(clearedMap.values()),
    triggeredBoosters,
    toySpecials,
    dbGained,
    dominantItem
  };
}
