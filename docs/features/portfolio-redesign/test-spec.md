# Portfolio redesign test specification

- **Issue**: [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27)
- **Requirements revision**: rev 1 + rev 3 maintainer change requests on commit `6d53d70`
- **Architecture revision**: [architecture.md](architecture.md) (rev 2)
- **Test specification revision**: rev 2
- **Design guide**: [docs/design-system.md](../../design-system.md) (rev 4)

## Scenarios

| Acceptance criterion | Scenario and setup | Action | Expected result | Level and owning test |
| --- | --- | --- | --- | --- |
| AC-1 | Built static HTML for `/`, `/ja/`, `/pt-br/` | Inspect `<main > section>` elements | Exactly 4 main sections appear in order: `#hero`, `#about`, `#projects`, `#contact`. | Unit (Node + Cheerio) · `client/tests/portfolio.test.mjs` |
| AC-1 | Desktop `1280x800`, tablet `900x800`, mobile `390x844`, narrow `320x800` on `/`, `/ja/`, `/pt-br/` | Load page in Chromium | Zero horizontal overflow (`scrollWidth <= innerWidth`), sections stack cleanly on mobile, vertical hairline rails frame the centered `820px` desktop lane. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-2 | Fresh browser context with no `localStorage` entry and `colorScheme: 'dark'` OS emulation | Load `/` | Page starts in light mode (`color-scheme: light`, background `#F7F5F0`, theme button `aria-pressed="false"`). | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-2 | Light mode active on `/` | Click `AnimatedThemeToggler`, navigate to `/pt-br/`, `/pt-br/resume/`, `/pt-br/blog/`, and reload | `data-theme="dark"` applies (`#0E1520`), `aria-pressed="true"`, `'resume-theme'` saved in `localStorage`, zero light flash on reload. Toggling back restores light. | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-2 | Browser where `localStorage.setItem` throws `SecurityError` | Click theme toggle | Visible theme and `aria-pressed` switch cleanly without uncaught exception. | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-3 | All 9 built routes in light and dark mode | Inspect all `<img>` tags and text nodes in static HTML and loaded browser DOM | Every `<img>` has explicit integer `width` and `height`, `complete === true`, `naturalWidth > 0`, rendered AWS badge CSS boxes measure `76x76` px on desktop (`1280px`) and `64x64` px on mobile (`390px`), zero stock photography, zero raw flag or decorative emoji Unicode codepoints. Languages render one shared set of full-detail inline SVG flags (`PT`, `EN`, `JA`, `ES`, `KR`). Decorative Japanese SVG layers (`Seigaiha`, `Asanoha`, `Sakura`, vertical Kanji) carry `aria-hidden="true"`. | Unit · `client/tests/portfolio.test.mjs` and E2E · `client/tests/browser/assets.spec.ts` |
| AC-4 | Desktop `1280x800` on `/` and `/ja/` | Load page without scrolling | Hero shows `Eduardo Rambauske` (`h1`), `エドアルド ハンバウスケ` on `/ja/`, honest subtitle, 1-line `Highlighter` tagline, 3 achievement highlight cards (`SiDi · Samsung`, `Unicamp`, `2x AWS · N1`), single unified `CV / Résumé` split button (not two separate résumé/PDF buttons), colorful social links, `VisitorCounter` pill, `PortraitFlipCard` with persistent bilingual caption, AND `#about` heading plus `Experience \| Education` tablist and initial `SiDi` lines intersect the `800px` viewport. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-4 | `PortraitFlipCard` on `/` (motion allowed vs `reducedMotion: 'reduce'`) | Click `Photo ⇄ GIF` toggle button, then click `Pause` | Default state loads no `4.9 MB` `coding-avatar.gif` request. Flipping with motion allowed swaps to avatar side and reveals localized pause/play control; pausing switches to `coding-avatar.png`. Under `reducedMotion: 'reduce'`, flipping switches without 3D transform and serves `coding-avatar.png` with zero `coding-avatar.gif` requests. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-5 | Sticky top nav on `/` across `1280x800` and `390x844` | Inspect links, `Blog` pill, `ScrollProgress`, and click `Blog` | Sticky top nav displays `About`, `Projects`, `Contact`, highlighted `Blog` (`Soon`) pill, `LanguageControl`, `AnimatedThemeToggler`, and bottom `ScrollProgress` bar. Clicking `Blog` navigates to localized `/blog/` (`/ja/blog/`, `/pt-br/blog/`) with HTTP 200 and return link (zero 404). | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-5 | `SocialDock` responsiveness at `1280x800`, `900x800`, and `390x844` | Measure bounding rects relative to centered `820px` main lane before and after scroll | At `1280x800`, vertical floating dock sits in right outer rail with zero bounding-box intersection against the `820px` main column (`dock.left >= mainCol.right`). At `900x800`, horizontal bottom dock stays hidden at `y = 0` and reveals once Hero CTA row scrolls out of view. At `390x844`, dock is hidden (`display: none`) and inline social links remain visible in Hero and Contact. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-6 | `PUBLIC_VISITOR_COUNTER_API` unset (default build) | Load `/` and record network requests | Hero visitor counter displays `--` in `tabular-nums` at reserved width (`>= 96px`), issues zero counter `fetch` requests, causes zero console errors. | E2E (Playwright) · `client/tests/browser/visitor-counter.spec.ts` |
| AC-6 | `visitor-counter.ts` unit tests with stubbed `fetch` | Pass `{ count: 1248 }`, `{ visits: 42 }`, `{ count: 0 }`, `-1`, `1.5`, `NaN`, malformed JSON, HTTP 500, network rejection, and timeout abort | Valid non-negative integers return the integer; every invalid payload, error, or abort returns `null` without throwing. | Unit · `client/tests/visitor-counter.test.mjs` |
| AC-6 | Browser test with intercepted `<meta name="visitor-counter-api">` returning `{ "count": 1248 }` vs HTTP 500 | Load `/` with `reducedMotion: 'reduce'` and `'no-preference'` | Live count formats with `tabular-nums` (`1,248` / `1.248` per locale) without layout shift; error/timeout displays `--`. | E2E (Playwright) · `client/tests/browser/visitor-counter.spec.ts` |
| AC-7 | About section tabs on `/`, `/ja/`, `/pt-br/` | Click `Education` tab, press `ArrowLeft` / `ArrowRight` / `Home` / `End` | `Experience` starts selected (`aria-selected="true"`). Activating `Education` switches visible panel, updates `aria-selected`, and arrow keys move focus/selection per WAI-ARIA Tabs pattern. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-7 | Built static HTML for all 3 locales | Assert verified facts, singular Windows-app MAU scope, uniform skill chips, AWS badges without issuer text, and absence of forbidden claims | Subtitle stays honest (`Software Engineer · Backend & Systems`, never active `AI Engineer` title). SiDi as employer (`Oct 2025`), Samsung as client, `>100,000` scoped strictly to the singular Chromium-based Windows app across Hero, Experience, and `/resume/` summary, `10+` marked as `potential`, H1 2026 award exact name (`High Performance`), Unicamp `Aug 2027` (enrolled, no unverified `B.S.`/`B.E.`) + full `QS World University Rankings: Latin America & The Caribbean 2027` rank `#3` + 1969 CS + Certificate of Studies + `Bennkyoukai`, `Python` and `Java` present, uniform solid borders across all 3 skill rows with quiet `AI Engineering · Current studies` label, 2 AWS Credly tile links with NO visible `Credly issuer page` text, `JLPT N1`, full `Cambridge B2 First (CEFR B2)` on portfolio and résumé, 5 languages, `Europe` (not `EU` citizenship) + `European passport`, `Samsung向けプロジェクト` (`ja`), `Engenharia de IA` (`pt-BR`). Forbidden claim patterns and leaked prototype copy absent. | Unit · `client/tests/portfolio-locales.test.mjs` |
| AC-8 | Projects Bento section on `/`, `/ja/`, `/pt-br/` | Inspect 4 cards and click `Details` on `Shamu` and `Preview slot` on `Django Backend API` | Exactly 4 cards: `Shamu` (`https://github.com/DuduRPP/shamu`), `RPPDev Cloud Resume` (`https://github.com/DuduRPP/RPPDev`, stating AWS hosting/API/IaC pending), `Django Backend API` (`Placeholder`, zero fake URL), `Spring Boot Backend API` (`Placeholder`, zero fake URL). Clicking `Details` opens accessible modal (`role="dialog"`, `aria-modal="true"`) with deeper problem/architecture/status sections and repo link; pressing `Escape` closes modal and restores focus to trigger button. | Unit · `client/tests/portfolio.test.mjs` and E2E · `client/tests/browser/interactions.spec.ts` |
| AC-9 | Contact section with writable mocked clipboard | Click `Copy email` under `no-preference` and `reduce` motion | Clipboard receives exact email from `site-config.ts`; button shows localized confirmation (`Copied` / `コピーしました` / `Copiado`); polite `aria-live` node updates. Under `reducedMotion: 'reduce'`, `confetti` canvas trigger is skipped. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-9 | Contact section with failing/rejected `navigator.clipboard.writeText` | Click `Copy email` | No uncaught error; visible email remains selectable; localized fallback hint instructs manual copy. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-10 | Single `CV / Résumé` split button and `/resume/` routes without PDF files in `public/resume/` | Click primary button half, then reopen dropdown `▾`, inspect `/resume/` toolbar, switch locale on `/resume/` | Primary half navigates to localized `/resume/`. Dropdown lists `View interactive résumé` and calm `Save PDF via print` hint (no broken `<a href="*.pdf">`). Language switcher preserves `/resume/` route suffix. `@media print` hides toolbar and floating chrome and keeps Unicamp track on its own subtitle line. | Unit · `client/tests/resume-pdf.test.mjs` and E2E · `client/tests/browser/resume-route.spec.ts` |
| AC-10 | Temp fixture directory containing `resume-en.pdf` | Call `resolveResumePdf` helper | Returns `{ available: true, href: '<base>/resume/resume-en.pdf', downloadName: ... }`; missing file returns `{ available: false, href: null }`. | Unit · `client/tests/resume-pdf.test.mjs` |
| AC-11 | Build with `ASTRO_BASE_PATH=/` and `ASTRO_BASE_PATH=/RPPDev/` | Run `npm test` against both `dist/` builds | All 9 routes exist in `dist/`, every internal `<a href>`, `<img src>`, and `<link rel="icon">` prefixes `${base}` correctly. | Unit · `client/tests/portfolio.test.mjs` |
| AC-11 | Browser context with `javaScriptEnabled: false` | Load `/`, `/resume/`, `/blog/`, and switch locale via `<details>` | Theme toggle stays hidden; language `<details>` links switch locale; both `Experience` and `Education` panels stack visibly; primary `CV / Résumé` link opens `/resume/`; `Blog` link opens `/blog/`; project GitHub links and `mailto:` work; visitor counter renders `--`. | E2E (Playwright) · `client/tests/browser/controls.spec.ts` and `client/tests/browser/interactions.spec.ts` |
| AC-12 | Context with `reducedMotion: 'reduce'` + keyboard tab walk | Tab through header, `Blog` pill, `CV / Résumé` split control, flip card, tabs, project detail triggers, modal, contact copy button | Visible `:focus-visible` outline (`outlineWidth >= 2px`), interactive hit areas `>= 44x44` CSS px, valid `tablist`/`tab`/`tabpanel` and `dialog` ARIA roles, `Marquee` and CSS sakura paused, `Confetti` skipped, zero GIF requests. | E2E (Playwright) · `client/tests/browser/accessibility.spec.ts` |
| AC-13 | `client/components.json` and `client/src/components/ui/` | Inspect JSON schema and registry usage | `components.json` lists `"@magicui": "https://magicui.design/r/{name}.json"`, Tailwind v4 `@tailwindcss/vite` active, shadcn/ui (`button`, `tabs`, `badge`, `tooltip`, `dialog`, `dropdown-menu`, `separator`) and Magic UI (`animated-theme-toggler`, `scroll-progress`, `highlighter`, `confetti`, `bento-grid`, `magic-card`, `marquee`, `dock`, `number-ticker`, `blur-fade`) built cleanly. | Unit · `client/tests/portfolio.test.mjs` |
| AC-14 | `client/README.md` | Inspect placeholder swap guide sections | Lists exact paths, aspect ratios, dimensions, and config keys for portrait + `PortraitFlipCard` default mode, 3 localized PDFs, 4 project previews, Django/Spring Boot slots, public email, `PUBLIC_VISITOR_COUNTER_API` + JSON shape, optional org logos, optional `icon-cloud` swap note, and `/blog/` route setup. | Review check + manual verification |
| AC-15 | Paper artboards (pre-code) and implemented screenshots (post-code) | Run independent strict tech recruiter review (`antigravity` / `gemini-4-neon-xhigh`) | Scores 0 to 10 on Hireability, Aesthetic, Creativity with 9.5 average target; actionable sub-9.5 findings iterated and re-scored. | Independent review record |

