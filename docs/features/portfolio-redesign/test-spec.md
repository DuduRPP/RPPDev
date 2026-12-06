# Portfolio redesign test specification

- **Issue**: [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27)
- **Requirements revision**: rev 1
- **Architecture revision**: [architecture.md](architecture.md) (rev 1)
- **Test specification revision**: rev 1
- **Design guide**: [docs/design-system.md](../../design-system.md) (rev 3)

## Scenarios

| Acceptance criterion | Scenario and setup | Action | Expected result | Level and owning test |
| --- | --- | --- | --- | --- |
| AC-1 | Built static HTML for `/`, `/ja/`, `/pt-br/` | Inspect `<main > section>` elements | Exactly 4 main sections appear in order: `#hero`, `#about`, `#projects`, `#contact`. | Unit (Node + Cheerio) · `client/tests/portfolio.test.mjs` |
| AC-1 | Desktop `1280x800` and mobile `390x844` on `/`, `/ja/`, `/pt-br/` | Load page in Chromium | Zero horizontal overflow (`scrollWidth <= innerWidth`), sections stack cleanly on mobile, vertical hairline rails frame desktop container. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-2 | Fresh browser context with no `localStorage` entry and `colorScheme: 'dark'` OS emulation | Load `/` | Page starts in light mode (`color-scheme: light`, background `#F7F5F0`, theme button `aria-pressed="false"`). | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-2 | Light mode active on `/` | Click theme toggle, navigate to `/pt-br/`, `/pt-br/resume/`, and reload | `data-theme="dark"` applies immediately (`#0E1520`), `aria-pressed="true"`, `'resume-theme'` saved in `localStorage`, zero light flash on reload. Toggle back restores light. | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-2 | Browser where `localStorage.setItem` throws `SecurityError` | Click theme toggle | Visible theme and `aria-pressed` still switch without uncaught exception. | E2E (Playwright) · `client/tests/browser/controls.spec.ts` |
| AC-3 | All 6 built routes in light and dark mode | Inspect all `<img>` tags in static HTML and loaded browser DOM | Every `<img>` has explicit integer `width` and `height`, `complete === true`, `naturalWidth > 0`, zero decorative stock photos, zero flag/decorative emoji codepoints in structural UI. | Unit · `client/tests/portfolio.test.mjs` and E2E · `client/tests/browser/assets.spec.ts` |
| AC-4 | Desktop `1280x800` on `/` and `/ja/` | Load page without scrolling | Hero shows `Eduardo Rambauske` (`h1`), `エドアルド ハンバウスケ` visible on `/ja/`, subtitle, 3-item fact strip, `4:5` portrait frame, `View résumé`, social links, visitor counter pill, AND `#about` heading plus `Experience \| Education` tablist intersect the `800px` viewport. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-4 | `site-config.ts` switched to `coding-avatar` mode (unit test on helper/component contract + existing asset verification) | Build check of `public/images/coding-avatar.{png,gif}` | `coding-avatar.png` (`410x338`) and `coding-avatar.gif` remain present in `dist/images/`; portrait config schema accepts `'placeholder' \| 'photo' \| 'coding-avatar'`. | Unit · `client/tests/portfolio.test.mjs` |
| AC-5 | Desktop `1280x800` at top of `/` and after scrolling to `#projects` | Inspect sticky top nav and floating dock before and after scrolling past Hero CTA bar | Sticky top nav remains visible at top (`About`, `Projects`, `Contact`, language switcher, theme toggle). Floating Magic UI dock stays hidden on initial top load so it never covers the `SiDi` card, and reveals cleanly after scrolling past Hero CTAs with GitHub, LinkedIn, Email, and Résumé links. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-5 | Mobile `390x844` on `/` | Inspect navigation and floating dock | Floating dock is hidden (`display: none`). Single sticky top bar gives access to section links, language switcher, and theme toggle. Social links stay visible inline in Hero and Contact. | E2E (Playwright) · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-6 | `PUBLIC_VISITOR_COUNTER_API` unset (default build) | Load `/` and monitor network requests | Hero visitor counter displays `--` in `tabular-nums` at reserved width (`>= 96px`), makes zero counter `fetch` requests, causes zero console errors. | E2E (Playwright) · `client/tests/browser/visitor-counter.spec.ts` |
| AC-6 | `visitor-counter.ts` unit tests with stubbed `fetch` | Pass valid `{ count: 1248 }`, `{ visits: 42 }`, `{ count: 0 }`, negative `-1`, float `1.5`, `NaN`, malformed JSON, HTTP 500, network rejection, and timeout abort | Valid integers return the number; every invalid payload, error, or abort returns `null` without throwing. | Unit · `client/tests/visitor-counter.test.mjs` |
| AC-6 | Browser test with mocked counter route returning `{ "count": 1248 }` vs HTTP 500 | Load page with `reducedMotion: 'reduce'` and `'no-preference'` | Live valid count formats with `tabular-nums` (`1,248` / `1.248` per locale) without layout shift; error/timeout displays `--`. | E2E (Playwright) · `client/tests/browser/visitor-counter.spec.ts` |
| AC-7 | About section on `/`, `/ja/`, `/pt-br/` | Click `Education` tab, press `ArrowLeft` / `ArrowRight` / `Home` / `End` | `Experience` is selected initially (`aria-selected="true"`). Activating `Education` switches visible panel, updates `aria-selected`, and arrow keys move selection per WAI-ARIA Tabs pattern. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-7 | Built static HTML for all 3 locales | Assert verified facts and forbidden phrases | Subtitle stays honest (`Software Engineer · Backend & Systems`, never active `AI Engineer` title). SiDi listed as employer (`Oct 2025`), Samsung as client, `>100,000` scoped to Chromium Windows app, `10+` marked as potential issues, H1 2026 award descriptively translated, Unicamp `Aug 2027` (enrolled) + full `QS World University Rankings: Latin America & The Caribbean 2027` rank 3 + 1969 CS + Certificate of Studies + Bennkyoukai, `Python` and `Java` present in Skills, 2 AWS Credly links (`600x600` transparent badges), JLPT N1, Cambridge B2 First, 5 spoken languages, AI engineering marked as current studies, European passport stated without inferring nationality/visa (using `Europe`, not `EU` citizenship). Forbidden claim patterns absent. | Unit · `client/tests/portfolio-locales.test.mjs` |
| AC-8 | Built Projects section on `/`, `/ja/`, `/pt-br/` | Inspect project grid cards | Exactly 4 cards: `Shamu` (`https://github.com/DuduRPP/shamu`), `RPPDev` (`https://github.com/DuduRPP/RPPDev`, stating AWS hosting/API/IaC pending), `Django Backend API` (explicit placeholder label, zero fake URL), `Spring Boot Backend API` (explicit placeholder label, zero fake URL). `2x2` columns at `1280px`, `1` column at `390px`. | Unit · `client/tests/portfolio.test.mjs` and E2E · `client/tests/browser/portfolio-layout.spec.ts` |
| AC-9 | Contact section with writable mocked clipboard | Click `Copy email` | Clipboard receives exact email from `site-config.ts`; button shows localized confirmation (`Copied` / `コピーしました` / `Copiado`); polite live region updates. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-9 | Contact section with failing/rejected `navigator.clipboard.writeText` | Click `Copy email` | No uncaught error; visible email remains selectable; localized fallback hint instructs manual copy. | E2E (Playwright) · `client/tests/browser/interactions.spec.ts` |
| AC-10 | `/resume/`, `/ja/resume/`, `/pt-br/resume/` without PDF files in `public/resume/` | Click `View résumé` from each locale, inspect PDF control, switch language on `/resume/` | Navigates to localized `/resume/` route; `Back to portfolio` returns to matching locale; language menu stays on `/resume/` path; PDF control is NOT a broken `<a href="*.pdf">` returning 404; `@media print` hides action bar. | Unit · `client/tests/resume-pdf.test.mjs` and E2E · `client/tests/browser/resume-route.spec.ts` |
| AC-10 | Temp fixture directory containing `resume-en.pdf` | Call `resolveResumePdf` helper | Returns `{ available: true, href: '<base>/resume/resume-en.pdf', downloadName: ... }`; missing file returns `{ available: false, href: null }`. | Unit · `client/tests/resume-pdf.test.mjs` |
| AC-11 | Build with `ASTRO_BASE_PATH=/` and `ASTRO_BASE_PATH=/RPPDev/` | Run `npm test` against both `dist/` builds | All 6 routes exist in `dist/`, every internal `<a href>`, `<img src>`, and `<link rel="icon">` prefixes `${base}` correctly. | Unit · `client/tests/portfolio.test.mjs` |
| AC-11 | Browser context with `javaScriptEnabled: false` | Load `/`, `/resume/`, navigate to `/pt-br/` via language `<details>` | Theme toggle stays hidden; language `<details>` links switch locale; BOTH `Experience` and `Education` panels are visible; `/resume/` renders readable sheet; external and `mailto:` links work; visitor counter renders `--`. | E2E (Playwright) · `client/tests/browser/controls.spec.ts` and `client/tests/browser/interactions.spec.ts` |
| AC-12 | Context with `reducedMotion: 'reduce'` + keyboard tab walk | Tab through header, hero, tabs, project links, contact copy button | Every interactive element shows visible `:focus-visible` outline (`outlineWidth >= 2px`), hit areas meet `>= 44x44` CSS px on header/dock/icon/tab controls, `tablist`/`tab`/`tabpanel` attributes valid, Magic UI motion paused, zero GIF fetches when in avatar mode. | E2E (Playwright) · `client/tests/browser/accessibility.spec.ts` |
| AC-13 | `client/components.json` and `client/src/components/ui/` | Inspect JSON schema and registry usage | `components.json` lists `"@magicui": "https://magicui.design/r/{name}.json"`, Tailwind v4 `@tailwindcss/vite` active, shadcn/ui and Magic UI components imported and built cleanly. | Unit · `client/tests/portfolio.test.mjs` |
| AC-14 | `client/README.md` | Inspect placeholder swap guide sections | Lists exact paths, aspect ratios, dimensions, and config keys for portrait + `coding-avatar` toggle, 3 localized PDFs, 4 project previews, Django/Spring Boot data, public email, `PUBLIC_VISITOR_COUNTER_API` + JSON shape, and org logos. | Review check + manual verification |
| AC-15 | Paper artboards (pre-code) and implemented screenshots (post-code) | Run independent strict tech recruiter review (`antigravity` / `gemini-4-neon-xhigh`) | Scores 0 to 10 on Hireability, Aesthetic, Creativity with 9.5 average target; actionable sub-9.5 findings iterated and re-scored. | Independent review record |

