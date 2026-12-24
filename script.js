const SITE_CONFIG = {
  personal: {
    name: 'Enoch Liu',
    initials: 'EL',
    role: 'Mathematics, Statistics & Quantitative Modeling',
    availability: 'Working on projects!',
    tagline:
      'Transforming complex and abstract mathematical concepts into real-world solutions',
    email: 'enochliu2024@gmail.com',
    githubUrl: 'https://github.com/Enoch-1Liu',
    linkedinUrl: 'https://www.linkedin.com/in/enoch-liu1',
    formspreeEndpoint: '',
  },

  toolkit: [
    {
      category: 'Probability & Theory',
      symbol: 'ℙ',
      items: [
        'Stochastic Processes',
        'Measure & Probability',
        'Linear Algebra',
        'Real Analysis',
        'Optimization',
      ],
    },
    {
      category: 'Algebra & Discrete Math',
      symbol: 'ℤ',
      items: [
        'Group Theory',
        'Abstract Algebra',
        'Combinatorics',
        'Graph Theory',
        'Number Theory',
      ],
    },
    {
      category: 'Languages & Computing',
      symbol: '>_',
      items: ['Python', 'R', 'SQL', 'C++ (Learning)', 'Git/GitHub', 'LaTeX'],
    },
    {
      category: 'Libraries & Tools',
      symbol: 'λ',
      items: [
        'NumPy',
        'SciPy',
        'pandas',
        'statsmodels',
        'scikit-learn',
        'matplotlib',
        'manim',
      ],
    },
  ],

  projects: [
    {
      title: 'SAIR Understanding Challenge',
      tag: 'Discovery',
      year: 'In Progress',
      yearColor: 'green', // options: green, blue, amber, rose, purple, slate
      summary:
        "I'll be participating in the SAIRxSIG Understanding Challenge Season 1 online! This is a challenge to understand difficult proofs or ideas in math and to use these discoveries in new ways. If you want to join my team, send me a message!",
      tools: ['AI', 'Lean', 'Mathematical Proofs'],
      githubUrl: 'https://github.com/SAIRcompetition/understanding-challenge-season1',
      pdfUrl: '',
      demoUrl: '',
      featured: true,
    },
    {
      title: 'Fourier Analysis Visualization',
      tag: 'Visualization',
      year: 'November 2026',
      yearColor: 'amber',
      summary:
        'Final project for CIS1051, this project created a visualization of the Fourier Transform using the manim package (developed by 3Blue1Brown). We also created a side project in streamlit that helped visualize simple graphs (2D, 3D, Matrices).',
      tools: ['Python', 'manimgl', 'streamlit', 'Jupyter Notebook'],
      githubUrl: 'https://github.com/Enoch-1Liu/CIS1051-Final-Project',
      pdfUrl: '',
      demoUrl: 'https://youtu.be/ECz5qeTp8z0',
      featured: true,
    },
    {
      title: 'Erdős–Rényi Graph Modelling',
      tag: 'Simulation',
      year: 'July 2026',
      yearColor: 'amber',
      summary:
        'Used Monte-Carlo simulations to relate the G(n,p) (probabilistic) model to the G(n,M) (deterministic) model',
      tools: ['Python', 'Jupyter Notebook', 'NumPy', 'NetworkX'],
      githubUrl: 'https://github.com/Enoch-1Liu/Erdos-Renyi',
      pdfUrl: '',
      demoUrl: '',
      featured: true,
    },
    {
      title: 'Abstract Algebra & the Rubiks Cube',
      tag: 'Algebra',
      year: 'February 2026',
      yearColor: 'amber',
      summary:
        "Introduction to group theory and a little connection to the Rubik's Cube.",
      tools: ['Abstract Algebra', 'Group Theory', 'LaTeX'],
      githubUrl: '',
      pdfUrl: 'pdfs/algebra-cube.pdf',
      demoUrl: '',
      featured: true,
    },
    {
      title: 'Monte Carlo Simulation Engine',
      tag: 'Simulation',
      year: '2025',
      yearColor: 'amber',
      summary:
        'Placeholder Project',
      tools: ['Python', 'NumPy', 'SciPy', 'Monte Carlo'],
      githubUrl: '',
      pdfUrl: '',
      demoUrl: '',
      featured: false,
    },
    {
      title: 'Causal Inference & Propensity Matching',
      tag: 'Causal Inference',
      year: '2024',
      yearColor: 'amber',
      summary:
        'Placeholder Project',
      tools: ['R', 'tidyverse', 'GLMs', 'LaTeX'],
      githubUrl: '',
      pdfUrl: '',
      demoUrl: '',
      featured: false,
    },
  ],
    puzzles: [
    {
      topic: 'Probability',
      title: 'Uniform Draws Until Sum Exceeds 1',
      prompt: String.raw`Let $U_1, U_2, \dots \stackrel{\text{i.i.d.}}{\sim} \text{Uniform}(0, 1)$. What is the expected number of draws $N$ needed for their sum $\sum_{i=1}^{N} U_i$ to exceed $1$?`,
      hint: String.raw`Compute $P(N > k) = P(U_1 + \dots + U_k \le 1)$ as the volume of a $k$-dimensional simplex, then use the tail-sum formula.`,
      solution: String.raw`The region $\{u_i \ge 0,\; \sum_{i=1}^k u_i \le 1\}$ is the standard $k$-simplex with volume $\frac{1}{k!}$, so $P(N > k) = \frac{1}{k!}$. Therefore,
      $$\mathbb{E}[N] = \sum_{k=0}^{\infty} P(N > k) = \sum_{k=0}^{\infty} \frac{1}{k!} = e \approx 2.71828.$$`,
    },
    {
      topic: 'Combinatorics',
      title: 'Ants on a Meter Stick',
      prompt:
        '100 ants are placed at arbitrary positions on a 1-meter stick, each facing either left or right. They all walk at 1 m/min. Whenever two ants collide, both instantaneously reverse direction. What is the maximum time until all ants have fallen off the stick?',
      hint:
        'Does it matter whether two colliding ants bounce off each other or simply pass right through each other?',
      solution:
        'Since the ants are indistinguishable, an elastic collision is identical to two ants walking straight through each other without changing speed or direction. Thus the last ant leaves in at most 1 minute (the time for an ant at one end to walk the full 1 meter).',
    },
    {
      topic: 'Symmetry',
      title: 'The Lost Boarding Pass',
      prompt:
        '100 passengers board a 100-seat plane one by one. The first passenger loses their ticket and picks a seat uniformly at random. Every subsequent passenger takes their assigned seat if available, or picks a random open seat otherwise. What is the probability the 100th passenger gets their own seat?',
      hint:
        'Track only two special seats: Seat 1 and Seat 100. Every random choice is equally likely to hit either one.',
      solution:
        'Whenever a displaced passenger picks randomly, they either choose Seat 1 (ending the chain so Passenger 100 gets Seat 100), choose Seat 100 (so Passenger 100 loses their seat), or pick another seat (continuing the process). By symmetry, Seat 1 and Seat 100 are equally likely to be taken first, so the probability is 1/2.',
    },
  ],
  timeline: [
    {
      period: 'Upcoming — Summer 2027',
      type: 'Internship',
      role: 'Operations Intern',
      organization: 'Susquehanna International Group',
      logo: 'images/sig-logo.png',
      logoWhiteBg: false,
      highlights: [
        "I will be joining SIG in their Bala-Cynwyd office this upcoming summer on the Operations team.",
      ],
    },
    {
      period: 'September 2026 — Present',
      type: 'Research',
      role: 'Research Assistant',
      organization: 'Data Science Institute - Fox School of Business at Temple University',
      logo: 'images/sods-logo.png',
      logoWhiteBg: true,
      highlights: [
        "Working on AI variance of medical jargon outputs from discharge notes using GPT5.2's OpenAI API, measuring usability of AI in identifying missed diagnostic opportunities. ",
        'Building a model collapse test, using compact LLMs in DNA sequencing of certain diseases.',
      ],
    },
    {
      period: 'Summer 2026',
      type: 'Internship',
      role: 'Actuarial Consulting Intern',
      organization: 'WTW',
      logo: 'images/wtw-logo.png',
      logoWhiteBg: false,
      highlights: [
        "Worked on defined benefit (pension) plans totalling ~200,000 participants, using WTW's proprietary actuarial software and Excel for funding and accounting liability calculations.",
        'Worked on Gain/Loss analysis, identifying expected vs. actual liability differences and built a Python script to automate manual work, increasing efficiency by 25% in analysis.',
        'On the ADG-East team based in the Philadelphia office.',
      ],
    },
    {
      period: '2024 — 2028',
      type: 'Education',
      role: 'Education',
      organization: "B.A. in Mathematics @ Temple University (2026-2028), B.S. in Mathematics & Data Science (Double Major) @ Saint Joseph's University (2024-2026)",
      logo: 'images/temple-logo.png',
      logoWhiteBg: false,
      highlights: [
        'Coursework: Real Analysis, Linear Algebra, Probability Theory, Stochastic Processes, Abstract Algebra, Complex Analysis, Calculus I-III, Numerical Analysis, Mathematical Optimization (+ Convex Analysis)',
        
      ],
    },
    {
      period: 'Summer 2025',
      type: 'Research',
      role: 'Research Assistant',
      organization: 'Department of Mathematics and Department of Finance @ SJU',
      logo: 'images/sju-logo.png',
      logoWhiteBg: false,
      highlights: [
        'Conducted statistical research improving confidence interval estimate for the coefficient of variation (specifical inverse coefficient of variation (ICV)). Testing for ICV under non-normality, non-independent and non-identically distributed observations.',
        'Used Monte-Carlo simulations on various measurement devices in R.',
        'Developed a Python web scraper for the Finance Department to analyze ~400 Form 10K documents of USA-based energy firms, identifying patent trends related to the 2015 Paris Agreement (treaty to reduce manage climate change).',
      ],
      linkUrl: 'https://enoch-1liu.github.io/interests.html',
      linkLabel: 'Other Experiences/Interests',
    }, 
  ],
  interests: [
    {
      title: 'Movies and TV Shows',
      badge: 'Film',
      description: "I enjoy watching movies (and the occasional tv show). My favorite movies include Saving Private Ryan, Kiki's Delivery Service, Forrest Gump, Shawshank Redemption, and more. For tv shows, I enjoyed Breaking Bad, Suits, and Band of Brothers.",
    },
    {
      title: 'Piano',
      badge: 'Instrument',
      description: 'I have played piano for 12+ years, mostly classical piano. I occasionally play for events (weddings, holidays). My favorite composers include Chopin, Liszt, Rachmaninoff, and others.',
      notes: ['Op. 21 No. 5: Lilacs', 'Bénédiction de Dieu dans la solitude'],
    },
    {
      title: 'Photography',
      badge: 'Hobby',
      description: 'I am a (very) amateur photographer, mainly into car and nature photography. I try to get out the house and take photos whenever possible, and love to bring my camera when I travel. I like playing around with Photoshop and Lightroom (editing with no rhyme or rhythm).',
      notes: ['Cars', 'Nature'],
      linkUrl: 'https://vsco.co/qwasount/gallery',
      linkLabel: 'VSCO Portfolio',
    },
    {
      title: 'Cars & Racing',
      badge: 'Vehicles',
      description: "I'm a huge fan of cars and racing. I especially love Porsches, mostly the 911 series. I enjoy watching IMSA, WEC, Nürburgring 24 Hours, and recently, F1. I particularly enjoy watching the GT3 Class. I also started sim racing, and my favorite track is Spa-Francorchamps.",
      notes: ['997.2 911 Turbo S', 'BMW M4 GT3 Evo', '992.1 911 S/T', '991.2 911 GT2RS'],
    },
  ],
  participation: [
    {
      period: 'August 2024 — May 2026',
      type: 'Club / Leadership',
      role: 'Undergraduate Fellow',
      organization: 'Institute of Clinical Bioethics (ICB) @ SJU',
      highlights: [
        'Lead coordinator for the Mobile Health Promoter, one of five pop-up health clinics organized by the ICB',
        'The ICB provides free pop-up health clinics for underserved and underinsured populations in the Greater Philadelphia region. I led a team of 20 in the Mobile Promoter, which specializes in moving to a new location every event.',
        'On the interview committee (five people) in charge of accepting applications, interviewing and approving prospective fellows joining the ICB.',
        'Presented two poster publications in New Orleans for the American Heart Association Scientific Session, November 2025.',
      ],
    },
    {
      period: '2020 — Present',
      type: 'Volunteer',
      role: 'Pianist',
      organization: 'Chinese Christian Church and Center',
      highlights: [
        'Worship team member.',
      ],
    },
  ],
};