## Boundaries and fixtures

- **Real build output (`client/dist/`)**: Node tests inspect built HTML files directly via `cheerio` after both `/` and `/RPPDev/` builds without mocking Astro templates.
- **Filesystem boundary (`resume-pdf.ts`)**: Accepts an injectable `publicDir` parameter so unit tests use `node:fs/promises` `mkdtemp` directories with and without dummy PDF files.
- **Network boundary (`visitor-counter.ts` and Playwright)**: Unit tests inject a stub `fetch` (including a `50ms` timeout check for `AbortController`). Playwright intercepts HTML via `page.route()` to inject `<meta name="visitor-counter-api">` for live and failing counter scenarios while verifying zero network calls on the default unset build.
- **Clipboard boundary (`CopyEmailButton.tsx`)**: Playwright stubs `navigator.clipboard.writeText` via `page.addInitScript` for deterministic success and rejection paths.
- **Confetti boundary (`CopyEmailButton.tsx`)**: Expose a clean internal reduced-motion guard around `canvas-confetti` so Playwright verifies zero confetti `<canvas>` creation under `reducedMotion: 'reduce'`.
- **Why E2E is reserved for browser specs**: `scrollWidth`, `1280x800` fold framing, side-dock vs main-column non-overlap, modal focus restoration, `PortraitFlipCard` lazy GIF network suppression, `prefers-reduced-motion`, `javaScriptEnabled: false`, `:focus-visible`, `@media print`, and `localStorage` persistence require a real Chromium layout engine.

