# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site for a web publisher (웹퍼블리셔), built with Vite + React 19 (plain JavaScript, no TypeScript) plus jQuery. All UI text and code comments are in Korean; keep new comments and copy in Korean to match.

## Commands

```bash
npm run dev      # dev server at http://localhost:5173/web/  (note the /web/ base)
npm run build    # vite build, then scripts/spa-fallback.mjs copies dist/index.html → dist/404.html
npm run preview  # serve the built dist/
npm run lint     # oxlint (config: .oxlintrc.json) — not ESLint
npm run format   # prettier --write src index.html
```

There is no test suite. Changes have been verified by opening pages in the dev/preview server (checking the console for errors) and comparing screenshots at 1920 / 820 / 390 px widths. Also check for horizontal overflow (`document.documentElement.scrollWidth > innerWidth`) down to 280px.

## Deployment

GitHub Pages at `https://ksw9073.github.io/web/`. Pushing to `main` triggers `.github/workflows/deploy.yml` (Node 22, `npm ci && npm run build`, upload `dist`). Day-to-day work happens on `dev`.

Because the site lives under `/web/`:
- `vite.config.js` sets `base: '/web/'`, and `BrowserRouter` uses `basename={import.meta.env.BASE_URL}`.
- Reference files in `public/` via `asset('images/foo.jpg')` from `src/utils/asset.js`, never a hard-coded leading `/`.
- `404.html` (a copy of `index.html`) lets deep links like `/web/projects/finber` boot the SPA.

## Architecture

- **Routes** (`src/App.jsx`): `/`, `/projects`, `/projects/:slug`, `/profile`, `*` → NotFound. `ProjectDetail` renders `NotFound` when the slug doesn't match.
- **Content lives in `src/data/projects.js`.** `companies` drives the filter tabs, and `projects` drives the home featured list, the projects list, and the detail pages. To change project content, edit only this file.
- **`Layout`** wraps every page: it takes `page` (a class added next to `page` on the wrapper, e.g. `page-home`, so page CSS is scoped under `.page-home`), `title`/`description` (passed to `Seo`), and an optional `ref` (React 19 ref-as-prop) used by page-wide scripts.
- **SEO/head:** `index.html` holds static defaults (OG, JSON-LD, favicons) for non-JS crawlers. `src/main.jsx` removes the per-page tags (title, description, canonical, og:title/description/url) before rendering, and `Seo.jsx` re-emits them per page using React 19's native `<title>`/`<meta>` hoisting. If you add a new per-page tag to `Seo`, also add its selector to the removal list in `main.jsx`, or the tag will be duplicated.
- **Fonts:** Pretendard comes from the npm package and is imported in `main.jsx`. Don't add a CDN.

### React vs jQuery split

React creates and removes DOM elements. jQuery (`src/scripts/*.js`) only attaches events, toggles classes and attributes, and shows or hides elements that React has already rendered. Each script exports an `initX(root)` function that scopes itself to `root` and **returns a cleanup function** (`.off(...)` and observer disconnect). Components wire it up as `useEffect(() => initX(ref.current), [])`, so StrictMode double-mounting and route changes never stack handlers.

- `filter.js` → Projects company tabs: hides and shows the pre-rendered `.row`s and renumbers them.
- `fold.js` → ProjectDetail tag "더보기/접기".
- `reveal.js` → Home scroll-in motion (IntersectionObserver). Hidden state applies only under `html.js-reveal` (added in `main.jsx` before first paint), so content stays visible without JS. Respects `prefers-reduced-motion`.
- `header.js` → sticky header shown on scroll-down and hidden on scroll-up. State is set via classes on `.hd-in`, plus `html.hd-shown` so other fixed elements (detail page side card) can offset. The animation itself is CSS in `global.css`. The logic assumes an 80px header bar (`--hd-h: 81px` with the border), so header sizes stay in px.

Exception: the mobile hamburger menu (≤767px) is React state in `Header.jsx` (`open`, closed on route change, Esc, outside click, scroll >10px, or widening to ≥768px), not a jQuery script.

`ScrollToTop.jsx` scrolls to the top on route change and then focuses `#main` (which has `tabIndex={-1}`). `global.css` uses `main[tabindex]:focus` to suppress the outline that this would otherwise draw.

### CSS conventions

- One stylesheet per page (`home.css`, `projects.css`, `detail.css`, `profile.css`), imported by that page and scoped under its `.page-<name>` class (`page-home`, `page-projects`, `page-detail`, `page-profile`). Shared pieces (header, footer, contact section, 404, utilities like `.overline`, `.muted`, `.btn-row`, `.sec-top`) go in `global.css`. Plain CSS3 only (no preprocessors or CSS-in-JS).
- **Colors:** use only the `var(--c-...)` variables defined in the `:root` block at the top of `global.css`. If you need a new color, add it there first. Literal `rgba()` is fine for shadows and translucent lines.
- **Units:** `html { font-size: 10px }`, so `1rem = 10px`, and `body` is `1.6rem`. Write sizes in rem (px ÷ 10). Exceptions that stay in px: 1–2px borders and lines, and the header (`.site-header`, `.hd-in`, `.brand*`, `.gnb`, `.menu-*`).
- Rules are ordered top-to-bottom as they appear on screen, with a `/* ===== */` banner comment per section. **Media queries sit directly under the section they modify.** There is no central mobile file; `src/styles/mobile.css` is an unused leftover.
- **Breakpoints:**
  - 1200px: tablet.
  - 900px: used in a few places.
  - 767px: mobile (hamburger menu, single column).
  - 600 / 479 / 420px: step values down from the 767px ones.
  - 360 / 320 / 280px: only for specific elements that wrap or get cramped; the page must have no horizontal scroll at 280px.
- No inline `style=` in JSX; use classes.

## Code style

Prettier (`.prettierrc`, mirrored in `.editorconfig` and `.vscode/settings.json`): tabs (width 4), 120-char lines, semicolons, single quotes. `vite.config.js` and `scripts/` are outside the format glob and use a different style; leave them as they are.