const DISTRIBUTIONS = {
  normal: {
    filename: 'normal_density.R',
    formula: String.raw`f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left(-\tfrac{1}{2}\left(\tfrac{x-\mu}{\sigma}\right)^2\right)`,
    baseMu: 0,
    baseSigma: 1.0,
    density: (x, mu, sigma) => {
      const z = (x - mu) / sigma;
      return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
    },
  },
  skewed: {
    filename: 'lognormal_pdf.R',
    formula: String.raw`f(x) = \frac{1}{x\sigma\sqrt{2\pi}} \exp\!\left(-\frac{(\ln x - \mu)^2}{2\sigma^2}\right)`,
    baseMu: 0.4,
    baseSigma: 0.8,
    density: (x, mu, sigma) => {
      const u = x + 3.2;
      if (u <= 0.05) return 0;
      const z = (Math.log(u) - (mu * 0.35 + 0.5)) / (sigma * 0.65);
      return Math.exp(-0.5 * z * z) / (u * sigma * 0.65 * Math.sqrt(2 * Math.PI));
    },
  },
  bimodal: {
    filename: 'gaussian_mixture.R',
    formula: String.raw`f(x) = \pi_1\,\mathcal{N}(\mu_1, \sigma_1^2) + \pi_2\,\mathcal{N}(\mu_2, \sigma_2^2)`,
    baseMu: 0,
    baseSigma: 1.0,
    density: (x, mu, sigma) => {
      const s = Math.max(0.45, sigma * 0.68);
      const g1 = Math.exp(-0.5 * Math.pow((x - (mu - 1.45)) / s, 2)) / (s * Math.sqrt(2 * Math.PI));
      const g2 = Math.exp(-0.5 * Math.pow((x - (mu + 1.45)) / s, 2)) / (s * Math.sqrt(2 * Math.PI));
      return 0.5 * (g1 + g2);
    },
  },
};

