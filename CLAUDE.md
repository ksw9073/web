# CLAUDE.md

Rules for Claude Code in this repo. The code is the source of truth; keep this file short.

## Project
- Job-seeking portfolio of a web publisher (웹퍼블리셔): Vite 8 + React 19 + React Router 7 + jQuery 4. JavaScript only; never add TypeScript (the owner must be able to explain every line in interviews).
- GitHub Pages at `https://ksw9073.github.io/web/`. `base` is `/web/` (`/` on Vercel previews, where `VERCEL` is set; see `vite.config.js`).
- UI copy and code comments are Korean. Answer the user in Korean.

## Working rules
- Run `npm run build` after every change. No test suite: open the page in dev/preview, 0 console errors, no horizontal scroll down to 280px (`document.documentElement.scrollWidth > innerWidth`).
- Commit only when asked. Never push or merge into `main` unless asked. Don't revert the user's uncommitted edits (`git checkout .`, `reset --hard`, `stash drop`).
- `npm run lint` (oxlint, `.oxlintrc.json`; not ESLint) and `npm run format` (prettier on `src` and `index.html`) must pass.

## Deployment
- `.github/workflows/deploy.yml` deploys only from `main` (Node 22, `npm ci && npm run build`, upload `dist`). Work happens on `dev` and feature branches off it.
- Before saying what is live, check `git log main..HEAD` and `git ls-remote --heads origin`.
- `scripts/spa-fallback.mjs` copies `dist/index.html` → `dist/404.html` so deep links like `/web/projects/finber` boot the SPA.

## Structure
- `src/pages/` Home, Projects, ProjectDetail, Profile, NotFound. `src/components/` shared UI. `src/data/` all content. `src/scripts/` jQuery behaviors. `src/styles/` CSS. `src/utils/asset.js` public paths.
- Routes (`src/App.jsx`, `BrowserRouter basename={import.meta.env.BASE_URL}`): `/`, `/projects`, `/projects/:slug`, `/profile`, `*` → NotFound. Never use hash (`#`) routing.
- Menu (`src/data/nav.js`): 홈 · 프로젝트 · 프로필. Detail slugs (7): finber, goodmade, fvcorp, bluepharm, bluedoc, bmcorp, logis. Unknown slug → NotFound.
- Reference `public/` files with `asset('images/…')`, never a leading `/`.
- Pretendard comes from npm (imported in `main.jsx`); no CDN. No inline `style=` in JSX.

## Data and components
- Edit content only in `src/data/` (`projects.js`, `career.js`, `nav.js`, `site.js`). Pages read it via `getProjects({ company, featured })`, `getProjectBySlug`, `getAdjacent`, `getCompanies`, `getCareerProjects`. Page-only copy stays in the page.
- Shared: `Layout` (`page` class, `title`/`description` → `Seo`, optional `ref`), `PageHero`, `ProjectCard` (`home`/`list`), `Chip`/`ProjectChips`, `TechTags`, `ContactSection`, `CheckIcon`, `InfoIcon`.
- `Seo.jsx` re-emits per-page head tags; when adding a tag, also add its selector to the removal list in `main.jsx`.

## Adding things
- New page: `src/pages/X.jsx` wrapped in `<Layout page="page-x" title description>`; route in `App.jsx`; menu entry in `nav.js` if needed; `src/styles/x.css` + `x.responsive.css` imported by the page, all rules under `.page-x`.
- New project: one object in `projects.js` (`slug`, `order`, `company`, optional `featured`, …) + `public/images/projects/thumb-<slug>.png` (1400×800); add the slug to its company's `projects` in `career.js`. No page code changes.

