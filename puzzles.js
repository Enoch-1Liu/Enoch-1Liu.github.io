const PUZZLES = [
  {
    topic: 'Probability',
    title: 'Uniform Draws Until Sum Exceeds 1',
    featured: true,
    prompt: String.raw`Let $U_1, U_2, \dots \stackrel{\text{i.i.d.}}{\sim} \text{Uniform}(0, 1)$. What is the expected number of draws $N$ needed for their sum $\sum_{i=1}^{N} U_i$ to exceed $1$?`,
    hint: String.raw`Compute $P(N > k) = P(U_1 + \dots + U_k \le 1)$ as the volume of a $k$-dimensional simplex, then use the tail-sum formula.`,
    solution: String.raw`The region $\{u_i \ge 0,\; \sum_{i=1}^k u_i \le 1\}$ is the standard $k$-simplex with volume $\frac{1}{k!}$, so $P(N > k) = \frac{1}{k!}$. Therefore,
    $$\mathbb{E}[N] = \sum_{k=0}^{\infty} P(N > k) = \sum_{k=0}^{\infty} \frac{1}{k!} = e \approx 2.71828.$$`,
  },
  {
    topic: 'Combinatorics',
    title: 'Ants on a Meter Stick',
    featured: true,
    prompt: String.raw`$100$ ants are placed at arbitrary positions on a $1$-meter stick, each facing either left or right. They all walk at $1\text{ m/min}$. Whenever two ants collide, both instantaneously reverse direction. What is the maximum time until all ants have fallen off the stick?`,
    hint: 'Does it matter whether two colliding ants bounce off each other or simply pass right through each other?',
    solution: String.raw`Since the ants are indistinguishable, an elastic collision is identical to two ants walking straight through each other without changing speed or direction. Thus the last ant leaves in at most $1$ minute.`,
  },
  {
    topic: 'Symmetry',
    title: 'The Lost Boarding Pass',
    featured: true,
    prompt: String.raw`$100$ passengers board a $100$-seat plane one by one. The first passenger loses their ticket and picks a seat uniformly at random. Every subsequent passenger takes their assigned seat if available, or picks a random open seat otherwise. What is the probability the $100\text{th}$ passenger gets their own seat?`,
    hint: 'Track only two special seats: Seat 1 and Seat 100. Every random choice is equally likely to hit either one.',
    solution: String.raw`Whenever a displaced passenger picks randomly, they either choose Seat $1$ (ending the chain so Passenger $100$ gets Seat $100$), choose Seat $100$ (so Passenger $100$ loses their seat), or pick another seat (continuing the process). By symmetry, Seat $1$ and Seat $100$ are equally likely to be taken first, so the probability is $\frac{1}{2}$.`,
  },
  {
    topic: 'Probability',
    title: 'Two-Head Streak in Fair Coin Flips',
    featured: false,
    prompt: String.raw`You flip a fair coin repeatedly until you see two consecutive Heads ($HH$). What is the expected number of flips?`,
    hint: String.raw`Let $E$ be the expected flips from the start, and condition on whether the first flip is $T$ or $H$ (and if $H$, what the second flip is).`,
    solution: String.raw`Conditioning on the first flips: with probability $\frac{1}{2}$ you get $T$ and restart ($1 + E$); with probability $\frac{1}{4}$ you get $HT$ and restart ($2 + E$); with probability $\frac{1}{4}$ you get $HH$ and finish ($2$). Solving
    $$E = \tfrac{1}{2}(1 + E) + \tfrac{1}{4}(2 + E) + \tfrac{1}{4}(2)$$
    gives $\frac{1}{4}E = \frac{3}{2}$, so $E = 6$ flips.`,
  },
  {
    topic: 'Combinatorics',
    title: 'Covering a Mutilated Chessboard',
    featured: false,
    prompt: String.raw`Remove two diagonally opposite corner squares from an $8 \times 8$ chessboard, leaving $62$ squares. Can the remaining board be tiled with $31$ standard $1 \times 2$ dominoes?`,
    hint: 'Color the board like a standard chessboard and count how many black and white squares remain.',
    solution: String.raw`Diagonally opposite corners have the same color, so removing them leaves $32$ squares of one color and $30$ of the other. Every $1 \times 2$ domino covers exactly one black and one white square, so $31$ dominoes must cover $31$ of each—impossible.`,
  },
  {
    topic: 'Game Theory',
    title: 'Coins on a Round Table',
    featured: false,
    prompt: String.raw`Two players take turns placing identical quarters flat on a circular table without overlapping existing coins. The last player able to place a coin wins. Who has a winning strategy?`,
    hint: 'Think about a symmetry strategy that mirrors your opponent’s every move.',
    solution: String.raw`Player 1 always wins by placing the first coin dead-center on the table. Thereafter, whenever Player 2 places a coin at position $(r, \theta)$, Player 1 mirrors it at $(r, \theta + \pi)$. By rotational symmetry, this mirror spot is guaranteed to be open.`,
  },
];