let activeDistKey = 'normal';
let activeTag = 'All';
let toastTimer = null;

function updateDistributionPlot() {
  const d = DISTRIBUTIONS[activeDistKey] || DISTRIBUTIONS.normal;
  const muSlider = document.getElementById('slider-mu');
  const sigmaSlider = document.getElementById('slider-sigma');

  const mu = muSlider ? parseFloat(muSlider.value) : d.baseMu;
  const sigma = sigmaSlider ? parseFloat(sigmaSlider.value) : d.baseSigma;

  const width = 360;
  const baseline = 112;
  const topY = 18;
  const xMin = -4.5;
  const xMax = 4.5;
  const samples = 110;

  const points = [];
  let maxVal = 0;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const yVal = d.density(x, mu, sigma);
    if (yVal > maxVal) maxVal = yVal;
    points.push({ x, yVal });
  }
  maxVal = Math.max(maxVal, 1e-4);

  const toSvgX = (x) => 16 + ((x - xMin) / (xMax - xMin)) * (width - 32);
  const toSvgY = (yVal) => baseline - (yVal / maxVal) * (baseline - topY);

  const strokePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toSvgX(p.x).toFixed(1)} ${toSvgY(p.yVal).toFixed(1)}`)
    .join(' ');
  const fillPath = `${strokePath} L ${toSvgX(xMax).toFixed(1)} ${baseline} L ${toSvgX(xMin).toFixed(1)} ${baseline} Z`;

  const strokeEl = document.getElementById('dist-stroke-path');
  const fillEl = document.getElementById('dist-fill-path');
  const guideEl = document.getElementById('dist-mean-guide');
  const muLabel = document.getElementById('dist-mu-label');
  const leftLabel = document.getElementById('dist-left-label');
  const rightLabel = document.getElementById('dist-right-label');

  if (strokeEl) strokeEl.setAttribute('d', strokePath);
  if (fillEl) fillEl.setAttribute('d', fillPath);

  const meanX = Math.min(340, Math.max(20, toSvgX(mu)));
  const leftX = Math.min(330, Math.max(24, toSvgX(mu - sigma)));
  const rightX = Math.min(336, Math.max(30, toSvgX(mu + sigma)));

  if (guideEl) {
    guideEl.setAttribute('x1', meanX.toFixed(1));
    guideEl.setAttribute('x2', meanX.toFixed(1));
  }
  if (muLabel) muLabel.setAttribute('x', meanX.toFixed(1));
  if (leftLabel) leftLabel.setAttribute('x', leftX.toFixed(1));
  if (rightLabel) rightLabel.setAttribute('x', rightX.toFixed(1));

  const fn = document.getElementById('dist-filename');
  const fm = document.getElementById('dist-formula');
  const muVal = document.getElementById('slider-mu-val');
  const sigmaVal = document.getElementById('slider-sigma-val');
  const statMu = document.getElementById('stat-mu');
  const statSigma = document.getElementById('stat-sigma');
  const statPeak = document.getElementById('stat-peak');
  if (statPeak) statPeak.textContent = maxVal.toFixed(2);

  if (fn) fn.textContent = d.filename;
  if (fm) {
  if (typeof katex !== 'undefined') {
    katex.render(d.formula, fm, { displayMode: false, throwOnError: false });
  } else {
    fm.textContent = d.formula;
  }
}
  if (muVal) muVal.textContent = mu.toFixed(1);
  if (sigmaVal) sigmaVal.textContent = sigma.toFixed(1);
  if (statMu) statMu.textContent = mu.toFixed(2);
  if (statSigma) statSigma.textContent = sigma.toFixed(2);
}

function initDistributionControls() {
  const muSlider = document.getElementById('slider-mu');
  const sigmaSlider = document.getElementById('slider-sigma');

  document.querySelectorAll('.dist-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-dist');
      const d = DISTRIBUTIONS[key];
      if (!d) return;

      activeDistKey = key;
      document.querySelectorAll('.dist-btn').forEach((b) => {
        const active = b === btn;
        b.className = active
          ? 'dist-btn px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm transition-all'
          : 'dist-btn px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all';
      });

      if (muSlider) muSlider.value = String(d.baseMu);
      if (sigmaSlider) sigmaSlider.value = String(d.baseSigma);
      updateDistributionPlot();
    });
  });

  if (muSlider) muSlider.addEventListener('input', updateDistributionPlot);
  if (sigmaSlider) sigmaSlider.addEventListener('input', updateDistributionPlot);
  updateDistributionPlot();
}

function showToast(message) {
  try {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toast-message');
    if (!toast || !msg) return;
    msg.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2800);
  } catch (e) {}
}

function copyEmailFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast('Email copied to clipboard'),
      () => execCopyFallback(text)
    );
    return;
  }
  execCopyFallback(text);
}

function execCopyFallback(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast('Email copied to clipboard');
  } catch (e) {
    showToast('Could not copy email');
  } finally {
    document.body.removeChild(textarea);
  }
}

function renderToolkit() {
  const grid = document.getElementById('toolkit-grid');
  if (!grid) return;
  grid.innerHTML = SITE_CONFIG.toolkit
    .map(
      (group) => `
      <div class="p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/75 backdrop-blur-sm">
        <div class="flex items-center gap-3 mb-4">
          <span class="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-mono text-sm font-bold">${group.symbol}</span>
          <h3 class="font-display text-lg font-bold text-slate-900 dark:text-white">${group.category}</h3>
        </div>
        <div class="flex flex-wrap gap-2">
          ${group.items
            .map(
              (item) =>
                `<span class="px-3 py-1.5 rounded-lg font-mono text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/70">${item}</span>`
            )
            .join('')}
        </div>
      </div>
    `
    )
    .join('');
}

function renderProjectFilters() {
  const container = document.getElementById('project-filters');
  if (!container) return;
  const tags = ['All', ...new Set(SITE_CONFIG.projects.map((p) => p.tag))];
  container.innerHTML = tags
    .map((tag) => {
      const isActive = tag === activeTag;
      return `
        <button
          type="button"
          data-tag="${tag}"
          class="project-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
            isActive
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'border border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 text-slate-600 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500'
          }"
        >
          ${tag}
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('.project-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTag = btn.getAttribute('data-tag');
      renderProjectFilters();
      renderProjects();
    });
  });
}

