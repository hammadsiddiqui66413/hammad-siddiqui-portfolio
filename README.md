# M. Hammad Siddiqui — Portfolio

Personal portfolio for **M. Hammad Siddiqui**, Software Engineer (Lahore, Pakistan).
It is a single-page site built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide React. It deploys to GitHub Pages with GitHub Actions.

- **Expected URL:** `https://hammadsiddiqui66413.github.io/hammad-siddiqui-portfolio/`
- **No backend or database.** Everything is static.

---

## Quick start

Requirements: **Node.js 20+** (22 recommended) and npm.

```bash
npm install
npm run dev        # http://localhost:5173/
```

| Command           | What it does                                                                  |
| ----------------- | ----------------------------------------------------------------------------- |
| `npm run dev`     | Starts the dev server at `/` (no subpath).                                    |
| `npm run build`   | Builds to `dist/` with base path `/hammad-siddiqui-portfolio/`.               |
| `npm run preview` | Serves the build at `http://localhost:4173/hammad-siddiqui-portfolio/`.       |
| `npm run assets`  | Regenerates the CV PDF, Open Graph image and Apple touch icon (see below).    |

---

## Project structure

```
src/
  components/
    Navbar.jsx  Hero.jsx  About.jsx  Projects.jsx  ProjectCard.jsx
    Experience.jsx  Skills.jsx  Practices.jsx  Education.jsx  Languages.jsx
    Contact.jsx  Footer.jsx
    ui/        Button, Reveal (scroll animation), SectionHeader
    visuals/   RequestSchematic (Fig. 01), RecruitmentVisual (Fig. 02),
               DistributionVisual (Fig. 03), GridGuides
  data/        ← ALL CONTENT LIVES HERE
    personal.js    name, contact, summary, hero and contact copy, config flags
    about.js       introduction and focus areas
    projects.js    project showcase
    experience.js  employment timeline
    skills.js      skill categories and engineering practices
    education.js   education and languages
    navigation.js  nav items
  hooks/       useActiveSection, useScrolled
  lib/paths.js withBase(): resolves /public files against Vite's BASE_URL
  styles/index.css  design tokens (@theme) and base styles
public/
  cv/M-Hammad-Siddiqui-CV.pdf   ← downloadable CV (generated)
  favicon.svg  apple-touch-icon.png  og-image.png  robots.txt
scripts/
  build-assets.mjs              ← generates CV PDF + OG image from src/data
  templates/cv.mjs  templates/og.mjs
.github/workflows/deploy.yml
```

---

## Editing content

All copy is in `src/data/`. Components only handle presentation.

### Configurable placeholders (currently hidden)

| Setting              | File                    | Current state                                                                    |
| -------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| GitHub profile       | `src/data/personal.js`  | Set to github.com/hammadsiddiqui66413. Use `''` to hide it.                     |
| Availability badge   | `src/data/personal.js`  | `availability.show: false`. Set it to `true` to show the label in the hero.      |
| Retailync link       | `src/data/projects.js`  | `url: ''`. Add a URL and `urlLabel` to show a link.                              |

Empty values are never rendered as broken or placeholder links.

### Adding a project

Append an object to `src/data/projects.js` with the same shape as the existing entries.
Set `visual` to `'recruitment'`, `'distribution'` or `'none'`. You can also add a new composition in `src/components/visuals/` and register it in `ProjectCard.jsx`.

---

## The CV (single source of truth)

`public/cv/M-Hammad-Siddiqui-CV.pdf` is **generated from the same data files** as the website (`personal.js`, `experience.js`, `skills.js`, `education.js`), so the site and CV stay consistent.

After changing any content, regenerate it:

```bash
npm run assets
```

This needs a Chromium-based browser (Chrome, Edge or Chromium). The script looks in common install locations. To point it elsewhere:

```bash
CHROME_PATH="/path/to/chrome" npm run assets
```

