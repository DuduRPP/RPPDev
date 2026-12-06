# Portfolio redesign architecture

- **Issue**: [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27)
- **Requirements revision**: rev 1 (confirmed in Orca Chat `orca_session_id:295f2895-a568-4729-aab1-9e4aae038f93`) + rev 3 maintainer change requests on commit `6d53d70`
- **Architecture revision**: rev 2
- **Test specification**: [test-spec.md](test-spec.md) (rev 2)
- **Design guide**: [docs/design-system.md](../../design-system.md) (rev 4)
- **Integration base**: `dev` (`9f21708ab84b276e280eb4a4af7ee41c59916f98`)

## Proposed design

**Review question.** How do 9 localized static routes (`en`, `ja`, `pt-BR` across portfolio, printable résumé, and coming-soon blog) share one typed source of truth, integrate the requested Magic UI islands and interactive deep-dive controls, stay readable without JavaScript, avoid 404 PDF or blog links, and respect `prefers-reduced-motion`?

```mermaid
flowchart TD
    accTitle: Portfolio, résumé, and blog data flow with progressive enhancement
    accDescr: Astro builds 9 static localized routes from typed content, site config, and build-time PDF detection. Focused React islands add Magic UI motion, modals, flip card, split CV menu, and live visitor counter without breaking no-JS reading.
    Config["Data · site-config.ts"] --> Pages["UI · Astro pages (9 routes)"]
    Content["Data · portfolio.ts"] --> Pages
    PdfCheck["Logic · resume-pdf.ts"] --> Pages
    Disk[("Storage · public/resume/*.pdf")] -->|build-time existsSync| PdfCheck
    Pages --> Shell["UI · BaseLayout.astro + ThemeStartup.astro + JapaneseBackdrop.astro"]
    Shell -->|data-js & data-theme| ThemeBtn["UI · AnimatedThemeToggler.tsx"]
    ThemeBtn <-->|read/write resume-theme| LocalStore[("Storage · localStorage")]
    Pages --> Progress["UI · ScrollProgress.tsx (Magic UI)"]
    Pages --> CvMenu["UI · ResumeActionMenu.tsx"]
    Pages --> Flip["UI · PortraitFlipCard.tsx"]
    Pages --> Tabs["UI · ExperienceEducationTabs.tsx"]
    Pages --> Skills["UI · SkillsMarquee.tsx (Magic UI)"]
    Pages --> Modal["UI · ProjectDetailModal.tsx + MagicCard"]
    Pages --> Copy["UI · CopyEmailButton.tsx + Confetti"]
    Pages --> Dock["UI · SocialDock.tsx (side rail / bottom pill)"]
    Pages --> Counter["UI · VisitorCounter.tsx (NumberTicker)"]
    Counter -->|when env set · 4s timeout| Api[("External · PUBLIC_VISITOR_COUNTER_API")]
    Api -->|valid integer JSON| Counter
    Api -.->|unset, timeout, error, bad JSON · render '--'| Counter
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef logic fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    classDef ext fill:#fef3c7,stroke:#b45309,color:#451a03
    class Pages,Shell,ThemeBtn,Progress,CvMenu,Flip,Tabs,Skills,Modal,Copy,Dock,Counter ui
    class PdfCheck logic
    class Config,Content,Disk,LocalStore data
    class Api ext
```

### Code map