const YEAR_BADGE_COLORS = {
  green: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  blue: 'bg-sky-500/10 text-sky-700 dark:text-sky-400',
  amber: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  rose: 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
  purple: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
  slate: 'bg-slate-500/10 text-slate-700 dark:text-slate-300',
};

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  const featuredOnly = grid.dataset.featured === 'true';

  const filtered = SITE_CONFIG.projects.filter((p) => {
    if (featuredOnly && activeTag === 'All' && !p.featured) return false;
    return activeTag === 'All' || p.tag === activeTag;
  });

  grid.innerHTML = filtered
    .map((project) => {
      const isInProgress = String(project.year).trim().toLowerCase() === 'in progress';
      const colorKey = project.yearColor || (isInProgress ? 'green' : 'blue');
      const yearBadgeClass = YEAR_BADGE_COLORS[colorKey] || YEAR_BADGE_COLORS.blue;

      return `
      <article class="flex flex-col justify-between p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/75 hover:border-indigo-400/60 dark:hover:border-indigo-500/60 hover:shadow-lg hover:shadow-slate-200/40 dark:hover:shadow-black/40 transition-all backdrop-blur-sm">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">${project.tag}</span>
            <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold ${yearBadgeClass}">${project.year}</span>
          </div>
          <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white mb-2.5">${project.title}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">${project.summary}</p>
        </div>

        <div class="space-y-4">
          <div class="flex flex-wrap gap-1.5">
            ${project.tools
              .map(
                (t) =>
                  `<span class="px-2.5 py-1 rounded-md font-mono text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${t}</span>`
              )
              .join('')}
          </div>

          <div class="pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-2.5">
            ${
              project.pdfUrl
                ? `<a
                    href="${project.pdfUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                  >
                    PDF Writeup
                  </a>`
                : ''
            }
            ${
              project.githubUrl
                ? `<a
                    href="${project.githubUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-white transition-colors"
                  >
                    GitHub
                  </a>`
                : ''
            }
            ${
              project.demoUrl
                ? `<a
                    href="${project.demoUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors"
                  >
                    Demo
                  </a>`
                : ''
            }
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