## React vs jQuery
- React creates and removes DOM. jQuery (`src/scripts/*.js`) only binds events, toggles classes/attributes and shows/hides rendered elements.
- Each script exports `initX(root)` returning a cleanup (`.off()`, observer disconnect); wire as `useEffect(() => initX(ref.current), [])`.
- `filter.js` (projects tabs), `fold.js` (detail tag fold), `reveal.js` (home scroll-in), `header.js` (hide on scroll down / show on up via `.hd-in` and `html.hd-shown`; pauses while the menu is open).
- The ≤767 hamburger menu is React state in `Header.jsx`: scroll lock (`body.is-locked`), `inert` main/footer, focus trap, Esc closes. `ScrollToTop.jsx` focuses `#main` on route change.

## CSS rules (important)
- Per page: `<page>.css` (desktop base, no width queries) + `<page>.responsive.css`, scoped under `.page-<name>`. Shared pieces (header, menu, footer, page hero `.ph-*`, chips, utilities, root font steps) go in `global.css`, with its queries under the section they modify. The contact area (`ContactSection`) is home-only, so its CSS lives in `home.css`/`home.responsive.css`. Plain CSS only.
- Media queries: `max-width` only (desktop first), never `min-width`. One block per range, widest first, titled `/* 901~1024 */`.
- Write only values that change. Never repeat a value a wider range already set. To bring a desktop value back, reset at the top of the block under `/* 위 구간 값 되돌림 */`. After editing a wider block, check narrower ranges for leaks.
- A reset can override a later base rule for another selector on the same element; repeat that rule after the reset. Rules for 390/360/320 go after the last range block.
- Units: rem. `html` 10px (9px ≤390, 8.5px ≤360, 8px ≤320), `body` 1.6rem. px only for 1–2px lines and the 44px hamburger target.
- Colors: only `var(--c-…)` from `:root` in `global.css`; add a token there first. Literal `rgba()` only for shadows and translucent lines.
- No `overflow: hidden`: `clip-path: inset(0 round <r>)` (+ `contain: paint` if wider than the page); `overflow: clip` for ellipsis.
- Order rules top-to-bottom as on screen with one-line Korean section comments; comments give only reasons the code can't show.

Ranges, code blocks and design boards (board suffix = canvas board name):

| Range | Block | Board | | Range | Block | Board |
|---|---|---|---|---|---|---|
| 1401~ | base | (none) | | 601~767 | `767px` | `-tablet601` |
| 1201~1400 | `1400px` (home) | `-w1201` | | 480~600 | `600px` | `-tablet` |
| 1025~1200 | `1200px` | `-w1025` | | 421~479 | `479px` | `-mobile` |
| 901~1024 | `1024px` | `-laptop` | | 280~420 | `420px` | `-w280` |
| 768~900 | `900px` | `-tablet768` | | | | |

A page uses only the blocks it needs. Local `design/project/*.dc.html` (git-ignored) still holds the older 5-board set.

## Design tokens (`:root` in global.css)
- Primary `#1353d8` (`--c-primary`), hover `#0f45b5`, soft `#e8edfb`, light `#7fa6ff`.
- Text `#111418` · `#3a3f47` · `#5b626c` · `#6b717a` · `#a3aab4` (`--c-text` … `--c-text-5`). Lines `#e3e6ea` · `#d5d9df` · `#b8bdc5`. Backgrounds `#f7f8fa` · `#eef0f3` · `#e9ecf0`.

## Motion
- Hover: color change only, 0.2s. (Existing exceptions: arrow-link and fold-icon `transform`, logo `filter`.)
- Reveal (home only, `.rv`): `translate: 0 2.4rem` + opacity, 0.6s `cubic-bezier(0.22, 0.61, 0.36, 1)`, stagger `--rv-step` 0.1s (services 0.08s); hidden only under `html.js-reveal`.
- `prefers-reduced-motion: reduce`: reveal off, global transition/animation 0.01ms.
- Focus: `:focus-visible` 2px `var(--c-primary)` outline.

## Code style
- Prettier: tabs (width 4), 120 columns, semicolons, single quotes. `vite.config.js` and `scripts/` are outside the format glob; leave their style.