(function () {
  let activeTopic = 'All';
  let currentPuzzleIdx = 0;

  function renderLatex(el) {
    if (typeof renderMathInElement === 'function' && el) {
      renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true },
        ],
        throwOnError: false,
      });
    }
  }

  function getFilteredPuzzles(featuredOnly) {
    return PUZZLES.filter((p) => {
      if (featuredOnly && activeTopic === 'All' && !p.featured) return false;
      return activeTopic === 'All' || p.topic === activeTopic;
    });
  }

  function buildPuzzleBody(p, counterText) {
    return `
      <div class="flex items-center justify-between gap-2">
        <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">${p.topic}</span>
        ${counterText ? `<span class="font-mono text-xs text-slate-400 dark:text-slate-500">${counterText}</span>` : ''}
      </div>
      <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">${p.title}</h3>
      <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${p.prompt}</p>

      <div class="flex flex-wrap items-center gap-2.5 pt-2">
        <button type="button" class="toggle-hint-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors">
          Show Hint
        </button>
        <button type="button" class="toggle-solution-btn px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-medium hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
          Reveal Solution
        </button>
      </div>

      <div class="puzzle-hint hidden p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Hint:</span> ${p.hint}
      </div>
      <div class="puzzle-solution hidden p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
        <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">Solution</span>
        ${p.solution} <span class="float-right font-serif text-slate-400" aria-label="Q.E.D.">∎</span>
      </div>
    `;
  }

  function wireCardToggles(container) {
    container.querySelectorAll('.toggle-hint-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.puzzle-item') || container;
        const hintBox = card.querySelector('.puzzle-hint');
        if (!hintBox) return;
        const hidden = hintBox.classList.toggle('hidden');
        btn.textContent = hidden ? 'Show Hint' : 'Hide Hint';
      });
    });

    container.querySelectorAll('.toggle-solution-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.puzzle-item') || container;
        const solBox = card.querySelector('.puzzle-solution');
        if (!solBox) return;
        const hidden = solBox.classList.toggle('hidden');
        btn.textContent = hidden ? 'Reveal Solution' : 'Hide Solution';
      });
    });
  }

  function renderPuzzleFilters() {
    const container = document.getElementById('puzzle-filters');
    if (!container) return;

    const topics = ['All', ...new Set(PUZZLES.map((p) => p.topic))];
    container.innerHTML = topics
      .map((topic) => {
        const isActive = topic === activeTopic;
        return `
          <button
            type="button"
            data-topic="${topic}"
            class="puzzle-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 text-slate-600 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500'
            }"
          >
            ${topic}
          </button>
        `;
      })
      .join('');

    container.querySelectorAll('.puzzle-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.getAttribute('data-topic');
        currentPuzzleIdx = 0;
        renderPuzzleFilters();
        renderAllPuzzleViews();
      });
    });
  }

  // Single-card mode (index.html)
  function renderSinglePuzzle() {
    const card = document.getElementById('puzzle-card');
    if (!card) return;
    const featuredOnly = card.dataset.featured === 'true';
    const list = getFilteredPuzzles(featuredOnly);
    if (!list.length) return;

    currentPuzzleIdx = currentPuzzleIdx % list.length;
    const p = list[currentPuzzleIdx];

    card.innerHTML = buildPuzzleBody(p, `${currentPuzzleIdx + 1} / ${list.length}`);
    renderLatex(card);
    wireCardToggles(card);
  }

  // Full grid archive mode (puzzles.html)
  function renderPuzzlesGrid() {
    const grid = document.getElementById('puzzles-grid');
    if (!grid) return;
    const list = getFilteredPuzzles(false);

    grid.innerHTML = list
      .map(
        (p, idx) => `
        <article class="puzzle-item p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/75 backdrop-blur-sm space-y-4">
          ${buildPuzzleBody(p, `#${idx + 1}`)}
        </article>
      `
      )
      .join('');

    renderLatex(grid);
    wireCardToggles(grid);
  }

  function renderAllPuzzleViews() {
    renderSinglePuzzle();
    renderPuzzlesGrid();
  }

  function initPuzzleWidget() {
    if (!document.getElementById('puzzle-card') && !document.getElementById('puzzles-grid')) return;

    renderPuzzleFilters();
    renderAllPuzzleViews();

    const nextBtn = document.getElementById('puzzle-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const card = document.getElementById('puzzle-card');
        const featuredOnly = card?.dataset.featured === 'true';
        const list = getFilteredPuzzles(featuredOnly);
        if (!list.length) return;
        currentPuzzleIdx = (currentPuzzleIdx + 1) % list.length;
        renderSinglePuzzle();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPuzzleWidget);
  } else {
    initPuzzleWidget();
  }
})();
