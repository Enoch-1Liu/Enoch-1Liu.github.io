(function () {
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // 7x7 grid: null = blocked wall, string = valid board cell
  const BOARD = [
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', null],
    ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', null],
    ['1', '2', '3', '4', '5', '6', '7'],
    ['8', '9', '10', '11', '12', '13', '14'],
    ['15', '16', '17', '18', '19', '20', '21'],
    ['22', '23', '24', '25', '26', '27', '28'],
    ['29', '30', '31', null, null, null, null],
  ];

  // Standard 8 pieces (41 total squares)
  const PIECES = [
    { id: 0, name: 'Rect', color: '#6366f1', cells: [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]] },
    { id: 1, name: 'P',    color: '#10b981', cells: [[0,0],[0,1],[1,0],[1,1],[2,0]] },
    { id: 2, name: 'U',    color: '#f59e0b', cells: [[0,0],[0,2],[1,0],[1,1],[1,2]] },
    { id: 3, name: 'L',    color: '#ec4899', cells: [[0,0],[1,0],[2,0],[3,0],[3,1]] },
    { id: 4, name: 'N',    color: '#06b6d4', cells: [[0,0],[1,0],[1,1],[2,1],[3,1]] },
    { id: 5, name: 'V',    color: '#8b5cf6', cells: [[0,0],[1,0],[2,0],[2,1],[2,2]] },
    { id: 6, name: 'Z',    color: '#f97316', cells: [[0,0],[0,1],[1,1],[2,1],[2,2]] },
    { id: 7, name: 'Y',    color: '#14b8a6', cells: [[0,0],[1,0],[2,0],[3,0],[1,1]] },
  ];

  function normalize(cells) {
    const minR = Math.min(...cells.map(([r]) => r));
    const minC = Math.min(...cells.map(([, c]) => c));
    return cells
      .map(([r, c]) => [r - minR, c - minC])
      .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  }

  function rotateCW(cells) {
    return normalize(cells.map(([r, c]) => [c, -r]));
  }

  function flipH(cells) {
    return normalize(cells.map(([r, c]) => [r, -c]));
  }

  function uniqueOrientations(baseCells) {
    const seen = new Set();
    const result = [];
    let cur = normalize(baseCells);
    for (let f = 0; f < 2; f++) {
      for (let rot = 0; rot < 4; rot++) {
        const key = cur.map(([r, c]) => `${r},${c}`).join(';');
        if (!seen.has(key)) {
          seen.add(key);
          result.push(cur);
        }
        cur = rotateCW(cur);
      }
      cur = flipH(cur);
    }
    return result;
  }

  const PIECE_ORIENTATIONS = PIECES.map((p) => uniqueOrientations(p.cells));

  // State
  const today = new Date();
  let targetMonth = MONTHS[today.getMonth()];
  let targetDay = String(today.getDate());
  let placed = new Map(); // pieceId -> array of [r, c]
  let selectedId = 0;
  let currentCells = normalize(PIECES[0].cells);
  let hoverCell = null; // [r, c]

  function isTarget(r, c) {
    return BOARD[r][c] === targetMonth || BOARD[r][c] === targetDay;
  }

  function getOccupant(r, c) {
    for (const [id, coords] of placed.entries()) {
      if (coords.some(([pr, pc]) => pr === r && pc === c)) return id;
    }
    return null;
  }

  function canPlace(coords) {
    return coords.every(
      ([r, c]) =>
        r >= 0 && r < 7 && c >= 0 && c < 7 &&
        BOARD[r][c] !== null &&
        !isTarget(r, c) &&
        getOccupant(r, c) === null
    );
  }

  function getPreviewCoords() {
    if (selectedId === null || !hoverCell) return null;
    const [hr, hc] = hoverCell;
    // Anchor on the first cell of the piece
    const [ar, ac] = currentCells[0];
    return currentCells.map(([r, c]) => [hr + r - ar, hc + c - ac]);
  }

  // Fast backtracking solver (always covers the first open cell)
  function solvePuzzle() {
    const grid = Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) => (BOARD[r][c] === null || isTarget(r, c) ? -1 : 0))
    );
    const used = new Array(PIECES.length).fill(false);
    const solution = new Map();

    function backtrack() {
      let startR = -1, startC = -1;
      outer: for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if (grid[r][c] === 0) {
            startR = r;
            startC = c;
            break outer;
          }
        }
      }
      if (startR === -1) return true;

      for (let id = 0; id < PIECES.length; id++) {
        if (used[id]) continue;
        for (const orient of PIECE_ORIENTATIONS[id]) {
          // Align the first cell of the normalized orientation to (startR, startC)
          const [ar, ac] = orient[0];
          const dr = startR - ar;
          const dc = startC - ac;
          let fits = true;
          for (let i = 0; i < orient.length; i++) {
            const nr = orient[i][0] + dr;
            const nc = orient[i][1] + dc;
            if (nr < 0 || nr >= 7 || nc < 0 || nc >= 7 || grid[nr][nc] !== 0) {
              fits = false;
              break;
            }
          }
          if (!fits) continue;

          const coords = orient.map(([r, c]) => [r + dr, c + dc]);
          coords.forEach(([r, c]) => (grid[r][c] = id + 1));
          used[id] = true;
          solution.set(id, coords);

          if (backtrack()) return true;

          coords.forEach(([r, c]) => (grid[r][c] = 0));
          used[id] = false;
          solution.delete(id);
        }
      }
      return false;
    }

    return backtrack() ? solution : null;
  }

  function renderMiniPiece(cells, color) {
    const maxR = Math.max(...cells.map(([r]) => r)) + 1;
    const maxC = Math.max(...cells.map(([, c]) => c)) + 1;
    const size = 12;
    const rects = cells
      .map(
        ([r, c]) =>
          `<rect x="${c * size + 1}" y="${r * size + 1}" width="${size - 2}" height="${size - 2}" rx="2.5" fill="${color}" />`
      )
      .join('');
    return `<svg width="${maxC * size}" height="${maxR * size}" viewBox="0 0 ${maxC * size} ${maxR * size}" class="mx-auto">${rects}</svg>`;
  }

  function selectNextUnplaced() {
    const next = PIECES.find((p) => !placed.has(p.id));
    if (next) {
      selectedId = next.id;
      currentCells = normalize(next.cells);
    } else {
      selectedId = null;
    }
  }

  function render() {
    const boardEl = document.getElementById('cal-board');
    const trayEl = document.getElementById('cal-tray');
    const statusEl = document.getElementById('cal-status');
    if (!boardEl || !trayEl) return;

    const preview = getPreviewCoords();
    const previewValid = preview ? canPlace(preview) : false;
    const previewSet = new Set(preview ? preview.map(([r, c]) => `${r},${c}`) : []);

    // Render 7x7 board
    let html = '';
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const label = BOARD[r][c];
        if (label === null) {
          html += `<div class="aspect-square"></div>`;
          continue;
        }
        const occ = getOccupant(r, c);
        const target = isTarget(r, c);
        const inPreview = previewSet.has(`${r},${c}`);

        let style = '';
        let cls =
          'cal-cell aspect-square rounded-lg flex items-center justify-center font-mono text-xs font-semibold select-none transition-all cursor-pointer border ';

        if (occ !== null) {
          style = `background-color:${PIECES[occ].color}; border-color:rgba(255,255,255,0.22); color:#ffffff;`;
          cls += 'shadow-sm hover:opacity-85';
        } else if (inPreview) {
          style = previewValid
            ? `background-color:${PIECES[selectedId].color}55; border-color:${PIECES[selectedId].color};`
            : 'background-color:rgba(244,63,94,0.25); border-color:#f43f5e;';
          cls += 'text-slate-900 dark:text-white';
        } else if (target) {
          cls +=
            'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-500/30';
        } else {
          cls +=
            'border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600';
        }

        html += `<button type="button" data-r="${r}" data-c="${c}" class="${cls}" style="${style}">${label}</button>`;
      }
    }
    boardEl.innerHTML = html;

    // Render piece tray
    trayEl.innerHTML = PIECES.map((p) => {
      const isPlaced = placed.has(p.id);
      const isSel = selectedId === p.id;
      const cells = isSel ? currentCells : normalize(p.cells);
      return `
        <button
          type="button"
          data-piece="${p.id}"
          class="cal-piece-btn p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 min-h-[68px] transition-all ${
            isSel
              ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/30'
              : isPlaced
              ? 'border-slate-200/60 dark:border-slate-800/60 bg-slate-100/50 dark:bg-slate-900/40 opacity-40 hover:opacity-75'
              : 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:border-indigo-400'
          }"
          title="${isPlaced ? 'Click to pick up' : 'Click to select'}"
        >
          ${renderMiniPiece(cells, p.color)}
        </button>
      `;
    }).join('');

    // Status message
    if (statusEl) {
      if (placed.size === PIECES.length) {
        statusEl.innerHTML = `<span class="text-emerald-600 dark:text-emerald-400 font-semibold">Solved for ${targetMonth} ${targetDay}! ∎</span>`;
      } else {
        statusEl.textContent = `${placed.size} / ${PIECES.length} pieces placed · Leave ${targetMonth} ${targetDay} uncovered`;
      }
    }
  }

  function initCalendarPuzzle() {
    const root = document.getElementById('calendar-puzzle');
    if (!root) return;

    const monthSel = document.getElementById('cal-month');
    const daySel = document.getElementById('cal-day');
    const boardEl = document.getElementById('cal-board');
    const trayEl = document.getElementById('cal-tray');

    if (monthSel) {
      monthSel.innerHTML = MONTHS.map(
        (m) => `<option value="${m}" ${m === targetMonth ? 'selected' : ''}>${m}</option>`
      ).join('');
      monthSel.addEventListener('change', () => {
        targetMonth = monthSel.value;
        placed.clear();
        selectNextUnplaced();
        render();
      });
    }

    if (daySel) {
      daySel.innerHTML = Array.from({ length: 31 }, (_, i) => String(i + 1))
        .map((d) => `<option value="${d}" ${d === targetDay ? 'selected' : ''}>${d}</option>`)
        .join('');
      daySel.addEventListener('change', () => {
        targetDay = daySel.value;
        placed.clear();
        selectNextUnplaced();
        render();
      });
    }

    // Board interactions
    boardEl.addEventListener('mouseover', (e) => {
      const cell = e.target.closest('.cal-cell');
      if (!cell) return;
      hoverCell = [+cell.dataset.r, +cell.dataset.c];
      render();
    });

    boardEl.addEventListener('mouseleave', () => {
      hoverCell = null;
      render();
    });

    boardEl.addEventListener('click', (e) => {
      const cell = e.target.closest('.cal-cell');
      if (!cell) return;
      const r = +cell.dataset.r;
      const c = +cell.dataset.c;
      const occ = getOccupant(r, c);

      // Clicking a placed piece picks it back up
      if (occ !== null) {
        placed.delete(occ);
        selectedId = occ;
        currentCells = normalize(PIECES[occ].cells);
        render();
        return;
      }

      if (selectedId === null) return;
      hoverCell = [r, c];
      const coords = getPreviewCoords();
      if (coords && canPlace(coords)) {
        placed.set(selectedId, coords);
        selectNextUnplaced();
        render();
      }
    });

    // Tray interactions
    trayEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.cal-piece-btn');
      if (!btn) return;
      const id = +btn.dataset.piece;
      if (placed.has(id)) placed.delete(id);
      selectedId = id;
      currentCells = normalize(PIECES[id].cells);
      render();
    });

    // Controls
    document.getElementById('cal-rotate')?.addEventListener('click', () => {
      if (selectedId === null) return;
      currentCells = rotateCW(currentCells);
      render();
    });

    document.getElementById('cal-flip')?.addEventListener('click', () => {
      if (selectedId === null) return;
      currentCells = flipH(currentCells);
      render();
    });

    document.getElementById('cal-clear')?.addEventListener('click', () => {
      placed.clear();
      selectNextUnplaced();
      render();
    });

    document.getElementById('cal-solve')?.addEventListener('click', () => {
      const sol = solvePuzzle();
      if (sol) {
        placed = sol;
        selectedId = null;
        render();
      }
    });

    // Keyboard shortcuts (R = Rotate, F = Flip)
    window.addEventListener('keydown', (e) => {
      if (selectedId === null) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'r' || e.key === 'R') {
        currentCells = rotateCW(currentCells);
        render();
      } else if (e.key === 'f' || e.key === 'F') {
        currentCells = flipH(currentCells);
        render();
      }
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', initCalendarPuzzle);
})();

