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
