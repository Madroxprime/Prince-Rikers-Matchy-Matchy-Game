import { ITEMS } from './items.js';
import { LEVELS } from './levels.js';
import { UNLOCKABLES } from './unlockables.js';
import { RoomStage, renderHomeHero } from './roomStage.js';
import {
  ROWS,
  COLS,
  createBoard,
  countBlockers,
  isSwappable,
  areAdjacent,
  findMatches,
  findFirstBooster,
  findHintMove,
  hasBottomMove,
  stirBottomRows,
  shuffleBoard,
  swapRaw,
  resolveStep,
  activateSingleBooster,
  activateBoosterSwap
} from './match3.js';

const STORAGE_KEY = 'prince_riker_progress_v1';
const STATS_KEY = 'prince_riker_stats_v1';

// State
let progress = loadProgress();
let currentLevel = LEVELS[0];
let currentLevelItems = [];
let board = [];
let movesLeft = 0;
let dbCurrent = 0;
let dbRevealed = false;
let initialGoalBlockers = 0;
let toyMatchesCount = 0;
let clatterLog = [];
let selected = null;
let isBusy = false;
let hintTimer = null;
let hintCells = [];
let pointerStart = null;

// DOM
const screenHome = document.getElementById('screen-home');
const screenGame = document.getElementById('screen-game');
const homeHero = document.getElementById('home-hero');
const levelGrid = document.getElementById('level-grid');
const totalStarsEl = document.getElementById('total-stars');
const btnPlayNext = document.getElementById('btn-play-next');
const btnToysHome = document.getElementById('btn-toys-home');
const btnClosetHome = document.getElementById('btn-closet-home');
const btnStatsHome = document.getElementById('btn-stats-home');
const btnBack = document.getElementById('btn-back');

const hudTitle = document.getElementById('hud-level-title');
const hudDbText = document.getElementById('hud-db-text');
const hudBlockerGoal = document.getElementById('hud-blocker-goal');
const hudBar = document.getElementById('hud-clatter-bar');
const hudMoves = document.getElementById('hud-moves');
const tipBar = document.getElementById('level-tip-bar');
const thoughtBubbleWrap = document.getElementById('thought-bubble-wrap');
const boardEl = document.getElementById('game-board');
const roomStageEl = document.getElementById('room-stage');
const roomStage = new RoomStage(roomStageEl);

const modalOverlay = document.getElementById('modal-overlay');
const modalEmoji = document.getElementById('modal-emoji');
const modalTitle = document.getElementById('modal-title');
const modalStars = document.getElementById('modal-stars');
const modalMsg = document.getElementById('modal-message');
const modalBtnPrimary = document.getElementById('modal-btn-primary');
const modalBtnSecondary = document.getElementById('modal-btn-secondary');

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { unlocked: 1, stars: {}, accessory: 'none', foundToys: [], disabledToys: [], ...parsed };
    }
  } catch { }
  return { unlocked: 1, stars: {}, accessory: 'none', foundToys: [], disabledToys: [] };
}

function buildLevelItems(baseItems) {
  const disabled = new Set(progress.disabledToys || []);
  const activeFound = (progress.foundToys || []).filter(t => !disabled.has(t));
  if (activeFound.length === 0) return baseItems;
  // Prioritize enabled special toys alongside classic items (up to 6 types so matches stay snappy)
  return Array.from(new Set([...activeFound, ...baseItems])).slice(0, 6);
}