let currentPuzzleIdx = 0;

function renderPuzzle() {
  const card = document.getElementById('puzzle-card');
  if (!card || !Array.isArray(SITE_CONFIG.puzzles) || !SITE_CONFIG.puzzles.length) return;
  const p = SITE_CONFIG.puzzles[currentPuzzleIdx];

  card.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">${p.topic}</span>
      <span class="font-mono text-xs text-slate-400 dark:text-slate-500">${currentPuzzleIdx + 1} / ${SITE_CONFIG.puzzles.length}</span>
    </div>
    <h3 class="font-display text-xl font-bold text-slate-900 dark:text-white">${p.title}</h3>
    <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${p.prompt}</p>

    <div class="flex flex-wrap items-center gap-2.5 pt-2">
      <button id="toggle-hint-btn" type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors">
        Show Hint
      </button>
      <button id="toggle-solution-btn" type="button" class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white font-mono text-xs font-medium hover:bg-slate-800 dark:hover:bg-indigo-500 transition-colors">
        Reveal Solution
      </button>
    </div>

    <div id="puzzle-hint" class="hidden p-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
      <span class="font-mono font-semibold text-indigo-600 dark:text-indigo-400">Hint:</span> ${p.hint}
    </div>
    <div id="puzzle-solution" class="hidden p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
      <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">Solution</span>
      ${p.solution} <span class="float-right font-serif text-slate-400" aria-label="Q.E.D.">∎</span>
    </div>
  `;

  renderMath(card);
  const hintBtn = document.getElementById('toggle-hint-btn');
  const solBtn = document.getElementById('toggle-solution-btn');
  const hintBox = document.getElementById('puzzle-hint');
  const solBox = document.getElementById('puzzle-solution');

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
}

function initPuzzleWidget() {
  renderPuzzle();
  const nextBtn = document.getElementById('puzzle-next-btn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentPuzzleIdx = (currentPuzzleIdx + 1) % SITE_CONFIG.puzzles.length;
      renderPuzzle();
    });
  }
}

function renderTimeline() {
  const container = document.getElementById('experience-timeline');
  if (!container) return;

  container.innerHTML = SITE_CONFIG.timeline
    .map(
      (item) => `
      <div class="relative pl-8 sm:pl-10">
        ${
          item.logo
            ? `<div class="absolute -left-5 top-4 w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex items-center justify-center ${
                item.logoWhiteBg ? 'bg-white p-1' : 'bg-transparent'
              }">
                <img src="${item.logo}" alt="${item.organization} logo" class="w-full h-full ${
                  item.logoWhiteBg ? 'object-contain' : 'object-cover scale-[1.03]'
                }" loading="lazy" />
              </div>`
            : `<span class="absolute -left-[7px] top-6 w-3 h-3 rounded-full bg-indigo-600 dark:bg-indigo-400 ring-4 ring-slate-100 dark:ring-slate-950" aria-hidden="true"></span>`
        }

        <div class="p-5 sm:p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/75 backdrop-blur-sm">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
            <span class="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">${item.period}</span>
            <span class="font-mono text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">${item.type}</span>
          </div>
          <h3 class="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">${item.role}</h3>
          <p class="text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">${item.organization}</p>
          <ul class="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed list-disc pl-4">
            ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>
      </div>
    `
    )
    .join('');
}
function renderInterests() {
  const grid = document.getElementById('interests-grid');
  if (!grid || !Array.isArray(SITE_CONFIG.interests)) return;

  grid.innerHTML = SITE_CONFIG.interests
    .map(
      (item) => `
      <article class="p-6 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/75 backdrop-blur-sm flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <h2 class="font-display text-xl font-bold text-slate-900 dark:text-white">${item.title}</h2>
            <span class="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">${item.badge}</span>
          </div>
          <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">${item.description}</p>
        </div>

        <div class="space-y-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
          ${
            Array.isArray(item.notes) && item.notes.length
              ? `<div class="flex flex-wrap gap-1.5">
                  ${item.notes
                    .map(
                      (note) =>
                        `<span class="px-2.5 py-1 rounded-md font-mono text-[11px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${note}</span>`
                    )
                    .join('')}
                </div>`
              : ''
          }
          ${
            item.linkUrl
              ? `<a
                  href="${item.linkUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  ${item.linkLabel || 'View Portfolio'} →
                </a>`
              : ''
          }
        </div>
      </article>
    `
    )
    .join('');
}
function renderParticipation() {
  const container = document.getElementById('participation-timeline');
  if (!container || !Array.isArray(SITE_CONFIG.participation)) return;
  container.innerHTML = SITE_CONFIG.participation
    .map(
      (item) => `
      <div class="relative pl-8 sm:pl-10">
        <span class="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-indigo-600 dark:bg-indigo-400 ring-4 ring-slate-50 dark:ring-[#070b14]"></span>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
          <span class="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">${item.period}</span>
          <span class="font-mono text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">${item.type}</span>
        </div>
        <h3 class="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">${item.role}</h3>
        <p class="text-sm font-medium text-slate-600 dark:text-slate-400 mb-3">${item.organization}</p>
        <ul class="space-y-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed list-disc pl-4">
          ${item.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');
}

function initControls() {
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('enoch-portfolio-theme', isDark ? 'dark' : 'light');
      } catch (e) {}
    });
  }

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');
  if (mobileBtn && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      if (openIcon) openIcon.classList.toggle('hidden', open);
      if (closeIcon) closeIcon.classList.toggle('hidden', !open);
      mobileBtn.setAttribute('aria-expanded', String(open));
    };
    mobileBtn.addEventListener('click', () => setOpen(mobileMenu.classList.contains('hidden')));
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }

  initDistributionControls();

  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => copyEmailFallback(SITE_CONFIG.personal.email));
  }

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const endpoint = SITE_CONFIG.personal.formspreeEndpoint;

      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ name, email, subject, message }),
          });
          if (res.ok) {
            form.reset();
            showToast('Message sent successfully!');
          } else {
            showToast('Submission failed. Please email directly.');
          }
        } catch (err) {
          showToast('Network error. Please email directly.');
        }
      } else {
        const body = `Hi ${SITE_CONFIG.personal.name},\n\n${message}\n\n— ${name} (${email})`;
        window.location.href = `mailto:${encodeURIComponent(
          SITE_CONFIG.personal.email
        )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showToast('Opening your email client...');
      }
    });
  }
}