## Boundaries and fixtures

- **Real build output (`client/dist/`)**: Node tests read built HTML files directly via `cheerio` instead of mocking Astro templates. Running `npm test` after both `/` and `/RPPDev/` builds tests real asset and link resolution.
- **Filesystem boundary (`resume-pdf.ts`)**: Accepts an injectable `publicDir` parameter so unit tests use `node:fs/promises` `mkdtemp` directories with and without dummy PDF files without mutating `client/public/resume/`.
- **Network boundary (`visitor-counter.ts` and Playwright)**: Unit tests inject a stub `fetch` implementation, including a short `50ms` timeout override to exercise `AbortController`. In production builds, `BaseLayout.astro` renders `<meta name="visitor-counter-api" content={endpoint}>` only when `PUBLIC_VISITOR_COUNTER_API` is set, and `VisitorCounter.tsx` reads that endpoint on mount. Playwright verifies both the default unset build (zero counter network calls, `--` rendered) and live/failing browser flows by injecting the `<meta>` tag via `page.route()` HTML interception and mocking the target JSON endpoint, with zero test-only backdoors in application code.
- **Clipboard boundary (`CopyEmailButton.tsx`)**: Playwright stubs `navigator.clipboard.writeText` via `page.addInitScript` for deterministic success and rejection paths in headless Chromium.
- **Why E2E is reserved for browser specs**: `scrollWidth`, above-the-fold `getBoundingClientRect()` at `1280x800`, `prefers-reduced-motion`, `javaScriptEnabled: false`, `:focus-visible`, `@media print` emulation (`page.emulateMedia({ media: 'print' })`), and `localStorage` persistence across reloads require a real Chromium layout engine.