function getTotalStars() {
  return Object.values(progress.stars).reduce((sum, s) => sum + s, 0);
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function loadStats() {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch { }
  return [];
}

function recordPlayStat(won, stars) {
  const stats = loadStats();
  stats.push({
    night: currentLevel.id,
    won,
    stars,
    db: dbCurrent,
    goalDb: currentLevel.dbGoal,
    movesUsed: currentLevel.moves - movesLeft,
    totalMoves: currentLevel.moves,
    at: new Date().toISOString()
  });
  // Keep last 200 runs
  if (stats.length > 200) stats.splice(0, stats.length - 200);
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

const SPECIAL_TOYS = [
  { id: 'spring', name: 'Plastic Spring', icon: '🌀', night: 4, desc: 'Boings to bottom half' },
  { id: 'catnipmouse', name: 'Mousey Toy', icon: '🐭', night: 8, desc: 'Pounces 1 neighbor' },
  { id: 'tennisball', name: 'Tennis Ball', icon: '🎾', night: 12, desc: 'Rolls across row' },
  { id: 'rainbowribbon', name: 'Rainbow Ribbon', icon: '🎀', night: 16, desc: 'Whips down column' }
];

function showToysModal() {
  const found = new Set(progress.foundToys || []);
  const disabled = new Set(progress.disabledToys || []);

  modalEmoji.textContent = '🎁';
  modalTitle.textContent = 'Special Toys';
  modalStars.textContent = 'Toggle unlocked tiles on/off';

  const grid = document.createElement('div');
  grid.className = 'closet-grid';
  for (const toy of SPECIAL_TOYS) {
    const unlocked = found.has(toy.id);
    const enabled = unlocked && !disabled.has(toy.id);
    const btn = document.createElement('button');
    btn.className = `closet-item${enabled ? ' equipped' : ''}${unlocked ? '' : ' locked'}`;
    btn.disabled = !unlocked;
    btn.innerHTML = `
      <div style="font-size:20px">${toy.icon}</div>
      <div>${toy.name}</div>
      <span>${unlocked ? (enabled ? 'ON • ' + toy.desc : 'OFF • Tap to enable') : `🔒 Night ${toy.night}`}</span>
    `;
    if (unlocked) {
      btn.onclick = () => {
        if (!progress.disabledToys) progress.disabledToys = [];
        if (disabled.has(toy.id)) {
          progress.disabledToys = progress.disabledToys.filter(t => t !== toy.id);
        } else {
          progress.disabledToys.push(toy.id);
        }
        saveProgress();
        showToysModal();
      };
    }
    grid.appendChild(btn);
  }

  modalMsg.style.whiteSpace = '';
  modalMsg.innerHTML = '';
  modalMsg.appendChild(grid);
  modalBtnPrimary.textContent = 'Done';
  modalBtnPrimary.onclick = () => {
    modalMsg.innerHTML = '';
    modalOverlay.classList.add('hidden');
  };
  modalBtnSecondary.style.display = 'none';
  modalOverlay.classList.remove('hidden');
}

function showClosetModal() {
  const totalStars = getTotalStars();
  modalEmoji.textContent = '👑';
  modalTitle.textContent = "Riker's Closet";
  modalStars.textContent = `★ ${totalStars} Stars Earned`;

  const grid = document.createElement('div');
  grid.className = 'closet-grid';
  for (const item of UNLOCKABLES) {
    const unlocked = totalStars >= item.stars;
    const equipped = (progress.accessory || 'none') === item.id;
    const btn = document.createElement('button');
    btn.className = `closet-item${equipped ? ' equipped' : ''}${unlocked ? '' : ' locked'}`;
    btn.disabled = !unlocked;
    btn.innerHTML = `
      <div style="font-size:20px">${item.icon}</div>
      <div>${item.name}</div>
      <span>${unlocked ? (equipped ? 'Equipped' : 'Tap to wear') : `🔒 ${item.stars} ★`}</span>
    `;
    if (unlocked) {
      btn.onclick = () => {
        progress.accessory = item.id;
        saveProgress();
        renderHomeHero(homeHero, progress.accessory);
        showClosetModal();
      };
    }
    grid.appendChild(btn);
  }

  modalMsg.style.whiteSpace = '';
  modalMsg.innerHTML = '';
  modalMsg.appendChild(grid);
  modalBtnPrimary.textContent = 'Done';
  modalBtnPrimary.onclick = () => {
    modalMsg.innerHTML = '';
    modalOverlay.classList.add('hidden');
  };
  modalBtnSecondary.style.display = 'none';
  modalOverlay.classList.remove('hidden');
}

function showStatsModal() {
  modalBtnSecondary.style.display = '';
  const stats = loadStats();
  modalEmoji.textContent = '📊';
  modalTitle.textContent = 'Play Stats';
  modalStars.textContent = `${stats.length} Runs Recorded`;

  if (stats.length === 0) {
    modalMsg.textContent = 'No completed nights yet. Play a night to log moves & dB scores!';
  } else {
    const recent = stats.slice(-6).reverse().map(s =>
      `N${s.night}: ${s.stars}★ • ${s.db} dB (${s.movesUsed}/${s.totalMoves} moves)`
    ).join('\n');
    modalMsg.style.whiteSpace = 'pre-line';
    modalMsg.textContent = recent;
  }

  modalBtnPrimary.textContent = 'Copy All Stats (CSV)';
  modalBtnPrimary.onclick = async () => {
    const header = 'night,won,stars,db,goalDb,movesUsed,totalMoves,at';
    const rows = stats.map(s => `${s.night},${s.won},${s.stars},${s.db},${s.goalDb},${s.movesUsed},${s.totalMoves},${s.at}`);
    const csv = [header, ...rows].join('\n');
    try {
      await navigator.clipboard.writeText(csv);
      modalBtnPrimary.textContent = 'Copied!';
    } catch {
      modalBtnPrimary.textContent = 'Copy Failed';
    }
  };
  modalBtnSecondary.textContent = 'Close';
  modalBtnSecondary.onclick = () => {
    modalMsg.style.whiteSpace = '';
    modalBtnSecondary.textContent = 'Level Map';
    modalOverlay.classList.add('hidden');
  };
  modalOverlay.classList.remove('hidden');
}

function showHome() {
  clearHint();
  roomStage.stopPacing();
  screenGame.classList.remove('active');
  screenHome.classList.add('active');
  renderHome();
}

function renderHome() {
  renderHomeHero(homeHero, progress.accessory || 'none');
  let totalStars = 0;
  levelGrid.innerHTML = '';

  for (const lvl of LEVELS) {
    const unlocked = true; // All nights open for easy play & testing
    const stars = progress.stars[lvl.id] || 0;
    totalStars += stars;

    const btn = document.createElement('button');
    btn.className = `level-card${lvl.id === progress.unlocked ? ' current' : ''}`;
    btn.innerHTML = `
      <span class="level-num">Night ${lvl.id}${lvl.bonus ? ' 🎁' : ''}</span>
      <span class="level-name">${lvl.name}</span>
      <span class="level-stars">${'★'.repeat(stars) + '☆'.repeat(3 - stars)}</span>
    `;
    btn.addEventListener('click', () => startLevel(lvl.id));
    levelGrid.appendChild(btn);
  }

  totalStarsEl.textContent = `★ ${totalStars} / ${LEVELS.length * 3}`;
  const nextId = Math.min(progress.unlocked, LEVELS.length);
  btnPlayNext.textContent = `Play Night ${nextId}`;
  btnPlayNext.onclick = () => startLevel(nextId);
}

async function startLevel(levelId) {
  currentLevel = LEVELS.find(l => l.id === levelId) || LEVELS[0];

  screenHome.classList.remove('active');
  screenGame.classList.add('active');
  modalOverlay.classList.add('hidden');
  hudTitle.textContent = `Night ${currentLevel.id}: ${currentLevel.name}`;
  tipBar.textContent = currentLevel.tip;

  tipBar.style.display = '';
  thoughtBubbleWrap.style.display = '';
  roomStageEl.style.display = '';

  currentLevelItems = buildLevelItems(currentLevel.items);
  board = createBoard({ ...currentLevel, items: currentLevelItems });
  movesLeft = currentLevel.moves;
  dbCurrent = 0;
  dbRevealed = false;
  initialGoalBlockers = currentLevel.goalBlocker
    ? countBlockers(board, currentLevel.goalBlocker.kind)
    : 0;
  toyMatchesCount = 0;
  clatterLog = [];
  selected = null;
  isBusy = true;

  // Prepare intro animation: room slides in at bottom, then thought bubble pops out of Riker's head
  thoughtBubbleWrap.classList.remove('playing-out');
  thoughtBubbleWrap.classList.add('intro-hidden');
  roomStageEl.classList.add('intro-hidden');

  roomStage.reset(Boolean(currentLevel.bonus), progress.accessory || 'none');

  updateHUD();
  renderBoard();

  // Trigger slide-in of bottom room scene
  await wait(40);
  roomStageEl.classList.remove('intro-hidden');
  await wait(420);

  // Pop thought bubble up out of Riker's head
  thoughtBubbleWrap.classList.remove('intro-hidden');
  await wait(380);

  roomStage.startPacing();
  isBusy = false;
  scheduleHint();
}

function updateHUD() {
  if (dbRevealed) {
    hudDbText.textContent = `🔊 ${dbCurrent} / ${currentLevel.dbGoal} dB`;
    const maxForBar = Math.round(currentLevel.dbGoal * 5.2);
    const pct = Math.min(100, Math.round((dbCurrent / maxForBar) * 100));
    hudBar.style.width = `${pct}%`;
  } else {
    hudDbText.textContent = '🔊 Noise: ??? dB';
    const progressPct = Math.round(((currentLevel.moves - movesLeft) / currentLevel.moves) * 100);
    hudBar.style.width = `${progressPct}%`;
  }
  hudMoves.textContent = movesLeft;

  if (currentLevel.goalBlocker && initialGoalBlockers > 0) {
    const remaining = countBlockers(board, currentLevel.goalBlocker.kind);
    const cleared = initialGoalBlockers - remaining;
    hudBlockerGoal.style.display = 'inline-block';
    hudBlockerGoal.textContent = `${currentLevel.goalBlocker.icon} ${cleared}/${initialGoalBlockers}`;
    hudBlockerGoal.classList.toggle('done', remaining === 0);
  } else if (currentLevel.goalToyMatches) {
    const target = currentLevel.goalToyMatches.count;
    const shown = Math.min(target, toyMatchesCount);
    hudBlockerGoal.style.display = 'inline-block';
    hudBlockerGoal.textContent = `${currentLevel.goalToyMatches.icon} ${shown}/${target}`;
    hudBlockerGoal.classList.toggle('done', toyMatchesCount >= target);
  } else {
    hudBlockerGoal.style.display = 'none';
  }
}

function renderBoard(poppingSet = null, animateFall = false) {
  boardEl.innerHTML = '';
  const fallingEls = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = board[r][c];
      const cellEl = document.createElement('div');
      cellEl.className = 'board-cell';
      cellEl.dataset.r = r;
      cellEl.dataset.c = c;

      if (selected && selected.r === r && selected.c === c) {
        cellEl.classList.add('selected');
      }
      if (hintCells.some(h => h.r === r && h.c === c)) {
        cellEl.classList.add('hint');
      }

      if (cell) {
        if (cell.blocker?.kind === 'cardboard') {
          const box = document.createElement('div');
          box.className = 'blocker-cardboard';
          box.innerHTML = `📦<span>${cell.blocker.hp}</span>`;
          cellEl.appendChild(box);
        } else {
          if (cell.blocker?.kind === 'putty') {
            const putty = document.createElement('div');
            putty.className = 'blocker-putty';
            cellEl.appendChild(putty);
          }
          if (cell.blocker?.kind === 'padded') {
            const pad = document.createElement('div');
            pad.className = 'blocker-padded';
            cellEl.appendChild(pad);
          }

          if (cell.type && ITEMS[cell.type]) {
            const inner = document.createElement('div');
            inner.className = 'tile-inner';
            if (cell.booster) inner.classList.add(`booster-${cell.booster}`);
            if (poppingSet && poppingSet.has(`${r},${c}`)) inner.classList.add('popping');
            if (animateFall && cell.fallRows > 0) {
              inner.classList.add('falling-start');
              inner.style.setProperty('--fall-rows', String(cell.fallRows));
              fallingEls.push(inner);
              cell.fallRows = 0;
            }
            inner.innerHTML = ITEMS[cell.type].svg;

            if (cell.booster) {
              const badge = document.createElement('span');
              badge.className = 'booster-badge';
              badge.textContent =
                cell.booster === 'row' ? '↔' :
                  cell.booster === 'col' ? '↕' :
                    cell.booster === 'bomb' ? '💥' : '😺';
              inner.appendChild(badge);
            }
            cellEl.appendChild(inner);
          }

          if (cell.blocker?.kind === 'tape') {
            const tape = document.createElement('div');
            tape.className = 'blocker-tape';
            cellEl.appendChild(tape);
          }
        }
      }

      boardEl.appendChild(cellEl);
    }
  }

  if (fallingEls.length > 0) {
    requestAnimationFrame(() => {
      // Force layout before removing falling-start so CSS transition runs
      boardEl.getBoundingClientRect();
      for (const el of fallingEls) {
        el.classList.remove('falling-start');
      }
    });
  }
}