| Diagram symbol | Repo path and status | Ownership |
| --- | --- | --- |
| `site-config.ts` | `client/src/content/site-config.ts` (proposed) | Single typed config for public email placeholder (`eduardo@example.com`), social URLs, default portrait side (`'placeholder' \| 'photo' \| 'coding-avatar'`), portrait image path, optional organization logos, localized PDF file metadata, and blog status flag. |
| `portfolio.ts` | `client/src/content/portfolio.ts` (proposed) | Typed localized copy for `en`, `ja`, and `pt-BR`: Hero tagline + 3 achievement highlight cards, Experience, Education, Skills (3 uniform rows with icon keys), Certifications (Credly URLs + exam codes), Languages (SVG flag keys), 4 Projects including modal deep-dive fields (`problem`, `architecture`, `highlights`, `status`), Contact, Blog coming-soon copy, UI labels, and printable résumé strings. |
| `resume.ts` | `client/src/content/resume.ts` (existing, updated or re-export wrapper) | Clean compatibility wrapper or retired once `portfolio.ts` owns all route copy. |
| `paths.ts` | `client/src/lib/paths.ts` (proposed) | Composes `import.meta.env.BASE_URL`-safe routes and public asset paths for both `/` and `/RPPDev/`. |
| `resume-pdf.ts` | `client/src/lib/resume-pdf.ts` (proposed) | Build-time helper checking `client/public/resume/<filename>` with `fs.existsSync` and emitting verified download metadata only when a real PDF exists. |
| `visitor-counter.ts` | `client/src/lib/visitor-counter.ts` (proposed) | Pure parser and `fetch` client for `PUBLIC_VISITOR_COUNTER_API` with `AbortController` (`4000ms`). Validates finite non-negative integers (`{ count }` or `{ visits }`) up to `999_999_999`; returns `null` on failure. |
| `BaseLayout.astro` | `client/src/layouts/BaseLayout.astro` (proposed) | Shared HTML shell for all 9 routes. Sets `lang`, metadata, favicon with `withBase`, inline `ThemeStartup`, font declarations (`Shippori Mincho B1`, `Plus Jakarta Sans`, `Zen Kaku Gothic New`, `JetBrains Mono`), optional `<meta name="visitor-counter-api">`, and responsive `scroll-padding`. |
| `ThemeStartup.astro` | [client/src/components/ThemeStartup.astro](../../../client/src/components/ThemeStartup.astro) (existing, updated) | Synchronous head script setting `data-js="true"` and restoring `'resume-theme'` (`light` default, never auto-forced dark from OS preference) before first paint. |
| `JapaneseBackdrop.astro` | `client/src/components/JapaneseBackdrop.astro` (proposed) | Inline SVG (`aria-hidden="true"`, `pointer-events-none`) outer-rail atmosphere: left vertical Kanji `設計・開発`, `22.9°S · 47.0°W` coordinate mark, subtle `Seigaiha` waves in the Hero corner, sparse `Sakura` petals (CSS drift paused under `prefers-reduced-motion: reduce`), hidden on mobile and print. |
| `TopNav.astro` | `client/src/components/TopNav.astro` (proposed) | Sticky top bar with carved `ER` hanko SVG monogram, `About`, `Projects`, `Contact`, highlighted `Blog` (`Soon`) pill, `LanguageControl` (with inline SVG flag), `AnimatedThemeToggler`, and `2px` bottom Magic UI `ScrollProgress`. |
| `LanguageControl.astro` | [client/src/components/LanguageControl.astro](../../../client/src/components/LanguageControl.astro) (existing, updated) | Native `<details>` disclosure accepting `routeSuffix` (`''`, `'resume/'`, or `'blog/'`) so switching locale keeps the current page type and works without JS. Renders inline SVG flags (`UK`, `JP`, `BR`). |
| `AnimatedThemeToggler.tsx` | `client/src/components/AnimatedThemeToggler.tsx` (proposed) | React island wrapping Magic UI `animated-theme-toggler`. Hidden without JS (`html:not([data-js="true"])`), updates `data-theme` and `aria-pressed`, persists `'resume-theme'` (catching `SecurityError`), syncs on `pageshow`. Uses View Transitions circular clip-path reveal when supported and reduced motion is off; swaps instantly otherwise. |
| `HeroSection.astro` | `client/src/components/HeroSection.astro` (proposed) | Lean asymmetric Hero: location + `VisitorCounter` metadata row, `Shippori Mincho B1` `h1` (`Eduardo Rambauske` + `エドアルド ハンバウスケ` on `/ja/`), honest subtitle (`Software Engineer · Backend & Systems`), 1-line tagline with Magic UI `Highlighter` accents (`C++ / C#`, `>100,000 MAU`, `AI Engineering.`), 3 position/achievement highlight cards (`SiDi · Samsung`, `Unicamp`, `2x AWS · N1`), single `ResumeActionMenu`, colorful brand social links (`GitHub`, `LinkedIn`, `Email`), and `PortraitFlipCard` with persistent bilingual caption (`エドアルド · 22.9°S · Campinas, BR`). |
| `ResumeActionMenu.tsx` | `client/src/components/ResumeActionMenu.tsx` (proposed) | Single unified `CV / Résumé` split button (shadcn `DropdownMenu`). Primary left half is a real `<a href>` to localized `/resume/` (works without JS). Right chevron `▾` opens menu with `View interactive résumé` and either verified `Download PDF` (`download` attribute) or calm `Save PDF via print` hint linking to `/resume/` (zero 404). |
| `PortraitFlipCard.tsx` | `client/src/components/PortraitFlipCard.tsx` (proposed) | Interactive 3D flip card (`Photo ⇄ GIF` toggle button, `44x44` effective touch zone) switching between the `4:5` portrait photo/placeholder and `coding-avatar.png` / `coding-avatar.gif` with a localized pause/play control on the avatar side. Under `prefers-reduced-motion: reduce`, switches instantaneously without 3D transform and never requests `coding-avatar.gif`. |
| `ExperienceEducationTabs.tsx` | `client/src/components/ExperienceEducationTabs.tsx` (proposed) | React island wrapping shadcn `Tabs` (`Experience` selected by default). Uses `forceMount` so both panels stack visibly when JS is disabled. |
| `SkillsMarquee.tsx` | `client/src/components/SkillsMarquee.tsx` (proposed) | Compact Magic UI `Marquee` high-res colored vector icon ribbon paired with static uniform grouped skill chips (`Production & systems`, `Backend & cloud`, `AI Engineering · Current studies`). All chips share solid `--border-default` styling (zero special AI highlight). Pauses on hover and stops on reduced motion. |
| `BrandIcons.tsx` & `LanguageFlags.astro` | `client/src/components/icons/` (proposed) | Recognizable inline SVG brand marks (`simple-icons` paths, never 2-letter monogram boxes) for socials and technical skills, minimal `lucide-react` stroke icons for conceptual AI Engineering items, and one shared set of 5 crisp rounded-rect `21x14` inline SVG language flags (`BR`, `GB`, `JP`, `ES`, `KR`) across desktop and mobile. |
| `AboutSection.astro` | `client/src/components/AboutSection.astro` (proposed) | Renders concise positioning line, `ExperienceEducationTabs`, `SkillsMarquee` + uniform skill grid, large `76x76` desktop (`64x64` mobile) local transparent AWS Credly badges linked directly with zero visible issuer text, and `Languages` with inline SVG flags. |
| `ProjectsSection.astro` & `ProjectDetailModal.tsx` | `client/src/components/ProjectsSection.astro`, `client/src/components/ProjectDetailModal.tsx` (proposed) | Asymmetric Magic UI `BentoGrid` + `MagicCard` wrapper (`Shamu` 58% / `RPPDev` 42% featured row; `Django` and `Spring Boot` dashed placeholder companion row). Clicking `Details` / `Preview slot` opens a localized shadcn `Dialog` modal displaying larger `16:10` schematic, `Problem`, `Architecture`, `Status`, stack tags, and GitHub link (`Esc` closes and restores trigger focus). Without JS, direct GitHub `<a href>` links and summaries remain accessible. |
| `ContactSection.astro` & `CopyEmailButton.tsx` | `client/src/components/ContactSection.astro`, `client/src/components/CopyEmailButton.tsx` (proposed) | Availability line (`Aug 2027`, `Brazil, Japan, Europe`, `European passport`), visible selectable `eduardo@example.com`, colorful `GitHub` and `LinkedIn` links, `Send email` (`mailto:`), and `Copy email` button firing a subtle Magic UI `Confetti` burst (`#B82E1C`, `#C9973E`, `#F2C2CB`) on copy success when reduced motion is off. Announces status via `aria-live="polite"` and selects email with manual-copy hint if clipboard write fails. |
| `SocialDock.tsx` | `client/src/components/SocialDock.tsx` (proposed) | Magic UI `Dock` inside `<MotionConfig reducedMotion="user">`. At `>=1080px`, renders as a fixed **vertical floating pill inside the right outer rail** (`right: 24px`, vertically centered, zero overlap with `820px` main column). At `768px` to `1079px`, falls back to a **scroll-revealed bottom horizontal pill** triggered via `IntersectionObserver` once the Hero CTA row leaves the viewport. Hidden below `768px` and in print. Contains colorful `GitHub`, `LinkedIn`, `Email`, `CV`, and `Blog` links with localized tooltips. |
| `VisitorCounter.tsx` | `client/src/components/VisitorCounter.tsx` (proposed) | Hydrated with `client:idle`. Renders reserved-width `--` pill on SSR, reads `<meta name="visitor-counter-api">` on mount, and animates valid integers via Magic UI `NumberTicker` only when reduced motion is off. |
| `ResumeSheet.astro` | `client/src/components/ResumeSheet.astro` (proposed) | Printable one-page résumé for `/resume/`, `/ja/resume/`, `/pt-br/resume/` with unified `Download / Print PDF` split control (no leaked dev labels), dedicated Unicamp track subtitle line, and strict `@media print` sheet rules. |
| `BlogComingSoon.astro` | `client/src/components/BlogComingSoon.astro` (proposed) | Clean localized placeholder page for `/blog/`, `/ja/blog/`, `/pt-br/blog/` preventing 404s from the highlighted header `Blog` pill, sharing `TopNav`, theme, language switcher, and a return link to the portfolio. |
| `Astro pages (9 routes)` | `client/src/pages/{index,resume,blog,ja/index,ja/resume,ja/blog,pt-br/index,pt-br/resume,pt-br/blog}.astro` | Thin localized static route entries. |
| `components.json` & `ui/*` | `client/components.json`, `client/src/components/ui/*.tsx` (proposed) | Registers `"@magicui": "https://magicui.design/r/{name}.json"` and holds shadcn/ui + Magic UI components styled with semantic tokens. |
| `public/images/projects/*.svg` | `client/public/images/projects/{shamu,rppdev,django-api,spring-boot-api}-{light,dark}.svg` | Swappable `800x500` (`16:10`) paired light and dark SVG drafting schematics (`FIG. 01` to `FIG. 04`). |