## Test-first sequence

1. **Slice 1 · Pure helpers (`paths.ts`, `resume-pdf.ts`, `visitor-counter.ts`)**
   - Write `client/tests/resume-pdf.test.mjs` and `client/tests/visitor-counter.test.mjs`.
   - Expected first failure: `ERR_MODULE_NOT_FOUND` for missing helper modules.
   - Implement helpers until `node --test tests/resume-pdf.test.mjs tests/visitor-counter.test.mjs` passes.
2. **Slice 2 · Content, tokens, and 9-route static build**
   - Write `client/tests/portfolio.test.mjs` and `client/tests/portfolio-locales.test.mjs` covering AC-1, AC-3 (inline SVG flags, zero raw flag emojis, `aria-hidden` Japanese SVG layers), AC-7 factual limits + uniform skills + zero AWS issuer text + forbidden claims, AC-8 4-card Bento contract, AC-10 9 routes (`/`, `/resume/`, `/blog/` x3), AC-11 base paths, and AC-13 `components.json`.
   - Expected first failure: missing `dist/resume/index.html` and `dist/blog/index.html`, wrong section count, missing localized strings.
   - Install dependencies, configure `components.json` + Tailwind v4 tokens, implement `site-config.ts`, `portfolio.ts`, Astro components, React/Magic UI islands, paired SVG schematics, and 9 routes.
   - Pass condition: `npm run build && npm test` exits 0 for both `/` and `/RPPDev/`.
