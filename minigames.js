(function () {
  const GAMES = [
    { id: 'lightsout', label: 'Lights Out (𝔽₂)' },
    { id: 'loopover', label: "2D Rubik's Grid" },
    { id: 'set', label: 'Set (𝔽₃⁴)' },
    { id: 'market', label: 'Mental Market Making' },
    { id: 'planarity', label: 'Planarity' },
    { id: 'nonogram', label: 'Nonogram' },
  ];

  let activeGame = 'lightsout';
  let cleanupActive = null;

  function renderTabs() {
    const tabsEl = document.getElementById('arcade-tabs');
    if (!tabsEl) return;
    tabsEl.innerHTML = GAMES.map((g) => {
      const active = g.id === activeGame;
      return `
        <button
          type="button"
          data-game="${g.id}"
          class="arcade-tab px-3.5 py-2 rounded-xl font-mono text-xs font-medium transition-all ${
            active
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 text-slate-600 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500'
          }"
        >
          ${g.label}
        </button>
      `;
    }).join('');

    tabsEl.querySelectorAll('.arcade-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.game === activeGame) return;
        activeGame = btn.dataset.game;
        renderTabs();
        mountGame();
      });
    });
  }

  function mountGame() {
    const stage = document.getElementById('arcade-stage');
    if (!stage) return;
    if (typeof cleanupActive === 'function') {
      cleanupActive();
      cleanupActive = null;
    }

    switch (activeGame) {
      case 'lightsout':
        cleanupActive = mountLightsOut(stage);
        break;
      case 'loopover':
        cleanupActive = mountLoopover(stage);
        break;
      case 'set':
        cleanupActive = mountSetGame(stage);
        break;
      case 'market':
        cleanupActive = mountMarketMaking(stage);
        break;
      case 'planarity':
        cleanupActive = mountPlanarity(stage);
        break;
      case 'nonogram':
        cleanupActive = mountNonogram(stage);
        break;
    }
  }

  // =========================================================================
  // 1. LIGHTS OUT (5x5 over F_2 with Gaussian Elimination Solver)
  // =========================================================================
  function mountLightsOut(stage) {
    const N = 5;
    let board = Array(N * N).fill(0);
    let moves = 0;
    let hintSet = new Set();

    function toggle(b, r, c) {
      const dirs = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
      dirs.forEach(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < N && nc >= 0 && nc < N) {
          b[nr * N + nc] ^= 1;
        }
      });
    }

    function newPuzzle() {
      board = Array(N * N).fill(0);
      const clicks = 6 + Math.floor(Math.random() * 7);
      for (let i = 0; i < clicks; i++) {
        toggle(board, Math.floor(Math.random() * N), Math.floor(Math.random() * N));
      }
      if (board.every((v) => v === 0)) toggle(board, 2, 2);
      moves = 0;
      hintSet.clear();
      render();
    }

    // Solve Ax = b over GF(2)
    function solveGF2() {
      const M = N * N;
      const mat = Array.from({ length: M }, (_, i) => {
        const row = new Uint8Array(M + 1);
        const r = Math.floor(i / N), c = i % N;
        [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < N && nc >= 0 && nc < N) row[nr * N + nc] = 1;
        });
        row[M] = board[i];
        return row;
      });

      const pivotCol = [];
      let row = 0;
      for (let col = 0; col < M && row < M; col++) {
        let piv = -1;
        for (let r = row; r < M; r++) {
          if (mat[r][col] === 1) {
            piv = r;
            break;
          }
        }
        if (piv === -1) continue;
        [mat[row], mat[piv]] = [mat[piv], mat[row]];
        for (let r = 0; r < M; r++) {
          if (r !== row && mat[r][col] === 1) {
            for (let k = col; k <= M; k++) mat[r][k] ^= mat[row][k];
          }
        }
        pivotCol[row] = col;
        row++;
      }

      const sol = new Uint8Array(M);
      for (let r = 0; r < row; r++) {
        sol[pivotCol[r]] = mat[r][M];
      }
      const res = new Set();
      sol.forEach((v, idx) => {
        if (v === 1) res.add(idx);
      });
      return res;
    }

    stage.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">Lights Out (5×5 over 𝔽₂)</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Turn all lights off. Clicking a cell toggles itself and its 4 orthogonal neighbors.</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="lo-solve" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">Solve (𝔽₂)</button>
          <button id="lo-new" type="button" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-medium transition-colors">New Puzzle</button>
        </div>
      </div>
      <div id="lo-grid" class="grid grid-cols-5 gap-2 max-w-xs mx-auto"></div>
      <p id="lo-status" class="mt-4 font-mono text-xs text-center text-slate-500 dark:text-slate-400"></p>
    `;

    const gridEl = stage.querySelector('#lo-grid');
    const statusEl = stage.querySelector('#lo-status');

    function render() {
      const won = board.every((v) => v === 0);
      gridEl.innerHTML = board
        .map((v, idx) => {
          const isHint = hintSet.has(idx);
          return `
            <button
              type="button"
              data-idx="${idx}"
              class="lo-cell relative aspect-square rounded-xl border transition-all cursor-pointer ${
                v === 1
                  ? 'bg-indigo-500 border-indigo-400 shadow-md shadow-indigo-500/30'
                  : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-400'
              } ${isHint ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-900' : ''}"
              aria-label="Cell ${idx + 1}"
            >
              ${isHint ? '<span class="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span>' : ''}
            </button>
          `;
        })
        .join('');

      statusEl.innerHTML = won
        ? `<span class="text-emerald-600 dark:text-emerald-400 font-semibold">All lights cleared in ${moves} moves! ∎</span>`
        : `Moves: ${moves} · Lights remaining: ${board.reduce((a, b) => a + b, 0)}${
            hintSet.size ? ` · Click the ${hintSet.size} green-marked cells` : ''
          }`;
    }

    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.lo-cell');
      if (!btn) return;
      const idx = +btn.dataset.idx;
      toggle(board, Math.floor(idx / N), idx % N);
      moves++;
      if (hintSet.has(idx)) hintSet.delete(idx);
      else if (hintSet.size) hintSet = solveGF2();
      render();
    });

    stage.querySelector('#lo-solve').addEventListener('click', () => {
      hintSet = solveGF2();
      render();
    });
    stage.querySelector('#lo-new').addEventListener('click', newPuzzle);

    newPuzzle();
    return null;
  }

  // =========================================================================
  // 2. 2D RUBIK'S GRID (4x4 Torus / Loopover)
  // =========================================================================
  function mountLoopover(stage) {
    const N = 4;
    const ROW_COLORS = [
      'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
      'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    ];
    let grid = [];
    let moves = 0;

    function resetSolved() {
      grid = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => r * N + c + 1));
      moves = 0;
    }

    function shiftRow(r, dir) {
      if (dir === 1) grid[r].unshift(grid[r].pop());
      else grid[r].push(grid[r].shift());
    }

    function shiftCol(c, dir) {
      if (dir === 1) {
        const last = grid[N - 1][c];
        for (let r = N - 1; r > 0; r--) grid[r][c] = grid[r - 1][c];
        grid[0][c] = last;
      } else {
        const first = grid[0][c];
        for (let r = 0; r < N - 1; r++) grid[r][c] = grid[r + 1][c];
        grid[N - 1][c] = first;
      }
    }

    function isSolved() {
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (grid[r][c] !== r * N + c + 1) return false;
        }
      }
      return true;
    }

    function scramble() {
      resetSolved();
      for (let i = 0; i < 24; i++) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        if (Math.random() < 0.5) shiftRow(Math.floor(Math.random() * N), dir);
        else shiftCol(Math.floor(Math.random() * N), dir);
      }
      if (isSolved()) shiftRow(0, 1);
      moves = 0;
      render();
    }

    stage.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">2D Rubik's Grid (Torus)</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Shift rows and columns with wrap-around to restore 1–16 in order. Order is row-based, increasing left to right (row one is 1-4, row two is 5-8, and so on).</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="lp-reset" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">Solved State</button>
          <button id="lp-scramble" type="button" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-medium transition-colors">Scramble</button>
        </div>
      </div>
      <div id="lp-board" class="max-w-sm mx-auto"></div>
      <p id="lp-status" class="mt-4 font-mono text-xs text-center text-slate-500 dark:text-slate-400"></p>
    `;

    const boardEl = stage.querySelector('#lp-board');
    const statusEl = stage.querySelector('#lp-status');

    function render() {
      const btnCls =
        'aspect-square rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-500 hover:text-indigo-600 hover:border-indigo-400 font-mono text-xs flex items-center justify-center transition-colors';

      let html = `<div class="grid grid-cols-6 gap-1.5">`;
      // Top arrows
      html += `<div></div>`;
      for (let c = 0; c < N; c++) {
        html += `<button type="button" data-col="${c}" data-dir="-1" class="lp-col ${btnCls}" aria-label="Shift column ${c + 1} up">↑</button>`;
      }
      html += `<div></div>`;

      // Rows
      for (let r = 0; r < N; r++) {
        html += `<button type="button" data-row="${r}" data-dir="-1" class="lp-row ${btnCls}" aria-label="Shift row ${r + 1} left">←</button>`;
        for (let c = 0; c < N; c++) {
          const val = grid[r][c];
          const colorCls = ROW_COLORS[Math.floor((val - 1) / N)];
          html += `<div class="aspect-square rounded-xl border font-mono text-sm font-bold flex items-center justify-center select-none ${colorCls}">${val}</div>`;
        }
        html += `<button type="button" data-row="${r}" data-dir="1" class="lp-row ${btnCls}" aria-label="Shift row ${r + 1} right">→</button>`;
      }

      // Bottom arrows
      html += `<div></div>`;
      for (let c = 0; c < N; c++) {
        html += `<button type="button" data-col="${c}" data-dir="1" class="lp-col ${btnCls}" aria-label="Shift column ${c + 1} down">↓</button>`;
      }
      html += `<div></div></div>`;
      boardEl.innerHTML = html;

      statusEl.innerHTML = isSolved()
        ? `<span class="text-emerald-600 dark:text-emerald-400 font-semibold">Solved${moves ? ` in ${moves} moves` : ''}! ∎</span>`
        : `Moves: ${moves}`;
    }

    boardEl.addEventListener('click', (e) => {
      const rBtn = e.target.closest('.lp-row');
      if (rBtn) {
        shiftRow(+rBtn.dataset.row, +rBtn.dataset.dir);
        moves++;
        render();
        return;
      }
      const cBtn = e.target.closest('.lp-col');
      if (cBtn) {
        shiftCol(+cBtn.dataset.col, +cBtn.dataset.dir);
        moves++;
        render();
      }
    });

    stage.querySelector('#lp-scramble').addEventListener('click', scramble);
    stage.querySelector('#lp-reset').addEventListener('click', () => {
      resetSolved();
      render();
    });

    scramble();
    return null;
  }

  // =========================================================================
  // 3. SET (Affine Lines in F_3^4)
  // =========================================================================
  function mountSetGame(stage) {
    const COLORS = ['#6366f1', '#10b981', '#f43f5e']; // indigo, emerald, rose
    let deck = [];
    let table = [];
    let selected = [];
    let setsFound = 0;
    let feedback = 'Select 3 cards where each attribute (count, color, shape, shading) is all the same or all different.';

    function buildDeck() {
      const d = [];
      for (let count = 0; count < 3; count++)
        for (let color = 0; color < 3; color++)
          for (let shape = 0; shape < 3; shape++)
            for (let shade = 0; shade < 3; shade++)
              d.push({ count, color, shape, shade, id: `${count}${color}${shape}${shade}` });
      for (let i = d.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [d[i], d[j]] = [d[j], d[i]];
      }
      return d;
    }

    function isSet(a, b, c) {
      return (
        (a.count + b.count + c.count) % 3 === 0 &&
        (a.color + b.color + c.color) % 3 === 0 &&
        (a.shape + b.shape + c.shape) % 3 === 0 &&
        (a.shade + b.shade + c.shade) % 3 === 0
      );
    }

    function findAnySet() {
      for (let i = 0; i < table.length; i++)
        for (let j = i + 1; j < table.length; j++)
          for (let k = j + 1; k < table.length; k++)
            if (isSet(table[i], table[j], table[k])) return [i, j, k];
      return null;
    }

    function ensureSetOnTable() {
      let guard = 0;
      while (!findAnySet() && guard < 25) {
        if (deck.length < 3) deck = buildDeck();
        deck.push(...table.splice(0, 3));
        table.push(...deck.splice(0, 3));
        guard++;
      }
    }

    function newGame() {
      deck = buildDeck();
      table = deck.splice(0, 12);
      ensureSetOnTable();
      selected = [];
      setsFound = 0;
      feedback = 'Find 3 cards that form an affine line in 𝔽₃⁴.';
      render();
    }

    function shapeSVG(card) {
      const stroke = COLORS[card.color];
      const patId = `stripe-${card.id}`;
      const fill = card.shade === 0 ? stroke : card.shade === 1 ? `url(#${patId})` : 'none';
      const paths = [
        '<polygon points="16,2 30,24 16,46 2,24" />', // diamond
        '<rect x="3" y="3" width="26" height="42" rx="13" />', // pill/oval
        '<path d="M6,6 C20,2 28,12 22,24 C16,36 28,44 16,46 C6,48 4,36 10,24 C16,12 2,10 6,6 Z" />', // wave
      ];
      const single = `
        <svg viewBox="0 0 32 48" class="w-6 h-9 sm:w-7 sm:h-11">
          <defs>
            <pattern id="${patId}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="4" stroke="${stroke}" stroke-width="2.2" />
            </pattern>
          </defs>
          <g fill="${fill}" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round">${paths[card.shape]}</g>
        </svg>`;
      return Array(card.count + 1).fill(single).join('');
    }

    stage.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">Set (Affine Geometry over 𝔽₃⁴)</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Match 3 cards whose count, color, shape, and shading each sum to 0 mod 3.</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="set-hint" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">Hint</button>
          <button id="set-new" type="button" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-medium transition-colors">New Deal</button>
        </div>
      </div>
      <div id="set-grid" class="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto"></div>
      <p id="set-status" class="mt-4 font-mono text-xs text-center text-slate-500 dark:text-slate-400"></p>
    `;

    const gridEl = stage.querySelector('#set-grid');
    const statusEl = stage.querySelector('#set-status');

    function render() {
      gridEl.innerHTML = table
        .map((card, idx) => {
          const isSel = selected.includes(idx);
          return `
            <button
              type="button"
              data-idx="${idx}"
              class="set-card min-h-[76px] p-2.5 rounded-xl border flex items-center justify-center gap-1 transition-all cursor-pointer ${
                isSel
                  ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/35'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 hover:border-slate-400 dark:hover:border-slate-600'
              }"
            >
              ${shapeSVG(card)}
            </button>
          `;
        })
        .join('');
      statusEl.textContent = `Sets found: ${setsFound} · ${feedback}`;
    }

    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.set-card');
      if (!btn) return;
      const idx = +btn.dataset.idx;
      if (selected.includes(idx)) {
        selected = selected.filter((i) => i !== idx);
        render();
        return;
      }
      selected.push(idx);
      if (selected.length === 3) {
        const [i, j, k] = selected;
        if (isSet(table[i], table[j], table[k])) {
          setsFound++;
          feedback = 'Valid Set! Dealing 3 new cards.';
          if (deck.length < 3) deck = buildDeck();
          [i, j, k].forEach((pos) => {
            table[pos] = deck.pop();
          });
          ensureSetOnTable();
        } else {
          feedback = 'Not a Set — check each attribute (all same or all different).';
        }
        selected = [];
      }
      render();
    });

    stage.querySelector('#set-hint').addEventListener('click', () => {
      const triple = findAnySet();
      if (triple) {
        selected = [triple[0], triple[1]];
        feedback = 'Hint: 2 cards of a valid Set are highlighted — find the 3rd!';
        render();
      }
    });
    stage.querySelector('#set-new').addEventListener('click', newGame);

    newGame();
    return null;
  }

  // =========================================================================
  // 4. MENTAL MARKET MAKING (60-Second Quant / EV Sprint)
  // =========================================================================
  function mountMarketMaking(stage) {
    let timeLeft = 60;
    let score = 0;
    let streak = 0;
    let running = false;
    let timer = null;
    let current = null;

    function randInt(a, b) {
      return a + Math.floor(Math.random() * (b - a + 1));
    }

    function generateProblem() {
      const type = randInt(0, 4);
      if (type === 0) {
        const k = randInt(2, 5);
        const d = [4, 6, 8, 10, 12][randInt(0, 4)];
        const ans = (k * (d + 1)) / 2;
        return {
          q: `Fair value of the sum of ${k} independent fair ${d}-sided dice?`,
          ans,
          explain: `${k} × (${d}+1)/2 = ${ans}`,
        };
      }
      if (type === 1) {
        const n = [10, 12, 20, 30, 50][randInt(0, 4)];
        const k = randInt(2, 5);
        const ans = (k * (n + 1)) / 2;
        return {
          q: `Draw ${k} cards without replacement from {1, …, ${n}}. Expected sum?`,
          ans,
          explain: `By linearity of expectation, ${k} × (${n}+1)/2 = ${ans}`,
        };
      }
      if (type === 2) {
        const d = [4, 6, 8, 10][randInt(0, 3)];
        const thresh = randInt(Math.ceil(d / 2), d - 1);
        const pay = randInt(2, 6) * d;
        const winCount = d - thresh + 1;
        const ans = (winCount / d) * pay;
        return {
          q: `Roll a fair d${d}. You win $${pay} if you roll ≥ ${thresh}, else $0. Fair price?`,
          ans,
          explain: `(${winCount}/${d}) × $${pay} = $${ans}`,
        };
      }
      if (type === 3) {
        const pDenom = randInt(3, 8);
        const pay = randInt(2, 5);
        const ans = pDenom * pay;
        return {
          q: `An event occurs with probability 1/${pDenom} each trial. You pay $${pay} per trial until the first success. Expected total cost?`,
          ans,
          explain: `Geometric mean is ${pDenom} trials × $${pay} = $${ans}`,
        };
      }
      const a = randInt(2, 6);
      const b = randInt(1, 5);
      const ans = a * 3.5 - b;
      return {
        q: `Roll a fair d6 (outcome X). What is the fair value of ${a}X − ${b}?`,
        ans,
        explain: `${a}(3.5) − ${b} = ${ans}`,
      };
    }

    function parseAnswer(str) {
      const s = str.trim();
      if (!s) return NaN;
      if (s.includes('/')) {
        const [num, den] = s.split('/').map(Number);
        return den ? num / den : NaN;
      }
      return Number(s);
    }

    stage.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">Mental Market Making Sprint</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">60-second expected value drill. Accepts decimals or fractions (e.g. 7/2).</p>
        </div>
        <button id="mm-start" type="button" class="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-medium transition-colors">Start 60s Sprint</button>
      </div>

      <div class="max-w-xl mx-auto p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 space-y-4">
        <div class="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
          <span>Time: <strong id="mm-time" class="text-slate-900 dark:text-white">60s</strong></span>
          <span>Score: <strong id="mm-score" class="text-emerald-600 dark:text-emerald-400">0</strong></span>
          <span>Streak: <strong id="mm-streak" class="text-indigo-600 dark:text-indigo-400">0</strong></span>
        </div>

        <p id="mm-question" class="text-base font-medium text-slate-900 dark:text-white min-h-[48px]">
          Click "Start 60s Sprint" to begin pricing contracts.
        </p>

        <form id="mm-form" class="flex items-center gap-2">
          <input id="mm-input" type="text" disabled placeholder="Fair value..." autocomplete="off" class="flex-1 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40" />
          <button id="mm-submit" type="submit" disabled class="px-4 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-medium disabled:opacity-40">Submit</button>
          <button id="mm-skip" type="button" disabled class="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300 disabled:opacity-40">Skip</button>
        </form>

        <p id="mm-feedback" class="font-mono text-xs min-h-[18px] text-slate-500 dark:text-slate-400"></p>
      </div>
    `;

    const timeEl = stage.querySelector('#mm-time');
    const scoreEl = stage.querySelector('#mm-score');
    const streakEl = stage.querySelector('#mm-streak');
    const qEl = stage.querySelector('#mm-question');
    const inputEl = stage.querySelector('#mm-input');
    const submitBtn = stage.querySelector('#mm-submit');
    const skipBtn = stage.querySelector('#mm-skip');
    const fbEl = stage.querySelector('#mm-feedback');

    function nextQ() {
      current = generateProblem();
      qEl.textContent = current.q;
      inputEl.value = '';
      inputEl.focus();
    }

    function stopSprint() {
      running = false;
      clearInterval(timer);
      inputEl.disabled = true;
      submitBtn.disabled = true;
      skipBtn.disabled = true;
      fbEl.innerHTML = `<span class="text-indigo-600 dark:text-indigo-400 font-semibold">Time's up! Final score: ${score}</span>`;
    }

    stage.querySelector('#mm-start').addEventListener('click', () => {
      clearInterval(timer);
      timeLeft = 60;
      score = 0;
      streak = 0;
      running = true;
      timeEl.textContent = '60s';
      scoreEl.textContent = '0';
      streakEl.textContent = '0';
      fbEl.textContent = '';
      inputEl.disabled = false;
      submitBtn.disabled = false;
      skipBtn.disabled = false;
      nextQ();
      timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = `${timeLeft}s`;
        if (timeLeft <= 0) stopSprint();
      }, 1000);
    });

    stage.querySelector('#mm-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!running || !current) return;
      const val = parseAnswer(inputEl.value);
      if (Number.isNaN(val)) return;
      if (Math.abs(val - current.ans) <= 0.05) {
        score++;
        streak++;
        fbEl.innerHTML = `<span class="text-emerald-600 dark:text-emerald-400">Correct! ${current.explain}</span>`;
      } else {
        streak = 0;
        fbEl.innerHTML = `<span class="text-rose-500">Missed — ${current.explain}</span>`;
      }
      scoreEl.textContent = String(score);
      streakEl.textContent = String(streak);
      nextQ();
    });

    skipBtn.addEventListener('click', () => {
      if (!running || !current) return;
      streak = 0;
      streakEl.textContent = '0';
      fbEl.textContent = `Skipped — ${current.explain}`;
      nextQ();
    });

    return () => clearInterval(timer);
  }

  // =========================================================================
  // 5. PLANARITY (Untangle Apollonian Planar Graphs)
  // =========================================================================
  function mountPlanarity(stage) {
    let level = 1;
    let nodes = [];
    let edges = [];
    let dragging = null;

    function buildGraph(n) {
      // Apollonian network: guaranteed planar triangulation
      const edgeSet = new Set();
      const addEdge = (u, v) => edgeSet.add(u < v ? `${u}-${v}` : `${v}-${u}`);
      const faces = [[0, 1, 2]];
      addEdge(0, 1); addEdge(1, 2); addEdge(2, 0);

      for (let v = 3; v < n; v++) {
        const fIdx = Math.floor(Math.random() * faces.length);
        const [a, b, c] = faces.splice(fIdx, 1)[0];
        addEdge(v, a); addEdge(v, b); addEdge(v, c);
        faces.push([v, a, b], [v, b, c], [v, c, a]);
      }

      edges = Array.from(edgeSet).map((s) => s.split('-').map(Number));
      // Scramble vertices on a circle
      const order = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5);
      nodes = Array(n);
      order.forEach((v, idx) => {
        const angle = (2 * Math.PI * idx) / n - Math.PI / 2;
        nodes[v] = {
          x: 240 + 150 * Math.cos(angle),
          y: 175 + 135 * Math.sin(angle),
        };
      });
    }

    function ccw(A, B, C) {
      return (C.y - A.y) * (B.x - A.x) > (B.y - A.y) * (C.x - A.x);
    }

    function segmentsIntersect(e1, e2) {
      const [a, b] = e1, [c, d] = e2;
      if (a === c || a === d || b === c || b === d) return false;
      const A = nodes[a], B = nodes[b], C = nodes[c], D = nodes[d];
      return ccw(A, C, D) !== ccw(B, C, D) && ccw(A, B, C) !== ccw(A, B, D);
    }

    stage.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">Planarity (Untangle the Graph)</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Drag vertices until zero edges cross. Every graph is a guaranteed planar triangulation.</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="pl-new" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">New Graph</button>
          <button id="pl-next" type="button" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-medium transition-colors">Next Level (+2)</button>
        </div>
      </div>

      <div class="max-w-xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/70 overflow-hidden">
        <svg id="pl-svg" viewBox="0 0 480 350" class="w-full h-auto touch-none select-none"></svg>
      </div>
      <p id="pl-status" class="mt-4 font-mono text-xs text-center text-slate-500 dark:text-slate-400"></p>
    `;

    const svg = stage.querySelector('#pl-svg');
    const statusEl = stage.querySelector('#pl-status');

    function render() {
      const crossingEdge = new Array(edges.length).fill(false);
      let crossings = 0;
      for (let i = 0; i < edges.length; i++) {
        for (let j = i + 1; j < edges.length; j++) {
          if (segmentsIntersect(edges[i], edges[j])) {
            crossingEdge[i] = true;
            crossingEdge[j] = true;
            crossings++;
          }
        }
      }

      const linesHtml = edges
        .map(([u, v], idx) => {
          const color = crossingEdge[idx] ? '#f43f5e' : '#10b981';
          return `<line x1="${nodes[u].x}" y1="${nodes[u].y}" x2="${nodes[v].x}" y2="${nodes[v].y}" stroke="${color}" stroke-width="${crossingEdge[idx] ? 1.8 : 2}" stroke-opacity="${crossingEdge[idx] ? 0.65 : 0.85}" />`;
        })
        .join('');

      const nodesHtml = nodes
        .map(
          (n, idx) =>
            `<circle data-node="${idx}" cx="${n.x}" cy="${n.y}" r="10" fill="#6366f1" stroke="#ffffff" stroke-width="2" class="cursor-grab active:cursor-grabbing" />`
        )
        .join('');

      svg.innerHTML = linesHtml + nodesHtml;
      statusEl.innerHTML =
        crossings === 0
          ? `<span class="text-emerald-600 dark:text-emerald-400 font-semibold">Planar embedding found (${nodes.length} vertices)! ∎</span>`
          : `Level ${level} (${nodes.length} vertices) · Edge crossings remaining: ${crossings}`;
    }

    function toSvgCoords(e) {
      const rect = svg.getBoundingClientRect();
      return {
        x: Math.max(16, Math.min(464, ((e.clientX - rect.left) / rect.width) * 480)),
        y: Math.max(16, Math.min(334, ((e.clientY - rect.top) / rect.height) * 350)),
      };
    }

    svg.addEventListener('pointerdown', (e) => {
      const circle = e.target.closest('circle[data-node]');
      if (!circle) return;
      dragging = +circle.dataset.node;
      svg.setPointerCapture(e.pointerId);
    });

    svg.addEventListener('pointermove', (e) => {
      if (dragging === null) return;
      const pt = toSvgCoords(e);
      nodes[dragging].x = pt.x;
      nodes[dragging].y = pt.y;
      render();
    });

    svg.addEventListener('pointerup', () => {
      dragging = null;
    });

    stage.querySelector('#pl-new').addEventListener('click', () => {
      buildGraph(5 + level * 2);
      render();
    });
    stage.querySelector('#pl-next').addEventListener('click', () => {
      level = level >= 5 ? 1 : level + 1;
      buildGraph(5 + level * 2);
      render();
    });

    buildGraph(5 + level * 2);
    render();
    return null;
  }

  // =========================================================================
  // 6. NONOGRAM (Math-Symbol Picross)
  // =========================================================================
  function mountNonogram(stage) {
    const PUZZLES = [
      {
        name: 'Pi (π)',
        grid: [
          [1, 1, 1, 1, 1],
          [0, 1, 0, 1, 0],
          [0, 1, 0, 1, 0],
          [0, 1, 0, 1, 0],
          [1, 0, 0, 0, 1],
        ],
      },
      {
        name: 'Sigma (∑)',
        grid: [
          [1, 1, 1, 1, 1],
          [0, 1, 0, 0, 0],
          [0, 0, 1, 0, 0],
          [0, 1, 0, 0, 0],
          [1, 1, 1, 1, 1],
        ],
      },
      {
        name: 'Plus-Minus (±)',
        grid: [
          [0, 0, 1, 0, 0],
          [1, 1, 1, 1, 1],
          [0, 0, 1, 0, 0],
          [0, 0, 0, 0, 0],
          [1, 1, 1, 1, 1],
        ],
      },
      {
        name: 'Lambda (λ)',
        grid: [
          [0, 1, 1, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 0],
          [0, 0, 0, 1, 0, 0, 0],
          [0, 0, 1, 0, 1, 0, 0],
          [0, 1, 0, 0, 0, 1, 0],
          [1, 0, 0, 0, 0, 0, 1],
          [1, 0, 0, 0, 0, 0, 1],
        ],
      },
      {
        name: 'Infinity (∞)',
        grid: [
          [0, 0, 0, 0, 0, 0, 0],
          [0, 1, 1, 0, 1, 1, 0],
          [1, 0, 0, 1, 0, 0, 1],
          [1, 0, 0, 1, 0, 0, 1],
          [0, 1, 1, 0, 1, 1, 0],
          [0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0],
        ],
      },
    ];

    let pIdx = 0;
    let markMode = false; // false = fill, true = X
    let state = [];

    function clues(arr) {
      const out = [];
      let run = 0;
      arr.forEach((v) => {
        if (v === 1) run++;
        else if (run > 0) {
          out.push(run);
          run = 0;
        }
      });
      if (run > 0) out.push(run);
      return out.length ? out : [0];
    }

    function sameClues(a, b) {
      return a.length === b.length && a.every((v, i) => v === b[i]);
    }

    function loadPuzzle(idx) {
      pIdx = idx % PUZZLES.length;
      const n = PUZZLES[pIdx].grid.length;
      state = Array.from({ length: n }, () => Array(n).fill(0)); // 0=empty, 1=fill, 2=X
      render();
    }

    stage.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">Math Nonogram</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Left-click to fill, right-click (or toggle Mark ×) to cross out empty squares. 2 1 means 2 filled squares, at least one gap, then 1 filled square.</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="ng-mode" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-200">Mode: Fill ■</button>
          <button id="ng-clear" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300">Clear</button>
          <button id="ng-next" type="button" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-medium">Next Symbol →</button>
        </div>
      </div>
      <div id="ng-board" class="overflow-x-auto flex justify-center"></div>
      <p id="ng-status" class="mt-4 font-mono text-xs text-center text-slate-500 dark:text-slate-400"></p>
    `;

    const boardEl = stage.querySelector('#ng-board');
    const statusEl = stage.querySelector('#ng-status');
    const modeBtn = stage.querySelector('#ng-mode');

    function render() {
      const target = PUZZLES[pIdx].grid;
      const n = target.length;
      const rowClues = target.map((r) => clues(r));
      const colClues = Array.from({ length: n }, (_, c) => clues(target.map((r) => r[c])));

      const rowOk = rowClues.map((rc, r) => sameClues(rc, clues(state[r].map((v) => (v === 1 ? 1 : 0)))));
      const colOk = colClues.map((cc, c) => sameClues(cc, clues(state.map((r) => (r[c] === 1 ? 1 : 0)))));
      const solved = rowOk.every(Boolean) && colOk.every(Boolean);

      let html = `<table class="border-separate border-spacing-1"><thead><tr><th></th>`;
      for (let c = 0; c < n; c++) {
        html += `<th class="align-bottom pb-1 font-mono text-[11px] leading-tight ${
          colOk[c] ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
        }">${colClues[c].join('<br/>')}</th>`;
      }
      html += `</tr></thead><tbody>`;

      for (let r = 0; r < n; r++) {
        html += `<tr><td class="pr-2 text-right font-mono text-[11px] whitespace-nowrap ${
          rowOk[r] ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
        }">${rowClues[r].join(' ')}</td>`;
        for (let c = 0; c < n; c++) {
          const val = state[r][c];
          html += `<td>
            <button
              type="button"
              data-r="${r}"
              data-c="${c}"
              class="ng-cell w-9 h-9 sm:w-10 sm:h-10 rounded-lg border font-mono text-xs flex items-center justify-center transition-colors ${
                val === 1
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400 hover:border-indigo-400'
              }"
            >${val === 2 ? '×' : ''}</button>
          </td>`;
        }
        html += `</tr>`;
      }
      html += `</tbody></table>`;
      boardEl.innerHTML = html;

      statusEl.innerHTML = solved
        ? `<span class="text-emerald-600 dark:text-emerald-400 font-semibold">Solved: ${PUZZLES[pIdx].name}! ∎</span>`
        : `Puzzle ${pIdx + 1} / ${PUZZLES.length} (${n}×${n})`;
    }

    boardEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.ng-cell');
      if (!btn) return;
      const r = +btn.dataset.r, c = +btn.dataset.c;
      if (markMode) state[r][c] = state[r][c] === 2 ? 0 : 2;
      else state[r][c] = state[r][c] === 1 ? 0 : 1;
      render();
    });

    boardEl.addEventListener('contextmenu', (e) => {
      const btn = e.target.closest('.ng-cell');
      if (!btn) return;
      e.preventDefault();
      const r = +btn.dataset.r, c = +btn.dataset.c;
      state[r][c] = state[r][c] === 2 ? 0 : 2;
      render();
    });

    modeBtn.addEventListener('click', () => {
      markMode = !markMode;
      modeBtn.textContent = markMode ? 'Mode: Mark ×' : 'Mode: Fill ■';
    });
    stage.querySelector('#ng-clear').addEventListener('click', () => loadPuzzle(pIdx));
    stage.querySelector('#ng-next').addEventListener('click', () => loadPuzzle(pIdx + 1));

    loadPuzzle(0);
    return null;
  }

  function initArcade() {
    if (!document.getElementById('arcade-tabs') || !document.getElementById('arcade-stage')) return;
    renderTabs();
    mountGame();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initArcade);
  } else {
    initArcade();
  }
})();