### Trace of AC-6 through the boundary

When `PUBLIC_VISITOR_COUNTER_API` is unset, `BaseLayout.astro` omits `<meta name="visitor-counter-api">`. Static SSR renders `--` inside a fixed-minimum-width pill (`min-w-[98px]`), and `VisitorCounter.tsx` returns immediately with zero `fetch` calls. When set, `fetchVisitorCount` issues a `GET` request with `Accept: application/json`, `mode: 'cors'`, and a `4000ms` abort signal. Valid JSON (`{ "count": 1248 }` or `{ "visits": 1248 }`, finite integer `0 <= n <= 999_999_999`) formats with `Intl.NumberFormat(locale)` and animates via `NumberTicker` when reduced motion is off. Errors, non-2xx statuses, CORS failures, timeouts, or malformed payloads return `null` and keep `--` silently rendered.

### Key technical decisions

1. **Single unified `CV / Résumé` split control (`ResumeActionMenu.tsx` + `resume-pdf.ts`)**: Replaces separate `View résumé` and `Download PDF` buttons in the Hero with one compact split action. Left side links straight to localized `/resume/`; chevron menu offers `View interactive résumé` plus `Download PDF` only when `fs.existsSync` finds `resume-<locale>.pdf` in `client/public/resume/`. Otherwise it shows a quiet `Save PDF via print` link to `/resume/` (zero 404).
2. **Localized `/blog/` coming-soon routes**: Keeping a highlighted `Blog` pill in `TopNav` requires a real destination on every locale and under both `/` and `/RPPDev/`. Three lightweight static routes (`/blog/`, `/ja/blog/`, `/pt-br/blog/`) prevent 404s and make future Astro Content Collections integration straightforward.
3. **Self-hosted Option A display/body/mono fonts + unicode-range Japanese webfonts**: Bundle `@fontsource-variable/plus-jakarta-sans` and `@fontsource-variable/jetbrains-mono` plus Latin subset of `@fontsource/shippori-mincho-b1` in `dist/` (respects `ASTRO_BASE_PATH` and works offline in Playwright/CI). Load full Japanese glyphs for `Shippori Mincho B1` and `Zen Kaku Gothic New` via unicode-range Google Fonts `<link rel="stylesheet">` with `display=swap` and native Mincho/Gothic CJK fallbacks (`"Hiragino Mincho ProN"`, `"Yu Mincho"`, `"Hiragino Sans"`, `"Yu Gothic"`), avoiding 15+ MB static CJK font bloat in `dist/`.
4. **Inline SVG flags instead of Unicode regional indicators**: Windows Chromium renders raw flag emojis (`🇧🇷`, `🇯🇵`) as two-letter monochrome boxes (`BR`, `JP`). Rounded-rect inline SVG flags satisfy both the maintainer's request for colorful language flags and AC-3's zero-broken-glyph guarantee across all operating systems.
5. **Responsive side-rail-first `SocialDock`**: At `>=1080px`, the `820px` main column leaves `>=130px` per side (`230px` at `1280px`), giving the `56px` vertical dock generous clearance with zero overlap at any scroll offset. Between `768px` and `1079px`, the dock switches cleanly to a scroll-revealed bottom horizontal pill. Below `768px` and in print, it hides completely.
6. **Lazy GIF loading on `PortraitFlipCard`**: Do not mount `<img src="...coding-avatar.gif">` (4.9 MB) on initial page load unless the user actively flips to the avatar side (or explicitly sets `mode: 'coding-avatar'`) AND `prefers-reduced-motion: reduce` is inactive. Always render `coding-avatar.png` (`93 KB`) first and when paused or reduced motion is requested.
7. **Uniform skill chip styling with honest row label**: Honor the maintainer request to remove the dashed/accent highlight on AI Engineering skills while preserving AC-7 via the quiet row heading `AI Engineering · Current studies` (and localized equivalents `AIエンジニアリング・学習中` / `Engenharia de IA · Em estudo`).
8. **Single Tailwind v4 dark mode selector**: Declare `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` in `client/src/styles/global.css` so light mode stays the default even when the OS reports `prefers-color-scheme: dark`.
9. **No-JS parity and factual guardrail suite**: All 4 core sections, both Experience and Education tab panels (`forceMount` + `html:not([data-js="true"])`), `/resume/`, `/blog/`, external links, and `mailto:` work with JavaScript disabled. Automated Node tests check built HTML across all 3 locales for AC-7 limits and forbid unverified claims (no active `AI Engineer` title in subtitle, no UWP migration authorship, no fabricated percentages, retain `potential` on `10+` issues, `Europe` rather than `EU` citizenship, `Samsung向けプロジェクト` in `ja`, `Engenharia de IA` in `pt-BR`).

