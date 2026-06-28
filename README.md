# DevTask — Mobile App UI in React

> Pixel-perfect React implementation of a 4-screen developer task management app.  
> Mobile interface centered on the webpage. Zero UI libraries. Pure React + CSS.

---

## Live Demo

| Resource | Link |
|----------|------|
| **Hosted App** | *(paste your Vercel URL here)* |
| **GitHub Repo** | *(paste your GitHub URL here)* |
| **Design Reference** | [Adobe XD](https://xd.adobe.com/view/b68eea25-003d-4a5d-8fdd-d463eeb20b32-e3dd/) |

---

## Screens

| Screen | What it does |
|--------|-------------|
| **Splash** | Animated logo with pulse rings, auto-advances after 2.5s |
| **Onboarding** | 3-slide walkthrough, dot navigation, skip button |
| **Login / Sign Up** | Tab-toggled auth form, social buttons, loading state |
| **Home Dashboard** | Task list, progress ring, filters, FAB to add tasks |

---

## Tech Stack

- **React 18** — functional components, hooks only
- **Vite 5** — dev server + production build
- **CSS** — one file per page, shared global tokens, no CSS-in-JS
- **Google Fonts** — Sora (display) + Inter (body)
- **No UI libraries** — all components hand-coded

---

## Local Development

```bash
# Install dependencies
npm install

# Start dev server at http://localhost:5173
npm run dev

# Production build → /dist
npm run build
```

---

## Deploy to Vercel (recommended)

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel
vercel login       # one-time
vercel --prod      # deploys and gives you a live URL
```

### Option B — Vercel Dashboard (no CLI)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo → click **Deploy**
4. Vercel auto-detects Vite — zero config needed

---

## Push to GitHub

```bash
git init
git add .
git commit -m "feat: DevTask mobile app — React + Vite"

# Create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/devtask-app.git
git branch -M main
git push -u origin main
```

---

## Project Structure

```
devtask-app/
├── index.html
├── vite.config.js
├── package.json
├── vercel.json
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Screen router (state machine, no router lib)
    ├── index.css         # Global tokens, phone frame, shared utilities
    └── pages/
        ├── Splash.jsx    # Screen 1 — animated splash
        ├── Splash.css
        ├── Onboarding.jsx # Screen 2 — 3-slide walkthrough
        ├── Onboarding.css
        ├── Login.jsx     # Screen 3 — auth form
        ├── Login.css
        ├── Home.jsx      # Screen 4 — task dashboard
        └── Home.css
```

---

## Design Decisions

- **State-machine navigation** — `App.jsx` holds a single `screen` string; each screen receives an `onNext` prop. No React Router overhead for 4 screens.
- **Per-page CSS files** — avoids class collisions; each screen is self-contained.
- **CSS custom properties** — all colors, radii, and shadows defined once in `:root`, making theme changes a one-line edit.
- **Phone frame in pure CSS** — `border-radius: 48px` + notch pseudo-element; no image assets required.
- **Responsive** — phone frame collapses to full-screen on viewports ≤460px.