function getCellCoordsFromEvent(e) {
  const target = e.target.closest('.board-cell');
  if (!target) return null;
  return { r: Number(target.dataset.r), c: Number(target.dataset.c) };
}

boardEl.addEventListener('pointerdown', (e) => {
  if (isBusy) return;
  const pos = getCellCoordsFromEvent(e);
  if (!pos) return;
  pointerStart = { x: e.clientX, y: e.clientY, pos };
});

boardEl.addEventListener('pointermove', (e) => {
  if (isBusy || !pointerStart) return;
  const dx = e.clientX - pointerStart.x;
  const dy = e.clientY - pointerStart.y;
  const threshold = 22;
  if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

  const { r, c } = pointerStart.pos;
  let nr = r;
  let nc = c;
  if (Math.abs(dx) > Math.abs(dy)) {
    nc += dx > 0 ? 1 : -1;
  } else {
    nr += dy > 0 ? 1 : -1;
  }
  pointerStart = null;
  selected = null;

  if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
    attemptSwap({ r, c }, { r: nr, c: nc });
  }
});

boardEl.addEventListener('pointerup', (e) => {
  if (isBusy || !pointerStart) {
    pointerStart = null;
    return;
  }
  const pos = getCellCoordsFromEvent(e);
  pointerStart = null;
  if (!pos) return;

  if (!isSwappable(board[pos.r][pos.c])) {
    selected = null;
    renderBoard();
    return;
  }

  if (!selected) {
    selected = pos;
    renderBoard();
    return;
  }

  if (selected.r === pos.r && selected.c === pos.c) {
    selected = null;
    renderBoard();
    return;
  }

  if (areAdjacent(selected, pos)) {
    const first = selected;
    selected = null;
    attemptSwap(first, pos);
  } else {
    selected = pos;
    renderBoard();
  }
});

