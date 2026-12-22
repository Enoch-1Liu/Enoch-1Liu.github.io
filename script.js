const SITE_CONFIG = {
  personal: {
    name: "Enoch Liu",
    email: "enochliu2024@gmail.com",
    linkedin: "https://www.linkedin.com/in/enoch-liu1",
    github: "https://github.com/Enoch-1Liu",
    formspreeEndpoint: "" // Optional: paste Formspree URL here
  },
  toolkit: [
    {
      category: "Mathematics & Theory",
      items: ["Linear Algebra", "Abstract Algebra", "Real Analysis", "Probability Theory", "Combinatorics", "Differential Equations"]
    },
    {
      category: "Statistics & Modeling",
      items: ["Bayesian Inference", "Regression Analysis", "Time Series", "Monte Carlo Methods", "Causal Inference", "Hypothesis Testing"]
    },
    {
      category: "Computation & Tools",
      items: ["Python (NumPy / SciPy / Pandas)", "R / Tidyverse", "SQL", "LaTeX", "Git & GitHub", "HTML / CSS / JS"]
    }
  ],
  projects: [
    {
      title: "Algebra Cube",
      category: "Algebra",
      featured: true,
      summary: "Mathematical exploration and structured writeup examining the algebraic properties and symmetries of the cube.",
      tags: ["Abstract Algebra", "Group Theory", "PDF Writeup"],
      links: [
        { label: "Read Writeup (PDF)", url: "pdfs/algebra-cube.pdf", external: true }
      ]
    },
    {
      title: "Bayesian Hierarchical Modeling",
      category: "Statistics",
      featured: true,
      summary: "Multi-level Bayesian model using MCMC sampling to quantify uncertainty across grouped observations and compare posterior predictive checks.",
      tags: ["Bayesian", "MCMC", "R / Python"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/Enoch-1Liu", external: true }
      ]
    },
    {
      title: "Time Series Forecasting Study",
      category: "Probability",
      featured: true,
      summary: "Comparative evaluation of ARIMA, exponential smoothing, and state-space models using rolling-origin cross-validation.",
      tags: ["Time Series", "Forecasting", "Python"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/Enoch-1Liu", external: true }
      ]
    },
    {
      title: "Monte Carlo Simulation Engine",
      category: "Probability",
      featured: false,
      summary: "Stochastic simulation framework for estimating tail probabilities, confidence intervals, and convergence rates via variance reduction.",
      tags: ["Monte Carlo", "Simulation", "SciPy"],
      links: [
        { label: "GitHub Repo", url: "https://github.com/Enoch-1Liu", external: true }
      ]
    }
  ],
  timeline: [
    {
      date: "Present",
      title: "Mathematics & Statistics Portfolio",
      desc: "Publishing independent writeups, statistical modeling experiments, and quantitative projects on GitHub Pages."
    },
    {
      date: "Academic",
      title: "Quantitative Coursework & Research",
      desc: "Focused on probability, statistical inference, linear/abstract algebra, and applied computational modeling."
    }
  ]
};

// Theme toggle
function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const syncLabel = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = dark ? "Light" : "Dark";
  };
  syncLabel();
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncLabel();
  });
}

// Render Toolkit
function renderToolkit() {
  const el = document.getElementById("toolkit-grid");
  if (!el) return;
  el.innerHTML = SITE_CONFIG.toolkit.map(group => `
    <div class="card toolkit-card">
      <h3>${group.category}</h3>
      <div class="tag-list">
        ${group.items.map(i => `<span class="tag">${i}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

// Render Projects (supports featured-only mode on index.html)
function renderProjects(filter = "All", featuredOnly = false) {
  const el = document.getElementById("projects-grid");
  if (!el) return;
  const items = SITE_CONFIG.projects.filter(p => {
    if (featuredOnly && !p.featured) return false;
    return filter === "All" || p.category === filter;
  });
  el.innerHTML = items.map(p => `
    <article class="card project-card">
      <div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="project-meta">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="project-links">
        ${p.links.map(l => `<a href="${l.url}" ${l.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>${l.label} →</a>`).join("")}
      </div>
    </article>
  `).join("");
}

function initProjectFilters() {
  const bar = document.getElementById("filter-bar");
  const grid = document.getElementById("projects-grid");
  if (!bar || !grid) return;
  const featuredOnly = grid.dataset.featured === "true";
  const categories = ["All", ...new Set(SITE_CONFIG.projects.map(p => p.category))];
  bar.innerHTML = categories.map((c, idx) =>
    `<button class="filter-btn ${idx === 0 ? "active" : ""}" data-filter="${c}">${c}</button>`
  ).join("");
  bar.addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter, featuredOnly);
  });
  renderProjects("All", featuredOnly);
}

