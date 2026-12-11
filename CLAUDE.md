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

There is no test suite. Changes have been verified by opening pages in the dev/preview server (checking the console for errors) and comparing screenshots against the design boards at 1920 / 1024 / 768 / 480 / 420 px (and spot checks at 1280 / 901 / 800 / 600 / 390 / 360). Also check for horizontal overflow (`document.documentElement.scrollWidth > innerWidth`) down to 280px.

## Deployment

GitHub Pages at `https://ksw9073.github.io/web/`. Pushing to `main` triggers `.github/workflows/deploy.yml` (Node 22, `npm ci && npm run build`, upload `dist`). The build job only runs for `main`. Day-to-day work happens on `dev` (feature branches off it). Vercel previews build with `VERCEL` set, so `vite.config.js` switches `base` to `/` there.

Because the site lives under `/web/`:
- `vite.config.js` sets `base: '/web/'` (`/` on Vercel), and `BrowserRouter` uses `basename={import.meta.env.BASE_URL}`.
- Reference files in `public/` via `asset('images/foo.jpg')` from `src/utils/asset.js`, never a hard-coded leading `/`.
- `404.html` (a copy of `index.html`) lets deep links like `/web/projects/finber` boot the SPA.

## Architecture

- **Routes** (`src/App.jsx`): `/`, `/projects`, `/projects/:slug`, `/profile`, `*` → NotFound. `ProjectDetail` renders `NotFound` when the slug doesn't match.
- **Content lives in `src/data/`.** Edit these files only; pages read them through the query functions, so one change shows up everywhere.
  - `projects.js`: every project field (period, `share` as a number, `form`/`formDetail`, role, team, skills, tools, `featured` for the home cards, `order` for list and prev/next order). Query with `getProjects({ company, featured })`, `getProjectBySlug`, `getAdjacent` (detail prev/next), `getCompanies` (filter tabs) and `getCareerProjects` (profile career rows; items with a `slug` take name and period from the project).
  - `career.js`: companies with period, role, home `brief`, profile `summary`, projects and tags. Newest first.
  - `nav.js` (menus) and `site.js` (name, role, email, GitHub, copyright, PDF paths).
  - Page-only copy (home services and skills, profile ways and education) stays in the page.
 Each project's `thumb` (`public/images/projects/thumb-<slug>.png`, 1400×800) is used by the home card, the list row and the detail hero; all three get the shared `.thumb` class in `global.css` (16:10, `object-fit: cover`, top).
- **Shared components:** `PageHero` (top of projects, profile and detail: label, optional breadcrumb, h1, description, optional `aside`), `ProjectCard` (`variant="home"` featured card, `variant="list"` list row), `Chip`/`ProjectChips`, `TechTags`.
- **`Layout`** wraps every page: it takes `page` (a class added next to `page` on the wrapper, e.g. `page-home`, so page CSS is scoped under `.page-home`), `title`/`description` (passed to `Seo`), and an optional `ref` (React 19 ref-as-prop) used by page-wide scripts.
- **SEO/head:** `index.html` holds static defaults (OG, JSON-LD, favicons) for non-JS crawlers. `src/main.jsx` removes the per-page tags (title, description, canonical, og:title/description/url) before rendering, and `Seo.jsx` re-emits them per page using React 19's native `<title>`/`<meta>` hoisting. If you add a new per-page tag to `Seo`, also add its selector to the removal list in `main.jsx`, or the tag will be duplicated.
- **Fonts:** Pretendard comes from the npm package and is imported in `main.jsx`. Don't add a CDN.

### React vs jQuery split

React creates and removes DOM elements. jQuery (`src/scripts/*.js`) only attaches events, toggles classes and attributes, and shows or hides elements that React has already rendered. Each script exports an `initX(root)` function that scopes itself to `root` and **returns a cleanup function** (`.off(...)` and observer disconnect). Components wire it up as `useEffect(() => initX(ref.current), [])`, so StrictMode double-mounting and route changes never stack handlers.

- `filter.js` → Projects company tabs: hides and shows the pre-rendered `.row`s (inside `.list`).
- `fold.js` → ProjectDetail tag "더보기/접기".
- `reveal.js` → Home scroll-in motion (IntersectionObserver). Hidden state applies only under `html.js-reveal` (added in `main.jsx` before first paint), so content stays visible without JS. Respects `prefers-reduced-motion`.
- `header.js` → sticky header shown on scroll-down and hidden on scroll-up. State is set via classes on `.hd-in`, plus `html.hd-shown` so other fixed elements (detail page side card) can offset. The animation itself is CSS in `global.css`. The hide threshold is the header's own height (`--hd-h: calc(8rem + 1px)` including the border). It pauses while the mobile menu is open (`html.menu-open`).