async function attemptSwap(a, b) {
  if (isBusy) return;
  if (!isSwappable(board[a.r][a.c]) || !isSwappable(board[b.r][b.c])) {
    renderBoard();
    return;
  }

  clearHint();
  isBusy = true;

  const cellA = board[a.r][a.c];
  const cellB = board[b.r][b.c];
  const isBoosterCombo = (cellA.booster && cellB.booster) || cellA.booster === 'yowl' || cellB.booster === 'yowl';

  swapRaw(board, a, b);
  renderBoard();
  await wait(140);

  if (isBoosterCombo) {
    movesLeft--;
    updateHUD();
    const res = activateBoosterSwap(board, a, b, currentLevelItems);
    await handleClearResult(res);
    await runCascades();
    await finishTurn();
    return;
  }

  const matches = findMatches(board);
  if (matches.length === 0) {
    swapRaw(board, a, b);
    renderBoard();
    isBusy = false;
    scheduleHint();
    return;
  }

  movesLeft--;
  updateHUD();
  await runCascades(b, matches);
  await finishTurn();
}

async function runCascades(pivot = null, initialMatches = null) {
  let matches = initialMatches || findMatches(board);
  while (matches.length > 0) {
    const res = resolveStep(board, matches, pivot, currentLevelItems);
    pivot = null;
    await handleClearResult(res);
    matches = findMatches(board);
  }
}