// Render Timeline
function renderTimeline() {
  const el = document.getElementById("timeline");
  if (!el) return;
  el.innerHTML = SITE_CONFIG.timeline.map(item => `
    <div class="timeline-item">
      <div class="timeline-date">${item.date}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </div>
  `).join("");
}

// Interactive Distribution Plot
function initDistPlot() {
  const svg = document.getElementById("dist-svg");
  if (!svg) return;
  const specs = {
    normal: {
      title: "N(μ = 0, σ² = 1)",
      mu: "0.00", sigma: "1.00", skew: "0.00",
      fn: x => Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)
    },
    skewed: {
      title: "Gamma(k = 2.5, θ = 1)",
      mu: "2.50", sigma: "1.58", skew: "1.26",
      fn: x => {
        const u = x + 3.5;
        if (u <= 0) return 0;
        return 0.22 * Math.pow(u, 1.5) * Math.exp(-u / 1.15);
      }
    },
    bimodal: {
      title: "0.5 N(−1.6, 0.7) + 0.5 N(1.6, 0.7)",
      mu: "0.00", sigma: "1.75", skew: "0.00",
      fn: x => {
        const g = (v, m, s) => Math.exp(-0.5 * Math.pow((v - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI));
        return 0.5 * g(x, -1.6, 0.7) + 0.5 * g(x, 1.6, 0.7);
      }
    }
  };

  function draw(key) {
    const s = specs[key];
    document.getElementById("dist-title").textContent = s.title;
    document.getElementById("stat-mu").textContent = s.mu;
    document.getElementById("stat-sigma").textContent = s.sigma;
    document.getElementById("stat-skew").textContent = s.skew;

    const w = 360, h = 150, pad = 16;
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const x = -4 + (8 * i) / 120;
      const y = s.fn(x);
      pts.push({ x, y });
    }
    const maxY = Math.max(...pts.map(p => p.y), 0.01);
    const toX = x => pad + ((x + 4) / 8) * (w - pad * 2);
    const toY = y => h - pad - (y / maxY) * (h - pad * 2);

    const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(" ");
    const area = `${line} L${toX(4).toFixed(1)},${(h - pad).toFixed(1)} L${toX(-4).toFixed(1)},${(h - pad).toFixed(1)} Z`;

    svg.innerHTML = `
      <defs>
        <linearGradient id="distGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="var(--border)" stroke-width="1"/>
      <path d="${area}" fill="url(#distGrad)"/>
      <path d="${line}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
    `;
  }

  document.querySelectorAll(".dist-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".dist-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      draw(btn.dataset.dist);
    });
  });
  draw("normal");
}

// Copy Email & Contact Form
function initContact() {
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(SITE_CONFIG.personal.email);
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    });
  }
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.location.href = `mailto:${SITE_CONFIG.personal.email}?subject=${subject}&body=${body}`;
  });
}

// Subtle Math Canvas Background
function initMathCanvas() {
  const canvas = document.getElementById("math-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const symbols = ["∑", "∫", "π", "σ", "μ", "λ", "∇", "∂", "∞", "≈"];
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function init() {
    resize();
    particles = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      sym: symbols[Math.floor(Math.random() * symbols.length)],
      size: 13 + Math.random() * 14
    }));
  }

  function draw() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    ctx.clearRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = dark ? "rgba(148,163,184,0.06)" : "rgba(15,23,42,0.045)";
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Floating math symbols
    ctx.fillStyle = dark ? "rgba(129,140,248,0.16)" : "rgba(79,70,229,0.11)";
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;
      if (p.y < -20) p.y = h + 20;
      if (p.y > h + 20) p.y = -20;
      ctx.font = `${p.size}px ui-monospace, monospace`;
      ctx.fillText(p.sym, p.x, p.y);
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  init();
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  try { initTheme(); } catch {}
  try { renderToolkit(); } catch {}
  try { initProjectFilters(); } catch {}
  try { renderTimeline(); } catch {}
  try { initDistPlot(); } catch {}
  try { initContact(); } catch {}
  try { initMathCanvas(); } catch {}
});