function hilbertPoints(x0, y0, xi, xj, yi, yj, n, pts) {
  if (n <= 0) {
    pts.push([x0 + (xi + yi) / 2, y0 + (xj + yj) / 2]);
  } else {
    hilbertPoints(x0, y0, yi / 2, yj / 2, xi / 2, xj / 2, n - 1, pts);
    hilbertPoints(x0 + xi / 2, y0 + xj / 2, xi / 2, xj / 2, yi / 2, yj / 2, n - 1, pts);
    hilbertPoints(x0 + xi / 2 + yi / 2, y0 + xj / 2 + yj / 2, xi / 2, xj / 2, yi / 2, yj / 2, n - 1, pts);
    hilbertPoints(x0 + xi / 2 + yi, y0 + xj / 2 + yj, -yi / 2, -yj / 2, -xi / 2, -xj / 2, n - 1, pts);
  }
}

function dragonPoints(iterations) {
  let pts = [
    [0, 0],
    [1, 0],
  ];
  for (let iter = 0; iter < iterations; iter++) {
    const next = [pts[0]];
    let dir = 1;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[i + 1];
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      const dx = (bx - ax) / 2;
      const dy = (by - ay) / 2;
      next.push(dir === 1 ? [mx - dy, my + dx] : [mx + dy, my - dx]);
      next.push(pts[i + 1]);
      dir *= -1;
    }
    pts = next;
  }
  return pts;
}