async function handleClearResult(res) {
  if (res.clearedCells.length === 0) return;

  // Telegraph any triggered special boosters before they detonate!
  if (res.triggeredBoosters && res.triggeredBoosters.length > 0) {
    if (navigator.vibrate) navigator.vibrate([18, 30, 25]);
    telegraphBoosters(res.triggeredBoosters, res.clearedCells);
    await wait(340);
  } else if (res.toySpecials && res.toySpecials.length > 0) {
    await animateToySpecials(res.toySpecials);
  }

  const popSet = new Set(res.clearedCells.map(p => `${p.r},${p.c}`));
  renderBoard(popSet);
  if (navigator.vibrate) navigator.vibrate(14);

  dbCurrent += res.dbGained;
  if (currentLevel.goalToyMatches && res.toySpecials) {
    toyMatchesCount += res.toySpecials.filter(ts => ts.kind === currentLevel.goalToyMatches.kind).length;
  }
  updateHUD();

  const item = ITEMS[res.dominantItem] || ITEMS.coffeepens;
  const word = item.words[Math.floor(Math.random() * item.words.length)];
  const boosters = res.triggeredBoosters || [];
  let special = null;
  if (boosters.some(b => b.booster === 'yowl')) special = 'yowl';
  else if (boosters.some(b => b.booster === 'bomb')) special = 'bomb';
  else if (boosters.length > 0) special = boosters[0].booster;

  clatterLog.push({ itemType: res.dominantItem, word, special });

  await wait(200);
  renderBoard(null, true);
  await wait(340);
}

