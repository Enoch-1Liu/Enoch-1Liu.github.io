# Personal Website Overview & Maintenance Guide

This guide provides a complete overview of your personal portfolio website (`Enoch-1Liu.github.io`) and explains how to update every section, add new content, and customize the design in the future.

---

## 1. Tech Stack & Architecture

Your website is a static multi-page site hosted on **GitHub Pages**. It requires no build step or backend server—changes pushed to your repository go live automatically.

* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (loaded via CDN) paired with `style.css` for custom animations and scrollbars.
* **Typography:** **Computer Modern Serif** (LaTeX font) for headings and body text, and **JetBrains Mono** for code, tags, and mathematical labels.
* **Theme:** Light & Dark mode toggle (`darkMode: 'class'`), automatically saved in the visitor's browser via `localStorage` (`enoch-portfolio-theme`).
* **Data-Driven Content:** Most dynamic sections (Toolkit, Projects, Timeline, Interests, Participation) are powered by a single `SITE_CONFIG` object inside `script.js`.

---

## 2. Repository Structure

```text
Enoch-1Liu.github.io/
├── index.html           # Main landing page (Hero, About, Toolkit, Featured Projects, Timeline, Contact)
├── projects.html        # Full archive of all projects with category filtering
├── interests.html       # Hobbies/Interests, Participation timeline, and Calendar Polyomino Puzzle
├── style.css            # Custom animations, transitions, and scrollbar styles
├── script.js            # Central SITE_CONFIG data, dynamic renderers, math canvas, dividers, & theme logic
├── calendar-puzzle.js   # Interactive Calendar Polyomino Puzzle logic
├── pdfs/                # Folder for project writeups and documents (e.g., algebra-cube.pdf)
└── images/              # Folder for company/school logos used in the timeline (e.g., sig-logo.png)
```

> **Important GitHub Pages Rule:** File paths on GitHub Pages are **case-sensitive**. If your file is named `pdfs/algebra-cube.pdf`, linking to `pdfs/Algebra-Cube.pdf` will result in a 404 error. Always match the exact capitalization.

---

## 3. How to Update Content (via `script.js`)

For day-to-day updates, you will spend 90% of your time editing the `SITE_CONFIG` object at the top of `script.js`.

### A. Personal Details & Contact Form
Update your email, social links, or optional Formspree endpoint in `SITE_CONFIG.personal`:

```javascript
personal: {
  name: "Enoch Liu",
  email: "enochliu2024@gmail.com",
  linkedin: "https://www.linkedin.com/in/enoch-liu1",
  github: "https://github.com/Enoch-1Liu",
  formspreeEndpoint: "" // Optional: paste a Formspree URL to submit without opening an email client
}
```
*Note: Also update any hardcoded `mailto:` or social links in `index.html` if your email or handles ever change.*

### B. Mathematical & Coding Toolkit
Add or edit skill groups in `SITE_CONFIG.toolkit`. Each object creates a card in the Toolkit section:

```javascript
toolkit: [
  {
    symbol: "∑",
    category: "Mathematics & Theory",
    items: ["Linear Algebra", "Abstract Algebra", "Probability Theory", "Real Analysis"]
  }
]
```

### C. Adding or Updating Projects
Add a new object to `SITE_CONFIG.projects`. Updating this array automatically updates **both** the Featured Projects section on `index.html` and the full archive on `projects.html`.

```javascript
{
  title: "Algebra Cube Writeup",
  tag: "Algebra",                  // Used for the filter buttons
  year: "In Progress",             // "In Progress" automatically turns green
  yearColor: "green",              // Optional override: 'green', 'blue', 'amber', 'rose', 'purple', 'slate'
  summary: "Mathematical exploration of the algebraic properties and symmetries of the cube.",
  tools: ["Abstract Algebra", "Group Theory", "LaTeX"],
  githubUrl: "https://github.com/Enoch-1Liu",
  pdfUrl: "pdfs/algebra-cube.pdf", // Drop the PDF into the pdfs/ folder first
  demoUrl: "",                     // Leave empty "" if there is no live demo
  featured: true                   // true = shows on index.html; false = only shows on projects.html
}
```

### D. Experience & Education Timeline (with Company Logos)
Edit `SITE_CONFIG.timeline` to add internships, research, or degrees.