The CV is an ATS-friendly layout: one column, real selectable text, standard headings, and no graphics or skill ratings.
Commit the regenerated PDF. The deploy workflow publishes whatever is in `public/`.

The Download CV buttons link to `${import.meta.env.BASE_URL}cv/M-Hammad-Siddiqui-CV.pdf`, so the download works both locally (`/`) and on GitHub Pages (`/hammad-siddiqui-portfolio/`).

---

## Deploying to GitHub Pages

1. **Create the repository** `hammad-siddiqui-portfolio` on GitHub (public, or private on a plan that supports Pages).
2. **Push the code:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/hammadsiddiqui66413/hammad-siddiqui-portfolio.git
   git push -u origin main
   ```
3. **Enable Pages with Actions.** Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. The **Deploy to GitHub Pages** workflow runs on every push to `main`. You can also run it manually from the **Actions** tab.
   When it finishes, the site is live at `https://hammadsiddiqui66413.github.io/hammad-siddiqui-portfolio/`.

### How the base path works

- `vite.config.js` uses base `/` for `npm run dev`. For `build` and `preview` it uses `BASE_PATH` (default `/hammad-siddiqui-portfolio/`).
- The workflow sets `BASE_PATH=/<repo-name>/` and `VITE_SITE_URL=https://<owner>.github.io/<repo-name>/` automatically. If you rename the repository, nothing needs editing.
- `VITE_SITE_URL` fills the canonical, Open Graph and JSON-LD URLs in `index.html`. For local builds it comes from `.env`.

### Custom domain or user site

If you deploy to `https://username.github.io/` (a repo named `username.github.io`) or to a custom domain, build with `BASE_PATH=/`. In the workflow, set `BASE_PATH: /` and adjust `VITE_SITE_URL`. For a custom domain, also add `public/CNAME`.

---

## Design system

Aesthetic direction: **"engineering broadsheet"**. Editorial serif typography over architectural grid lines, with technical figures in place of screenshots.

| Token            | Value                      | Use                                   |
| ---------------- | -------------------------- | ------------------------------------- |
| `ink-950`        | `#0c0d0b`                  | Page background (warm charcoal)       |
| `ink-900 / 850`  | `#121411` / `#171a15`      | Raised surfaces                       |
| `line / -strong` | `#262a23` / `#3a3f36`      | Hairlines and borders                 |
| `paper`          | `#ece7dc`                  | Primary text (warm off-white)         |
| `paper-dim`      | `#c2bdb1`                  | Body text                             |
| `mute`           | `#8d8d81`                  | Labels and meta (AA on `ink-950`)     |
| `sage`           | `#a7b48e`                  | Accent: links, indices, CTAs          |
| `olive / -deep`  | `#59633f` / `#2b3020`      | Atmospheric glows and practice band   |

- **Type:** Instrument Serif (display), Inter Tight (UI and body), IBM Plex Mono (indices and technical labels).
- **Grid:** 12 columns from `lg` (1024px), 4 on mobile. The container is 84rem wide with responsive gutters (1.25 / 2 / 3rem).
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280).
- **Motion:** One easing curve (`cubic-bezier(.22,1,.36,1)`). Content reveals once on scroll, and the hero headline rises line by line.
  `prefers-reduced-motion` turns off transforms (Framer `MotionConfig reducedMotion="user"`), CSS animations, the SVG pulses and smooth scrolling.
- **Components:** Square corners, 1px hairlines, no glassmorphism and no skill percentages.

---

## Accessibility and quality notes

- Semantic landmarks (`header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`), one `h1`, an ordered heading hierarchy, and a skip link.
- Visible `:focus-visible` outlines. Every control is reachable by keyboard.
- The mobile menu traps focus, closes on Escape, locks page scroll and returns focus to the toggle.
- Active-section indication in the nav uses `aria-current="location"`.
- External links open in a new tab with `rel="noopener noreferrer"` and announce that to screen readers.
- Diagrams are `role="img"` with a title and description. Decorative visuals are `aria-hidden`.