function telegraphBoosters(boosters, clearedCells) {
  const getCellEl = (r, c) => boardEl.querySelector(`.board-cell[data-r="${r}"][data-c="${c}"]`);
  const clearedSet = new Set(clearedCells.map(p => `${p.r},${p.c}`));

  for (const b of boosters) {
    const origin = getCellEl(b.r, b.c);
    const inner = origin?.querySelector('.tile-inner');
    if (inner) inner.classList.add('booster-windup');

    if (b.booster === 'row') {
      for (let c = 0; c < COLS; c++) {
        getCellEl(b.r, c)?.classList.add('telegraph-line');
      }
    } else if (b.booster === 'col') {
      for (let r = 0; r < ROWS; r++) {
        getCellEl(r, b.c)?.classList.add('telegraph-line');
      }
    } else if (b.booster === 'bomb') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          getCellEl(b.r + dr, b.c + dc)?.classList.add('telegraph-bomb');
        }
      }
    } else if (b.booster === 'yowl') {
      for (const key of clearedSet) {
        const [rr, cc] = key.split(',').map(Number);
        getCellEl(rr, cc)?.classList.add('telegraph-yowl');
      }
    }
  }
}

async function animateToySpecials(toySpecials) {
  const getCellEl = (r, c) => boardEl.querySelector(`.board-cell[data-r="${r}"][data-c="${c}"]`);

  // Beat 1: Collapse matched toy tiles into one anchor tile
  for (const ts of toySpecials) {
    const anchorEl = getCellEl(ts.from.r, ts.from.c);
    if (!anchorEl) continue;
    const anchorRect = anchorEl.getBoundingClientRect();
    for (const p of ts.groupCells || []) {
      if (p.r === ts.from.r && p.c === ts.from.c) continue;
      const cellEl = getCellEl(p.r, p.c);
      const inner = cellEl?.querySelector('.tile-inner');
      if (inner) {
        const r = cellEl.getBoundingClientRect();
        const dx = anchorRect.left - r.left;
        const dy = anchorRect.top - r.top;
        inner.style.transition = 'transform 0.16s ease-in, opacity 0.16s ease-in';
        inner.style.transform = `translate(${dx}px, ${dy}px) scale(0.75)`;
        inner.style.opacity = '0.3';
      }
    }
  }
  await wait(165);

  // Beat 2: Jump off the anchor tile and physically animate to the target tile
  const flyers = [];
  for (const ts of toySpecials) {
    const fromEl = getCellEl(ts.from.r, ts.from.c);
    const toEl = getCellEl(ts.to.r, ts.to.c);
    if (!fromEl || !toEl) continue;

    const fromInner = fromEl.querySelector('.tile-inner');
    if (fromInner) fromInner.style.opacity = '0';

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();
    const dx = toRect.left - fromRect.left;
    const dy = toRect.top - fromRect.top;

    const flyer = document.createElement('div');
    flyer.className = 'flying-toy';
    flyer.style.left = `${fromRect.left}px`;
    flyer.style.top = `${fromRect.top}px`;
    flyer.style.width = `${fromRect.width}px`;
    flyer.style.height = `${fromRect.height}px`;
    flyer.innerHTML = ITEMS[ts.kind]?.svg || '';
    document.body.appendChild(flyer);

    let keyframes;
    if (ts.kind === 'spring') {
      // High boing arc with a bounce!
      keyframes = [
        { transform: 'translate(0px, 0px) scale(1)' },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 42}px) scale(1.25) rotate(18deg)` },
        { transform: `translate(${dx * 0.7}px, ${dy * 0.7 - 18}px) scale(1.1) rotate(-14deg)` },
        { transform: `translate(${dx}px, ${dy}px) scale(1.2) rotate(10deg)` }
      ];
    } else if (ts.kind === 'tennisball') {
      // Rolling spin across the row
      keyframes = [
        { transform: 'translate(0px, 0px) rotate(0deg) scale(1)' },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 10}px) rotate(220deg) scale(1.15)` },
        { transform: `translate(${dx}px, ${dy}px) rotate(420deg) scale(1.15)` }
      ];
    } else {
      // Pounce / Swish arc
      keyframes = [
        { transform: 'translate(0px, 0px) scale(1)' },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 24}px) scale(1.2)` },
        { transform: `translate(${dx}px, ${dy}px) scale(1.15)` }
      ];
    }

    const anim = flyer.animate(keyframes, { duration: 320, easing: 'ease-in-out', fill: 'forwards' });
    flyers.push({ flyer, anim, toEl, dx, dy });
  }

  await Promise.all(flyers.map(f => f.anim.finished.catch(() => { })));

  // Beat 3: Knock both the target tile and the toy off the board!
  for (const { flyer, toEl, dx, dy } of flyers) {
    const targetInner = toEl.querySelector('.tile-inner');
    if (targetInner) targetInner.classList.add('knocked-off');
    flyer.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(1.15)`, opacity: 1 },
        { transform: `translate(${dx + 16}px, ${dy + 46}px) rotate(35deg) scale(0.55)`, opacity: 0 }
      ],
      { duration: 220, easing: 'ease-in', fill: 'forwards' }
    ).finished.then(() => flyer.remove()).catch(() => flyer.remove());
  }
  await wait(220);
}