## Application-wide impact

- **Routes**: Expands from 3 routes (`/`, `/ja/`, `/pt-br/`) to 9 static routes by adding `/resume/` (x3) and `/blog/` (x3).
- **Dependencies in `client/package.json`**: Adds `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/react-slot`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `motion`, `rough-notation`, `canvas-confetti`, `@types/canvas-confetti`, `@fontsource/shippori-mincho-b1`, `@fontsource-variable/plus-jakarta-sans`, and `@fontsource-variable/jetbrains-mono`. (Swap Magic UI `bento-grid`'s arrow to `lucide-react` instead of installing `@radix-ui/react-icons`.)
- **Shared docs to update with implementation**:
  - [docs/architecture.md](../../architecture.md) (9 routes, `portfolio.ts`, `site-config.ts`, React/Magic UI islands, `components.json`).
  - [docs/testing.md](../../testing.md) (updated Node and Playwright suites).
  - [client/README.md](../../../client/README.md) (AC-14 placeholder swap guide including `PortraitFlipCard` default side, optional `icon-cloud` swap note, 3 localized PDFs, 4 project previews, Django/Spring Boot slots, public email, `PUBLIC_VISITOR_COUNTER_API`, optional org logos, and `/blog/` setup).
  - [README.md](../../../README.md) (updated portfolio overview, routes, and verified screenshots).
- **CI workflow**: Existing [.github/workflows/client.yml](../../../.github/workflows/client.yml) executes `npm ci`, `npm run build`, `npm test`, Playwright install, `npm run test:e2e`, and `ASTRO_BASE_PATH=/RPPDev/ npm run build && npm test`. Update `client/package.json`'s `"test"` script to execute all new `tests/*.test.mjs` files without modifying CI YAML.

## Implementation order

Each slice follows the test-first sequence in [test-spec.md](test-spec.md):

1. **Dependencies, shadcn/ui, Magic UI, and tokens**: Install npm packages, add `client/components.json` with `@magicui`, scaffold shadcn/ui (`button`, `tabs`, `badge`, `tooltip`, `dialog`, `dropdown-menu`, `separator`) and Magic UI (`animated-theme-toggler`, `scroll-progress`, `highlighter`, `confetti`, `bento-grid`, `magic-card`, `marquee`, `dock`, `number-ticker`, `blur-fade`), and write three-layer tokens in `client/src/styles/global.css`.
2. **Core logic helpers and typed content**: Implement `paths.ts`, `resume-pdf.ts`, `visitor-counter.ts`, `site-config.ts`, and tri-locale `portfolio.ts` including project modal deep-dive text and blog coming-soon text.
3. **Layout shell, backdrop, and navigation**: Build `BaseLayout.astro`, updated `ThemeStartup.astro`, `JapaneseBackdrop.astro`, `TopNav.astro` (with `Blog` pill + `ScrollProgress`), updated `LanguageControl.astro` (SVG flags + route preservation), `AnimatedThemeToggler.tsx`, and responsive `SocialDock.tsx`.
4. **Portfolio sections and islands**: Build `HeroSection.astro` (with `Highlighter` + 3 highlight cards + `ResumeActionMenu.tsx` + `PortraitFlipCard.tsx` + `VisitorCounter.tsx`), `AboutSection.astro` (`ExperienceEducationTabs.tsx`, `SkillsMarquee.tsx` + uniform brand-icon skill chips, `76x76` AWS Credly badges without issuer text, `LanguageFlags.astro`), `ProjectsSection.astro` (asymmetric `BentoGrid` + `MagicCard` + paired `16:10` SVG schematics + `ProjectDetailModal.tsx`), and `ContactSection.astro` (`CopyEmailButton.tsx` + `Confetti`).
5. **Printable résumé and blog coming-soon routes**: Build `ResumeSheet.astro`, `/resume/` (x3), `BlogComingSoon.astro`, and `/blog/` (x3).
6. **Documentation and frontend quality passes**: Update `client/README.md`, `docs/architecture.md`, `docs/testing.md`, and root `README.md`. Run `impeccable` (`polish`), `web-design-guidelines`, `webapp-testing` (desktop/mobile light/dark + modal/dropdown/flip captures), and `deslop`.

### Implementation polish notes carried forward

- Omit all Paper board annotation text from live product code (`MARQUEE ▸`, `SIDE`, `uniform solid chips`, `No floating dock on mobile`, `Confetti on copy`).
- Never render `Credly issuer page` visible caption under AWS badges; link each entire badge tile directly to Credly with clear accessible link text (`AWS Certified Cloud Practitioner (opens Credly verification in a new tab)`).
- Keep the Unicamp track (`Computer Engineering · Computer Systems track (enrolled)`) on its own dedicated subtitle line inside `ResumeSheet.astro` (do not prepend unverified `B.S.`).
- Render one shared DOM across desktop and mobile (`Technical skills` -> `Certifications` -> `Languages` order) so narrow viewports keep all skill chips, full `Cambridge B2 First (CEFR B2)` qualifiers, full UK/KR SVG flag detail, full official AWS certification titles, full `H1 2026 Manager-Selected Award · High Performance`, and `16:10` SVG schematic plates on all 4 project cards. Use a `2+1` highlight card wrap below `420px`, place the mobile `Photo / GIF` flip control below the `88x106` frame (never over artwork), start `ScrollProgress` at `0%` width at `y = 0`, and verify zero horizontal overflow at `320px`.
- Keep small SVG node sublabels inside `public/images/projects/*-dark.svg` at `>=10px` rendered size in `#96A4B8`.
- Round 4 recruiter watch-items (`9.57 / 10`, `13 / 13` guardrails): include Django inside `SkillsMarquee` with CSS `mask-image` edge fades; keep GitHub and LinkedIn colorful brand icons visible in dark mode Contact via one shared DOM; render the larger `16:10` schematic inside `ProjectDetailModal` with clean vertical scroll; verify `>= 4.5:1` contrast on the dark-mode `Blog` pill `Soon` badge and `>= 44x44` hit areas on mobile `Photo / GIF` + pause controls; strip Paper's explanatory `"When no PDF is uploaded:"` label from the live CV dropdown fallback; align `/pt-br/` (`Mantendo`) and `/ja/` (`保守・開発`) hero verbs with EN `Maintaining`.
