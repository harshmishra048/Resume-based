# Harsh's Developer Universe

An interactive developer portfolio for **Harsh Mishra** — Full Stack Developer, B.Tech Computer Science & Engineering student, and builder of web products and AI-enabled experiences.

The primary portfolio is a responsive, dark-first experience with a real-time **WebGL 3D planet and orbital scene**, project details, skills, experience, education, achievements and contact links. The previous Windows-inspired harshOS portfolio is preserved at `/classic`.

## Experience the portfolio

- **Main experience:** the root route (`/`)
- **Classic harshOS experience:** `/classic`
- **Resume:** `/resume` or `/static/Harsh_Resume.pdf`
- **Health endpoint:** `/api/health`

Add the verified public deployment URL here after deployment. No live URL is hard-coded because a verified production URL was not provided as part of this change.

## Features

- Interactive WebGL scene rendered directly in the browser (no Three.js or extra runtime dependency).
- Responsive layouts for desktop, tablet and mobile.
- Project detail dialogs and Full Stack / AI & ML filters.
- Skill groups, experience timeline, education, certifications and achievements.
- Working email links and copy-email interaction.
- Dark / light theme toggle with local preference.
- Mobile navigation, smooth in-page navigation and scroll reveals.
- Reduced-motion support and a CSS planet fallback when WebGL is unavailable.
- Existing harshOS portfolio retained at `/classic`.

## Built with

- HTML, CSS and vanilla JavaScript for the new universe interface.
- WebGL 1.0 for the 3D scene.
- React 19, Vite and Motion for the preserved harshOS experience.
- Hono for the server routes.

The new 3D experience does not require a separate 3D library. The existing dependencies and lockfile are intentionally retained.

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The development entry is `index.html`, which loads `public/static/universe.js` and `public/static/universe.css`.

## Build and validate

```bash
npm run build
node --check public/static/universe.js
node --check src/index.js
```

The existing `npm run build` command builds the preserved harshOS React client into `public/static/ui`. The Universe interface is served from static files under `public/static` and does not require a separate compilation step.

## Project structure

```text
.
├── index.html                         # Local Vite entry for the Universe
├── src/
│   ├── index.js                       # Hono routes: /, /classic, /resume, /api/health
│   ├── main.jsx                       # Preserved harshOS React entry
│   ├── apps/                           # Existing harshOS portfolio applications
│   ├── components/                     # Existing harshOS components
│   └── data/                           # Existing harshOS content
├── public/
│   └── static/
│       ├── universe.js                # Universe content and WebGL scene
│       ├── universe.css               # Responsive Universe design system
│       ├── Harsh_Resume.pdf           # Existing resume asset
│       └── ui/                         # Existing/buildable harshOS client assets
└── README.md
```

## Deployment notes

The Hono root route returns the new Universe page; `/classic` returns the previous harshOS page. The static host/runtime must serve the repository's `public` directory at the site root so `/static/universe.js`, `/static/universe.css`, `/static/favicon.svg`, and `/static/Harsh_Resume.pdf` resolve.

The existing `package.json` deploy script calls `npm run build && wrangler pages deploy`. That command requires the intended Cloudflare account/project to be configured and authenticated. Keep the currently configured hosting provider and production settings; confirm the target deployment before changing provider settings or promoting this branch. No secrets belong in the repository.

## Content accuracy

Project-specific public demo and repository URLs are not included unless verified. The project section links to the GitHub profile rather than inventing project URLs. Update the content arrays near the top of `public/static/universe.js` when verified details or links become available.

## Safe development workflow

All changes in this upgrade are intended for the `developer-universe-upgrade` feature branch. Review the changes and check deployment preview before merging. The `main` branch is not changed by this work. The existing harshOS interface remains available at `/classic`.

## Contact

- Email: [mishraharsh4353@gmail.com](mailto:mishraharsh4353@gmail.com)
- GitHub: [harshmishra048](https://github.com/harshmishra048)
- LinkedIn: [mishraharsh4353](https://www.linkedin.com/in/mishraharsh4353)