function areGoalsMet() {
  if (dbCurrent < currentLevel.dbGoal) return false;
  if (currentLevel.goalBlocker) {
    if (countBlockers(board, currentLevel.goalBlocker.kind) > 0) return false;
  }
  if (currentLevel.goalToyMatches) {
    if (toyMatchesCount < currentLevel.goalToyMatches.count) return false;
  }
  return true;
}

async function finishTurn() {
  if (movesLeft <= 0) {
    // Detonate any remaining special tiles on the board before scoring!
    let boosterPos = findFirstBooster(board);
    if (boosterPos) {
      tipBar.textContent = 'Setting off leftover specials!';
      while (boosterPos) {
        const res = activateSingleBooster(board, boosterPos, currentLevelItems);
        await handleClearResult(res);
        await runCascades();
        boosterPos = findFirstBooster(board);
      }
    }

    dbRevealed = true;
    updateHUD();
    if (areGoalsMet()) {
      // Used all moves and met the goal! Play out Riker's planned mayhem in the bottom room stage!
      thoughtBubbleWrap.classList.add('playing-out');
      await roomStage.playFastMotionReplay(clatterLog);
      handleWin();
    } else {
      handleLoss();
    }
    return;
  }

  if (!findHintMove(board)) {
    shuffleBoard(board, currentLevelItems);
    tipBar.textContent = 'Riker pawed the room around for more stuff to clatter!';
    renderBoard();
  } else if (!hasBottomMove(board)) {
    stirBottomRows(board, currentLevelItems);
    tipBar.textContent = 'Riker stirred up the bottom of the board!';
    renderBoard();
  }

  isBusy = false;
  scheduleHint();
}