1. Save the company or university logo (PNG/SVG/JPG) in the `images/` folder.
2. Reference it in the `logo` field. If you leave `logo: ""` blank, it will fall back to the default indigo dot.

```javascript
{
  period: "Summer 2026",
  type: "Internship",
  role: "Quantitative / Trading Intern",
  organization: "Susquehanna International Group (SIG)",
  logo: "images/sig-logo.png",     // Path to logo in images/ folder (or "" for default dot)
  highlights: [
    "Incoming summer intern in financial markets.",
    "Add additional bullet points as needed."
  ]
}
```

### E. Interests & Participation (`interests.html`)
* **Hobbies/Interests:** Edit `SITE_CONFIG.interests` to update the cards in `#interests-grid`.
* **Participation & Leadership:** Edit `SITE_CONFIG.participation` to update the non-technical timeline in `#participation-timeline`. It uses the exact same structure (`period`, `type`, `role`, `organization`, `highlights`) as the main timeline.

---

## 4. How to Update Static Text & Layout (HTML Files)

Some sections are written directly in HTML rather than `script.js`:

* **Hero Section (`index.html`):** Edit your status badge (`#hero-status`), role (`#hero-role`), tagline (`#hero-tagline`), and CTA buttons directly inside the first `<section>` of `index.html`.
* **About Bio (`index.html`):** Edit the paragraphs inside `<div id="about-bio">` in `<section id="about">`.
* **Navigation Bar (`index.html`, `projects.html`, `interests.html`):** If you add a brand-new page (e.g., `notes.html`), remember to add the link to **both** the desktop `<nav>` and the `#mobile-menu` `<nav>` in all HTML files so navigation stays consistent.
* **Footer Copyright:** Update the year inside `<p id="footer-copyright">` across your HTML files.

---

## 5. Customizing Interactive Features & Visuals

### Interactive Probability Density Plot (`index.html` & `script.js`)
Located in the Hero section of `index.html`, this widget lets visitors switch between Normal, Skewed, and Bimodal distributions and adjust $\mu$ (shift) and $\sigma$ (spread) via sliders.
* To adjust slider ranges or defaults, edit `<input id="slider-mu">` and `<input id="slider-sigma">` in `index.html`.
* To modify the curve formulas or displayed stats, edit the distribution plotting function in `script.js`.

### Mathematical Section Dividers (`index.html` & `script.js`)
Sections can be separated by mathematically generated SVG curves. Place any of the following `<div>` elements between `<section>` tags:

```html
<div class="math-divider" data-curve="sinc" aria-hidden="true"></div>
<div class="math-divider" data-curve="hilbert" aria-hidden="true"></div>
<div class="math-divider" data-curve="dragon" aria-hidden="true"></div>
```

### Calendar Polyomino Puzzle (`interests.html` & `calendar-puzzle.js`)
The interactive puzzle on `interests.html` is self-contained in `calendar-puzzle.js` and `<section id="calendar-puzzle">`.
* To move it to another page, include `<script src="calendar-puzzle.js" defer></script>` in that page's `<head>` and copy the `<section id="calendar-puzzle">` block.

### Background Math Canvas (`script.js`)
The floating math symbols and grid are rendered on `<canvas id="math-bg-canvas">`.
* To change the symbols or density, edit the `symbols` array and particle count inside `initMathCanvas()` in `script.js`.
* To disable the canvas completely on a page, remove the `<canvas id="math-bg-canvas">` tag from that HTML file.

### Fonts & Theme Colors (`<head>` & `style.css`)
* **Fonts:** Loaded in the `<head>` of each HTML file and configured in the `tailwind.config` script block (`display`, `sans`, `mono`).
* **Global Text Size / Tweaks:** Add custom CSS rules to `style.css` (e.g., `body { font-size: 17px; }` if you want to adjust the base size of Computer Modern).

---

## 6. Deploying Changes to GitHub Pages

1. Save your edits locally (or edit directly in the GitHub web interface).
2. Commit and push your changes to the `main` branch of `Enoch-1Liu.github.io`:
   ```bash
   git add .
   git commit -m "Update projects and timeline"
   git push origin main
   ```
3. Wait 1–2 minutes for GitHub Pages to rebuild.
4. **Hard-refresh** your browser (`Cmd + Shift + R` on Mac, `Ctrl + Shift + R` on Windows) if you don't see your changes immediately due to browser caching.