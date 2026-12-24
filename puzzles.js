(function () {
  let activeTopic = 'All';
  let currentPuzzleIdx = 0;
  let searchQuery = '';
  let dropdownOpen = false;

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
    if (typeof PUZZLES === 'undefined' || !Array.isArray(PUZZLES)) return [];
    return PUZZLES.filter((p) => {
      if (featuredOnly && activeTopic === 'All' && !p.featured) return false;
      return activeTopic === 'All' || p.topic === activeTopic;
    });
  }

  function renderPuzzleFilters() {
    const container = document.getElementById('puzzle-filters');
    if (!container || typeof PUZZLES === 'undefined') return;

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
        searchQuery = '';
        const input = document.getElementById('puzzle-search');
        if (input) input.value = '';
        renderPuzzleFilters();
        renderSinglePuzzle();
        renderDropdownList();
      });
    });
  }

  function renderDropdownList() {
    const listEl = document.getElementById('puzzle-dropdown');
    const card = document.getElementById('puzzle-card');
    if (!listEl || !card) return;

    const featuredOnly = card.dataset.featured === 'true';
    const list = getFilteredPuzzles(featuredOnly);
    const q = searchQuery.trim().toLowerCase();

    const matches = list
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => !q || p.title.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q));

    if (!matches.length) {
      listEl.innerHTML = `<div class="px-4 py-3 text-xs font-mono text-slate-400 dark:text-slate-500">No matching puzzles.</div>`;
      return;
    }

    listEl.innerHTML = matches
      .map(({ p, idx }) => {
        const isCurrent = idx === currentPuzzleIdx;
        return `
          <button
            type="button"
            data-idx="${idx}"
            class="puzzle-option w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 text-sm transition-colors ${
              isCurrent
                ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }"
          >
            <span class="truncate">
              <span class="font-mono text-xs text-slate-400 dark:text-slate-500 mr-2">#${idx + 1}</span>${p.title}
            </span>
            <span class="shrink-0 px-2 py-0.5 rounded-md font-mono text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">${p.topic}</span>
          </button>
        `;
      })
      .join('');
  }

  function setDropdownOpen(open) {
    const listEl = document.getElementById('puzzle-dropdown');
    if (!listEl) return;
    dropdownOpen = open;
    listEl.classList.toggle('hidden', !open);
    if (open) renderDropdownList();
  }

  function renderSinglePuzzle() {
    const card = document.getElementById('puzzle-card');
    if (!card) return;
    const featuredOnly = card.dataset.featured === 'true';
    const isArchive = card.dataset.mode === 'archive';
    const list = getFilteredPuzzles(featuredOnly);

    if (!list.length) {
      card.innerHTML = `<p class="text-sm text-slate-500 dark:text-slate-400">No puzzles found for this topic.</p>`;
      return;
    }

    currentPuzzleIdx = ((currentPuzzleIdx % list.length) + list.length) % list.length;
    const p = list[currentPuzzleIdx];

    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">${p.topic}</span>
        <span class="font-mono text-xs text-slate-400 dark:text-slate-500">${currentPuzzleIdx + 1} / ${list.length}</span>
      </div>
      <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">${p.title}</h3>
      <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${p.prompt}</p>

      <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2">
        <div class="flex flex-wrap items-center gap-2.5">
          <button type="button" class="toggle-hint-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors">
            Show Hint
          </button>
          <button type="button" class="toggle-solution-btn px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-medium hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
            Reveal Solution
          </button>
        </div>

        ${
          list.length > 1
            ? `<div class="flex items-center gap-2">
                ${
                  isArchive
                    ? `<button type="button" class="puzzle-prev-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors">← Prev</button>`
                    : ''
                }
                <button type="button" class="puzzle-next-btn px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors">
                  ${isArchive ? 'Next →' : 'Next Puzzle →'}
                </button>
              </div>`
            : ''
        }
      </div>

      <div class="puzzle-hint hidden p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Hint:</span> ${p.hint}
      </div>
      <div class="puzzle-solution hidden p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
        <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">Solution</span>
        ${p.solution} <span class="float-right font-serif text-slate-400" aria-label="Q.E.D.">∎</span>
      </div>
    `;

    renderLatex(card);

    const hintBtn = card.querySelector('.toggle-hint-btn');
    const solBtn = card.querySelector('.toggle-solution-btn');
    const hintBox = card.querySelector('.puzzle-hint');
    const solBox = card.querySelector('.puzzle-solution');

    if (hintBtn && hintBox) {
      hintBtn.addEventListener('click', () => {
        const hidden = hintBox.classList.toggle('hidden');
        hintBtn.textContent = hidden ? 'Show Hint' : 'Hide Hint';
      });
    }
    if (solBtn && solBox) {
      solBtn.addEventListener('click', () => {
        const hidden = solBox.classList.toggle('hidden');
        solBtn.textContent = hidden ? 'Reveal Solution' : 'Hide Solution';
      });
    }

    const prevBtn = card.querySelector('.puzzle-prev-btn');
    const nextBtn = card.querySelector('.puzzle-next-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentPuzzleIdx = (currentPuzzleIdx - 1 + list.length) % list.length;
        renderSinglePuzzle();
        if (dropdownOpen) renderDropdownList();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentPuzzleIdx = (currentPuzzleIdx + 1) % list.length;
        renderSinglePuzzle();
        if (dropdownOpen) renderDropdownList();
      });
    }
  }

  function initPuzzlePicker() {
    const picker = document.getElementById('puzzle-picker');
    const searchInput = document.getElementById('puzzle-search');
    const toggleBtn = document.getElementById('puzzle-picker-toggle');
    const dropdown = document.getElementById('puzzle-dropdown');
    const randomBtn = document.getElementById('puzzle-random-btn');

    if (!picker || !searchInput || !dropdown) return;

    searchInput.addEventListener('focus', () => setDropdownOpen(true));
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      setDropdownOpen(true);
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => setDropdownOpen(!dropdownOpen));
    }

    dropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('.puzzle-option');
      if (!opt) return;
      currentPuzzleIdx = Number(opt.dataset.idx);
      searchQuery = '';
      searchInput.value = '';
      setDropdownOpen(false);
      renderSinglePuzzle();
    });

    document.addEventListener('click', (e) => {
      if (dropdownOpen && !picker.contains(e.target)) {
        setDropdownOpen(false);
      }
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        searchInput.blur();
      }
    });

    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        const card = document.getElementById('puzzle-card');
        const list = getFilteredPuzzles(card?.dataset.featured === 'true');
        if (list.length <= 1) return;
        let next = currentPuzzleIdx;
        while (next === currentPuzzleIdx) {
          next = Math.floor(Math.random() * list.length);
        }
        currentPuzzleIdx = next;
        renderSinglePuzzle();
        if (dropdownOpen) renderDropdownList();
      });
    }
  }

  function initPuzzleWidget() {
    if (!document.getElementById('puzzle-card')) return;
    renderPuzzleFilters();
    renderSinglePuzzle();
    initPuzzlePicker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPuzzleWidget);
  } else {
    initPuzzleWidget();
  }
})();