function handleWin() {
  // 1 star for meeting the goal; steep ramp for 2★ and 3★!
  const star2Db = Math.round(currentLevel.dbGoal * 3.5);
  const star3Db = Math.round(currentLevel.dbGoal * 5.2);
  const stars = dbCurrent >= star3Db ? 3 : dbCurrent >= star2Db ? 2 : 1;

  recordPlayStat(true, stars);

  const prevTotalStars = getTotalStars();
  progress.stars[currentLevel.id] = Math.max(progress.stars[currentLevel.id] || 0, stars);
  if (currentLevel.id >= progress.unlocked && currentLevel.id < LEVELS.length) {
    progress.unlocked = currentLevel.id + 1;
  }

  // Unlock bonus toy if this was a Bonus Night!
  let unlockedToyName = null;
  if (currentLevel.unlockToy) {
    if (!progress.foundToys) progress.foundToys = [];
    if (!progress.foundToys.includes(currentLevel.unlockToy)) {
      progress.foundToys.push(currentLevel.unlockToy);
      unlockedToyName = ITEMS[currentLevel.unlockToy]?.name || currentLevel.unlockToy;
    }
  }
  saveProgress();
  const newTotalStars = getTotalStars();
  const newlyUnlocked = UNLOCKABLES.filter(u => u.stars > prevTotalStars && u.stars <= newTotalStars);

  const loudLabel =
    stars === 3 ? 'MAXIMUM CLATTER!' :
      stars === 2 ? 'Super Loud!' :
        'Just Loud Enough!';

  modalEmoji.textContent = '🧡';
  modalTitle.textContent = 'Amanda Woke Up!';
  modalStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  modalMsg.style.whiteSpace = 'pre-line';
  modalMsg.textContent = `Riker hit ${dbCurrent} dB (${loudLabel})!` +
    (unlockedToyName ? `\n\n🎁 Unlocked ${unlockedToyName} for all levels!` : '') +
    (newlyUnlocked.length ? `\n\n🎉 New Riker Unlock: ${newlyUnlocked.map(u => `${u.icon} ${u.name}`).join(', ')}!` : '');

  modalBtnSecondary.style.display = '';

  const hasNext = currentLevel.id < LEVELS.length;
  modalBtnPrimary.textContent = hasNext ? `Next: Night ${currentLevel.id + 1}` : 'Play Again';
  modalBtnPrimary.onclick = () => startLevel(hasNext ? currentLevel.id + 1 : 1);
  modalBtnSecondary.textContent = 'Level Map';
  modalBtnSecondary.onclick = () => {
    modalOverlay.classList.add('hidden');
    showHome();
  };

  modalOverlay.classList.remove('hidden');
  isBusy = false;
}

function handleLoss() {
  recordPlayStat(false, 0);
  modalBtnSecondary.style.display = '';
  modalEmoji.textContent = '😴';
  modalTitle.textContent = 'Still Fast Asleep!';
  modalStars.textContent = '☆☆☆';
  modalMsg.style.whiteSpace = '';
  const remaining = currentLevel.goalBlocker
    ? countBlockers(board, currentLevel.goalBlocker.kind)
    : 0;
  const missingToy = currentLevel.goalToyMatches && toyMatchesCount < currentLevel.goalToyMatches.count;
  modalMsg.textContent = missingToy
    ? `Match ${currentLevel.goalToyMatches.label} ${currentLevel.goalToyMatches.count}× (${toyMatchesCount}/${currentLevel.goalToyMatches.count}) to unlock it!`
    : remaining > 0
      ? `Riker still had ${remaining} ${currentLevel.goalBlocker.label.toLowerCase()} left to clear (${dbCurrent} / ${currentLevel.dbGoal} dB).`
      : `Riker reached ${dbCurrent} / ${currentLevel.dbGoal} dB. Try matching 4+ items for louder boosters!`;

  modalBtnPrimary.textContent = 'Try Night Again';
  modalBtnPrimary.onclick = () => startLevel(currentLevel.id);
  modalBtnSecondary.textContent = 'Level Map';
  modalBtnSecondary.onclick = () => {
    modalOverlay.classList.add('hidden');
    showHome();
  };

  modalOverlay.classList.remove('hidden');
  isBusy = false;
}

function scheduleHint() {
  clearHint();
  hintTimer = setTimeout(() => {
    const pair = findHintMove(board);
    if (pair) {
      hintCells = pair;
      renderBoard();
    }
  }, 4500);
}

function clearHint() {
  if (hintTimer) clearTimeout(hintTimer);
  hintTimer = null;
  hintCells = [];
}

function wait(ms) {
  return new Promise(res => setTimeout(res, ms));
}

// Navigation wiring
btnBack.addEventListener('click', showHome);
btnToysHome.addEventListener('click', showToysModal);
btnClosetHome.addEventListener('click', showClosetModal);
btnStatsHome.addEventListener('click', showStatsModal);

// Service Worker for PWA installability (always check for latest version)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
    reg.update().catch(() => { });
  }).catch(() => { });

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

renderHome();