Exception: the mobile hamburger menu (≤767px) is React state in `Header.jsx`, not a jQuery script. It closes on route change, Esc, a click outside any link/button, or widening to ≥768px (not on scroll). While open, the page is scroll-locked with `body.is-locked` (`position: fixed`, scroll position restored on close), `main`/`footer` are `inert`, focus moves to the first menu link and Tab is trapped. On close, focus returns to the hamburger.

`ScrollToTop.jsx` scrolls to the top on route change and then focuses `#main` (which has `tabIndex={-1}`). `global.css` uses `main[tabindex]:focus` to suppress the outline that this would otherwise draw.

### CSS conventions

- Two stylesheets per page: `<page>.css` (desktop base values, 1201px and up, no width media queries) and `<page>.responsive.css` (imported right after it). Both are imported by that page and scoped under its `.page-<name>` class (`page-home`, `page-projects`, `page-detail`, `page-profile`). Shared pieces (header, mobile menu, footer, contact section incl. its PDF/GitHub buttons, 404, utilities like `.overline`, `.muted`, `.btn-row`, `.sec-top`, the project marks `.chips` / `.chip` / `.chip.br` used by the home cards and the projects list, and the page hero `.ph-*`) go in `global.css`. Page hero sizes are variables on `.page` (`--ph-top`, `--ph-title`, `--ph-desc`, …) set per range in global.css. Each page's hero section uses `padding-top: var(--ph-top)` and keeps its own bottom padding. Plain CSS3 only (no preprocessors or CSS-in-JS).
- **Colors:** use only the `var(--c-...)` variables defined in the `:root` block at the top of `global.css`. If you need a new color, add it there first. Literal `rgba()` is fine for shadows and translucent lines.
- **Units:** `html { font-size: 10px }` (9px at ≤390px, 8.5px at ≤360px, 8px at ≤320px), so `1rem = 10px` on most screens, and `body` is `1.6rem`. Write sizes in rem (px ÷ 10), header included. Exceptions that stay in px: 1–2px borders and lines, and the 44px hamburger touch area.
- **No `overflow: hidden`.** Crop rounded images with `clip-path: inset(0 round <r>)`. `clip-path` only hides paint, so when the cropped content is wider than the page (zoomed images, sliding tracks), also add `contain: paint` so it doesn't widen the scroll area. For one-line ellipsis use `overflow: clip`.
- **Design boards are the reference** (`design/project/*.dc.html`, git-ignored). Each board width maps to a breakpoint: desktop (base), laptop → ≤1200, 768 → ≤900, 480 → ≤767, 420 → ≤479. Ignore the boards' internal 1100/640 queries.
- Rules are ordered top-to-bottom as they appear on screen, with a one-line section comment (`/* 히어로 */`).
- **`<page>.responsive.css` layout:** `max-width` only (no `min-width`). One block per range, each titled with a one-line comment, from widest to narrowest:
  - `/* 901~1200 */` `@media (max-width: 1200px)`
  - `/* 768~900 */` `@media (max-width: 900px)`
  - `/* 480~767 */` `@media (max-width: 767px)`
  - `/* ~479 */` `@media (max-width: 479px)`
- Home also has a `@media (max-width: 1400px)` block before these, and a `/* 480~600 */` `@media (max-width: 600px)` block between 767 and 479 (hero bento). Projects has a `/* 901~1024 */` `@media (max-width: 1024px)` block between 1200 and 900 (list thumbnail width). Detail has a `/* 1201~1400 */` block (layout columns) and a `/* 901~1024 */` block (info panel padding, scope as "heading left · list right" rows); the 900 block resets the scope grid back.
- Wider blocks carry down into narrower ones. When a narrower range needs the desktop value back, reset it at the top of that block under `/* 위 구간 값 되돌림 */`.
  - A reset can override a later base rule for another selector on the same element (e.g. `.sec-h` vs `.panel-h`). In that case, repeat that rule after the reset.
- Rules for 360/320/280 go after the `~479` block. Inside a range, rules follow the base file's section order with the same one-line section comments.
- After changing a value in a wider block, check every narrower range for leaks.
- **Comments:** keep only reasons that the code can't show (iOS fixes, design values, order dependencies), in short noun-style Korean. Don't restate the range or the value.
- `global.css` keeps its media queries directly under the section they modify.
- **Breakpoints:** 1200 (laptop) / 900 (tablet) / 767 (mobile: hamburger menu, single column) / 479 (small mobile), plus 390 / 360 / 320 for the root font steps and the odd element that wraps. Layouts stay fluid inside each range. The page must have no horizontal scroll down to 280px.
- No inline `style=` in JSX; use classes.

## Code style

Prettier (`.prettierrc`, mirrored in `.editorconfig` and `.vscode/settings.json`): tabs (width 4), 120-char lines, semicolons, single quotes. `vite.config.js` and `scripts/` are outside the format glob and use a different style; leave them as they are.