## Test-first sequence

1. **Slice 1 · Pure helpers (`paths.ts`, `resume-pdf.ts`, `visitor-counter.ts`)**
   - Write `client/tests/resume-pdf.test.mjs` and `client/tests/visitor-counter.test.mjs`.
   - Expected first failure: `ERR_MODULE_NOT_FOUND` for missing helper modules.
   - Implement helpers until `node --test tests/resume-pdf.test.mjs tests/visitor-counter.test.mjs` passes.
2. **Slice 2 · Content, tokens, and 6-route static build**
   - Write `client/tests/portfolio.test.mjs` and `client/tests/portfolio-locales.test.mjs` covering AC-1, AC-3, AC-7 factual limits + forbidden claims, AC-8 4-card contract, AC-10 6 routes, AC-11 base paths, and AC-13 `components.json`.
   - Expected first failure: missing `dist/resume/index.html`, wrong section count (`6` instead of `4`), missing localized portfolio strings.
   - Install dependencies, configure `components.json` + Tailwind v4 tokens, implement `site-config.ts`, `portfolio.ts`, Astro components, islands, SVG schematics, and 6 routes.
   - Pass condition: `npm run build && npm test` exits 0 for both `/` and `/RPPDev/`.
3. **Slice 3 · Browser layout, controls, tabs, copy, counter, print, and accessibility**
   - Update `client/tests/browser/controls.spec.ts` and add `portfolio-layout.spec.ts`, `interactions.spec.ts`, `visitor-counter.spec.ts`, `resume-route.spec.ts`, `assets.spec.ts`, and `accessibility.spec.ts` (replacing obsolete `introduction.spec.ts` assertions tied to the old editorial résumé).
   - Expected first failure on any unimplemented interactive behavior (tabs, copy fallback, fold check, mobile dock hide, print media).
   - Fix code until `npm run test:e2e` passes cleanly with zero console/page errors.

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

[.github/workflows/client.yml](../../../.github/workflows/client.yml) executes all five commands above on every `pull_request` and `merge_group`. Update `client/package.json`'s `"test"` script to run all new `tests/*.test.mjs` suites so CI picks them up automatically without modifying the workflow file.

### Exploratory browser flows and screenshot captures

During `webapp-testing` and before independent review, capture and inspect Chromium screenshots from the built preview server:

1. `/` desktop `1280x800` light (above the fold + full page)
2. `/` desktop `1280x800` dark (above the fold + full page)
3. `/` mobile `390x844` light and dark
4. `/ja/` desktop `1280x800` light (verifying `エドアルド ハンバウスケ` integration and CJK line heights)
5. `/pt-br/` desktop `1280x800` light (verifying Portuguese copy lengths and no nav wrapping overflow)
6. `/resume/` desktop light (screen view + emulated `print` media check confirming single-page fit)
7. Narrow stress check at `320x800` confirming zero horizontal overflow.

Inspect keyboard focus ring visibility under sticky top bar and floating bottom dock, `Education` tab switch smoothness, copy-email success and fallback messages, and crispness of transparent AWS Credly badges on both `#F7F5F0` and `#0E1520`.
