# Zaman Baldauren — Portfolio

A single-page interactive software engineering portfolio built with HTML, CSS, JavaScript, Three.js, GSAP and Vite.

## Requirements

- Node.js 22.12+ (or another supported Vite 8 release)
- npm

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

The repository is expected to be `Baldauren1/Baldauren1.github.io`, which is a user site and is served from the domain root. The included GitHub Actions workflow builds the site and deploys `dist/` to GitHub Pages.

In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.

## Main files

- `index.html` — page structure and content.
- `src/main.js` — app initialization.
- `src/animations/particle-scene.js` — Three.js particle formation and pointer interaction.
- `src/animations/scroll.js` — GSAP and ScrollTrigger animations.
- `src/animations/pointer.js` — cursor, liquid-form and card interactions.
- `src/data/projects.js` — project descriptions and repository URLs.
- `src/data/stack.js` — technology categories.
- `src/styles/` — base, layout, component and animation styles.

## Before publishing

1. Verify that every project description accurately represents your own contribution.
2. Add real screenshots for projects when available. Current project covers are abstract CSS artwork, not screenshots of the applications.
3. Verify every GitHub repository URL.
4. Check the site on desktop and mobile.
5. Respect reduced-motion preferences; the Three.js and GSAP motion systems are not initialized when `prefers-reduced-motion: reduce` is enabled.

## Notes

- No personal email, phone number, Telegram account, CV or unfinished team project is exposed.
- `MultiHopMessenger` is intentionally not included.