function buildDividerSVG(type) {
  if (type === 'hilbert') {
    const pts = [];
    hilbertPoints(0, 0, 28, 0, 0, 28, 3, pts);
    const d = pts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${(x + 2).toFixed(1)},${(y + 2).toFixed(1)}`)
      .join(' ');
    return `
      <svg viewBox="0 0 32 32" class="w-7 h-7 shrink-0 text-slate-400 dark:text-slate-600">
        <path d="${d}" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" stroke-linejoin="miter" />
      </svg>`;
  }

  if (type === 'dragon') {
    const raw = dragonPoints(7);
    const xs = raw.map((p) => p[0]);
    const ys = raw.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const scale = 26 / Math.max(maxX - minX, maxY - minY);
    const w = (maxX - minX) * scale + 6;
    const h = (maxY - minY) * scale + 6;
    const d = raw
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${((x - minX) * scale + 3).toFixed(1)},${((y - minY) * scale + 3).toFixed(1)}`)
      .join(' ');
    return `
      <svg viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" class="h-7 w-auto shrink-0 text-slate-400 dark:text-slate-600">
        <path d="${d}" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round" />
      </svg>`;
  }

  // Default: sinc(x) = sin(x)/x
  const samples = 140;
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const t = -5 * Math.PI + (10 * Math.PI * i) / samples;
    const y = Math.abs(t) < 1e-6 ? 1 : Math.sin(t) / t;
    const sx = (i / samples) * 160;
    const sy = 22 - y * 17;
    pts.push(`${i === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
  }
  return `
    <svg viewBox="0 0 160 28" class="w-36 h-7 shrink-0 text-slate-400 dark:text-slate-600">
      <path d="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
    </svg>`;
}

function renderMathDividers() {
  document.querySelectorAll('.math-divider').forEach((el) => {
    const type = el.dataset.curve || 'sinc';
    el.className = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 my-2';
    el.innerHTML = `
      <div class="h-px flex-1 bg-slate-200/80 dark:bg-slate-800/80"></div>
      ${buildDividerSVG(type)}
      <div class="h-px flex-1 bg-slate-200/80 dark:bg-slate-800/80"></div>
    `;
  });
}

function renderMath(el) {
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

const MATH_EQUATIONS = [
  String.raw`f(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)`,
  String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`,
  String.raw`\mathbb{E}[X] = \int_{-\infty}^{\infty} x\,f(x)\,dx`,
  String.raw`\operatorname{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2`,
  String.raw`\hat{y} = X\hat{\beta},\quad \hat{\beta} = (X^{\top}X)^{-1}X^{\top}y`,
  String.raw`\nabla \ell(\theta) = 0`,
  String.raw`\operatorname{Gal}(K/\mathbb{Q}) \cong (\mathbb{Z}/m\mathbb{Z})^{\times}`,
  String.raw`\mathcal{F}\{g\}(f) = \int_{-\infty}^{\infty} g(t)\,e^{-2\pi i f t}\,dt`,
  String.raw`e^{i\pi} + 1 = 0`,
];