3. **Slice 3 · Browser layout, controls, flip card, modal, split CV menu, dock, copy/confetti, counter, print, and accessibility**
   - Update `client/tests/browser/controls.spec.ts` and add `portfolio-layout.spec.ts`, `interactions.spec.ts`, `visitor-counter.spec.ts`, `resume-route.spec.ts`, `assets.spec.ts`, and `accessibility.spec.ts`.
   - Expected first failure on any unimplemented interactive behavior (split CV dropdown, modal Escape + focus return, flip card lazy GIF, side-dock non-overlap, bottom tablet fallback, confetti reduced-motion suppression, print layout).
   - Fix code until `npm run test:e2e` exits 0 with zero console/page errors.

## Exploratory and automated verification

### Repeatable verification commands (from `client/`)

```powershell
npm ci
npm run build
npm test
npm run test:e2e
$env:ASTRO_BASE_PATH='/RPPDev/'; npm run build; npm test; Remove-Item Env:ASTRO_BASE_PATH
```

### CI status

[.github/workflows/client.yml](../../../.github/workflows/client.yml) executes all five commands above on every `pull_request` and `merge_group`. Update `client/package.json`'s `"test"` script to execute all new `tests/*.test.mjs` suites so CI runs them automatically.

### Exploratory browser flows and screenshot captures

During `webapp-testing` and before independent review, capture and inspect Chromium screenshots from the built preview server:

1. `/` desktop `1280x800` light (above the fold + full page, showing right-side vertical dock and Photo side)
2. `/` desktop `1280x800` dark (above the fold + full page, showing flipped `coding-avatar` side and live/counter state)
3. `/` desktop `1280x800` open states: `Shamu` `ProjectDetailModal` open + single `CV / Résumé` dropdown open
4. `/` tablet `900x800` scrolled down (confirming bottom horizontal dock fallback)
5. `/` mobile `390x844` light and dark (confirming hidden dock and clean stacking)
6. `/ja/` and `/pt-br/` desktop `1280x800` light (verifying CJK rendering, `Samsung向けプロジェクト`, `Engenharia de IA`, and nav spacing)
7. `/resume/` desktop light (screen view + emulated `print` media confirming single-page fit)
8. `/blog/` desktop light (confirming clean zero-404 coming-soon view)
9. Narrow stress check at `320x800` confirming zero horizontal overflow.