function initMathBackground() {
  const canvas = document.getElementById('math-bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let time = 0;

  const symbols = ['∑', '∫', 'π', 'σ', 'μ', 'λ', '∇', '∂', '∞', '≈'];
  const particles = Array.from({ length: 20 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00016,
    vy: -0.00007 - Math.random() * 0.00014,
    char: symbols[i % symbols.length],
    size: 13 + Math.random() * 13,
    alpha: 0.07 + Math.random() * 0.09,
  }));

  let eqLayer = document.getElementById('math-eq-layer');
  if (!eqLayer) {
    eqLayer = document.createElement('div');
    eqLayer.id = 'math-eq-layer';
    eqLayer.className = 'fixed inset-0 pointer-events-none z-0 overflow-hidden select-none';
    eqLayer.setAttribute('aria-hidden', 'true');
    canvas.insertAdjacentElement('afterend', eqLayer);
  }
  eqLayer.innerHTML = '';

  const equations = MATH_EQUATIONS.map((latex, i) => {
    const el = document.createElement('span');
    el.className = 'absolute left-0 top-0 whitespace-nowrap text-indigo-600 dark:text-indigo-400';
    el.style.fontSize = `${12 + (i % 2) * 2}px`;
    el.style.opacity = String(0.11 + (i % 3) * 0.03);
    el.style.willChange = 'transform';

    if (typeof katex !== 'undefined') {
      katex.render(latex, el, { displayMode: false, throwOnError: false });
    } else {
      el.textContent = latex;
    }

    eqLayer.appendChild(el);

    return {
      el,
      x: (i + 0.5) / MATH_EQUATIONS.length,
      y: 0.16 + ((i * 0.19) % 0.68),
      vx: (i % 2 === 0 ? 1 : -1) * (0.00007 + (i % 3) * 0.000025),
      vy: Math.sin(i * 1.7) * 0.00003,
    };
  });

  const nodes = Array.from({ length: 16 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00014,
    vy: (Math.random() - 0.5) * 0.00014,
  }));

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    const isDark = document.documentElement.classList.contains('dark');
    ctx.clearRect(0, 0, width, height);

    const gridColor = isDark ? 'rgba(148, 163, 184, 0.045)' : 'rgba(15, 23, 42, 0.04)';
    const curveColor = isDark ? 'rgba(129, 140, 248, 0.14)' : 'rgba(79, 70, 229, 0.10)';
    const nodeColor = isDark ? 'rgba(52, 211, 153, 0.18)' : 'rgba(5, 150, 105, 0.14)';
    const symbolRgb = isDark ? '148, 163, 184' : '51, 65, 85';
    const eqRgb = isDark ? '129, 140, 248' : '79, 70, 229';

    // 1. Coordinate grid
    const step = 64;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // 2. Drifting Gaussian bell curve
    ctx.strokeStyle = curveColor;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const mu = width * (0.5 + 0.18 * Math.sin(time * 0.00025));
    const sigma = Math.max(width * 0.14, 140);
    const baseline = height * 0.8;
    const amp = Math.min(height * 0.28, 210);
    for (let x = 0; x <= width; x += 6) {
      const z = (x - mu) / sigma;
      const y = baseline - amp * Math.exp(-0.5 * z * z);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 3. Scatter nodes & links
    nodes.forEach((n) => {
      n.x = (n.x + n.vx + 1) % 1;
      n.y = (n.y + n.vy + 1) % 1;
    });
    ctx.strokeStyle = isDark ? 'rgba(99, 102, 241, 0.06)' : 'rgba(79, 70, 229, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = (nodes[i].x - nodes[j].x) * width;
        const dy = (nodes[i].y - nodes[j].y) * height;
        if (dx * dx + dy * dy < 150 * 150) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x * width, nodes[i].y * height);
          ctx.lineTo(nodes[j].x * width, nodes[j].y * height);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = nodeColor;
    nodes.forEach((n) => {
      ctx.beginPath();
      ctx.arc(n.x * width, n.y * height, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. Floating math symbols
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    particles.forEach((p) => {
      p.x = (p.x + p.vx + 1) % 1;
      p.y = (p.y + p.vy + 1) % 1;
      ctx.font = `${p.size}px "JetBrains Mono", monospace`;
      ctx.fillStyle = `rgba(${symbolRgb}, ${isDark ? p.alpha : p.alpha * 0.85})`;
      ctx.fillText(p.char, p.x * width, p.y * height);
    });

    // 5. Moving equations
    // 5. Moving equations (KaTeX DOM layer)
    equations.forEach((eq, idx) => {
      eq.x += eq.vx;
      eq.y += eq.vy + Math.sin(time * 0.0004 + idx) * 0.00004;
      if (eq.x > 1.15) eq.x = -0.2;
      if (eq.x < -0.2) eq.x = 1.15;
      if (eq.y > 0.95) eq.y = 0.08;
      if (eq.y < 0.08) eq.y = 0.95;

      eq.el.style.transform = `translate3d(${(eq.x * width).toFixed(1)}px, ${(eq.y * height).toFixed(1)}px, 0)`;
    });


    time += 16;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const toggleVisibility = () => {
    const show = window.scrollY > 240;
    btn.classList.toggle('opacity-0', !show);
    btn.classList.toggle('translate-y-3', !show);
    btn.classList.toggle('pointer-events-none', !show);
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


document.addEventListener('DOMContentLoaded', () => {
  try { renderToolkit(); } catch (e) { console.error('Toolkit render error:', e); }
  try { renderProjectFilters(); } catch (e) { console.error('Filter render error:', e); }
  try { renderProjects(); } catch (e) { console.error('Projects render error:', e); }
  try { renderInterests(); } catch (e) { console.error('Interests render error:', e); }
  try { renderParticipation(); } catch (e) { console.error('Participation render error:', e); }
  try { initPuzzleWidget(); } catch (e) {console.error('Puzzle render error:', e); }
  try { renderTimeline(); } catch (e) { console.error('Timeline render error:', e); }
  try { initControls(); } catch (e) { console.error('Controls init error:', e); }
  try { initMathBackground(); } catch (e) { console.error('Canvas init error:', e); }
  try { renderMathDividers(); } catch (e) {console.error('Dividers render error:', e); }
  try { renderMath(document.body); } catch (e) {console.error('LaTeX render error:', e); }
  try { initBackToTop(); } catch (e) {console.error('Back to top button render error:', e); }

  try {
    const footer = document.getElementById('footer-copyright');
    if (footer) {
      footer.innerHTML = `© ${new Date().getFullYear()} ${SITE_CONFIG.personal.name}. All rights reserved. Last Updated December 2026.`;
    }
  } catch (e) {}
});
