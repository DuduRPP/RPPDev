# Portfolio redesign architecture

- **Issue**: [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27)
- **Requirements revision**: rev 1 (confirmed in Orca Chat `orca_session_id:295f2895-a568-4729-aab1-9e4aae038f93`)
- **Architecture revision**: rev 1
- **Test specification**: [test-spec.md](test-spec.md) (rev 1)
- **Design guide**: [docs/design-system.md](../../design-system.md) (rev 3)
- **Integration base**: `dev` (`9f21708ab84b276e280eb4a4af7ee41c59916f98`)

## Proposed design

**Review question.** How do localized portfolio and printable résumé routes share one typed source of truth, stay readable with JavaScript disabled, avoid 404 PDF links, and handle live or failing visitor counter requests cleanly?

```mermaid
flowchart TD
    accTitle: Portfolio and résumé data, progressive enhancement, and counter flow
    accDescr: Astro pages read typed locale content, site config, and build-time PDF resolution to emit static HTML. Optional React islands hydrate interactive controls without breaking no-JS reading.
    Config["Data · site-config.ts"] --> Pages["UI · Astro pages (6 routes)"]
    Content["Data · portfolio.ts"] --> Pages
    PdfCheck["Logic · resume-pdf.ts"] --> Pages
    Disk[("Storage · public/resume/*.pdf")] -->|build-time existsSync| PdfCheck
    Pages --> Shell["UI · BaseLayout.astro + ThemeStartup.astro"]
    Shell -->|data-js & data-theme| ThemeBtn["UI · ThemeControl.astro"]
    ThemeBtn <-->|read/write resume-theme| LocalStore[("Storage · localStorage")]
    Pages --> Tabs["UI · ExperienceEducationTabs.tsx"]
    Pages --> Copy["UI · CopyEmailButton.tsx"]
    Pages --> Dock["UI · SocialDock.tsx (Magic UI)"]
    Pages --> Counter["UI · VisitorCounter.tsx (Magic UI)"]
    Counter -->|when env set · 4s timeout| Api[("External · PUBLIC_VISITOR_COUNTER_API")]
    Api -->|valid integer JSON| Counter
    Api -.->|unset, timeout, error, bad JSON · render '--'| Counter
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef logic fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    classDef ext fill:#fef3c7,stroke:#b45309,color:#451a03
    class Pages,Shell,ThemeBtn,Tabs,Copy,Dock,Counter ui
    class PdfCheck logic
    class Config,Content,Disk,LocalStore data
    class Api ext
```

### Code map

| Diagram symbol | Repo path and status | Ownership |
| --- | --- | --- |
| `site-config.ts` | `client/src/content/site-config.ts` (proposed) | Single typed config for public email placeholder, social URLs, portrait mode (`placeholder` \| `photo` \| `coding-avatar`), portrait image path, optional organization logos, and localized PDF file metadata. |
| `portfolio.ts` | `client/src/content/portfolio.ts` (proposed) | Typed localized copy for `en`, `ja`, and `pt-BR` covering Hero, Experience, Education, Skills, Certifications, Languages, 4 Projects (2 real, 2 placeholder), Contact, UI labels, and printable résumé metadata. |
| `resume.ts` | `client/src/content/resume.ts` (existing, updated or re-export wrapper) | Preserves clean module entry point or retires redundant old schema once `portfolio.ts` owns all copy for both portfolio and `/resume/` routes. |
| `resume-pdf.ts` | `client/src/lib/resume-pdf.ts` (proposed) | Build-time helper checking `client/public/resume/<filename>` with `fs.existsSync` and composing base-path-aware download attributes only when a real file exists. |
| `visitor-counter.ts` | `client/src/lib/visitor-counter.ts` (proposed) | Pure parser and fetch client for `PUBLIC_VISITOR_COUNTER_API` with `AbortController` timeout (`4000ms`). Validates finite non-negative integer JSON (`{ count }` or `{ visits }`) and returns `null` on failure. |
| `BaseLayout.astro` | `client/src/layouts/BaseLayout.astro` (proposed) | Shared HTML shell for all 6 routes. Sets `lang`, metadata, favicon with `BASE_URL`, inline `ThemeStartup`, font declarations, and `scroll-padding` offsets. |
| `ThemeStartup.astro` | [client/src/components/ThemeStartup.astro](../../../client/src/components/ThemeStartup.astro) (existing, updated) | Runs before CSS render. Sets `data-js="true"` on `<html>` and restores `'resume-theme'` (`light` or `dark`) from `localStorage` without flash. |
| `TopNav.astro` | `client/src/components/TopNav.astro` (proposed) | Sticky top bar with `ER` hanko SVG monogram, section anchor links (`About`, `Projects`, `Contact`), `LanguageControl`, and `ThemeControl`. Compact responsive layout at `320px` and `390px`. |
| `LanguageControl.astro` | [client/src/components/LanguageControl.astro](../../../client/src/components/LanguageControl.astro) (existing, updated) | Native `<details>` language switcher. Accepts a `routeSuffix` (`''` or `'resume/'`) so switching locale on `/resume/` navigates to `/ja/resume/` or `/pt-br/resume/` rather than `/ja/`. |
| `ThemeControl.astro` | [client/src/components/ThemeControl.astro](../../../client/src/components/ThemeControl.astro) (existing, updated) | Native icon button hidden without JS (`hidden`), revealed inline. Toggles `data-theme`, updates `aria-pressed`, persists to `localStorage`, and syncs on `pageshow` bfcache restore. |
| `HeroSection.astro` | `client/src/components/HeroSection.astro` (proposed) | Asymmetric Hero with `Eduardo Rambauske` (`h1`), integrated `エドアルド ハンバウスケ` on `/ja/`, honest subtitle (`Software Engineer · Backend & Systems`), value statement naming target post-grad Software Engineer and AI Engineer roles, 3-item proof bar (`Chromium Windows app >100k MAU`, `Unicamp #3 LATAM`, `2x AWS · JLPT N1`), `View résumé` CTA, conditional `Download PDF` link (only when a verified PDF exists), social links, `VisitorCounter` in metadata row, and `HeroPortrait.astro` with persistent bilingual caption (`エドアルド · 22.9°S · Campinas, BR`). |
| `HeroPortrait.astro` | `client/src/components/HeroPortrait.astro` (proposed) | Switches cleanly on `siteConfig.heroPortrait.mode`: crisp `4:5` architectural SVG portrait frame (`placeholder`, default), user photo (`photo`), or reused `coding-avatar.png`/`.gif` with keyboard pause/play toggle and reduced-motion guard (`coding-avatar`). |
| `ExperienceEducationTabs.tsx` | `client/src/components/ExperienceEducationTabs.tsx` (proposed) | React island wrapping shadcn/ui `Tabs` (`Experience` active by default). Uses `forceMount` on both panels so CSS reveals both stacked panels when `html:not([data-js="true"])` (no-JS fallback). |
| `AboutSection.astro` | `client/src/components/AboutSection.astro` (proposed) | Renders brief positioning statement, `ExperienceEducationTabs`, visible grouped `Skills`, and 2-column `Certifications & Languages` with local `600x600` transparent AWS Credly badges (`48x48` display). |
| `ProjectsSection.astro` | `client/src/components/ProjectsSection.astro` (proposed) | Responsive `2x2` grid (`grid-cols-1 md:grid-cols-2`) rendering 4 cards with `16:10` SVG architectural schematic preview images stored under `client/public/images/projects/`. Clearly labels Django and Spring Boot cards as editable placeholders with dashed borders. |
| `ContactSection.astro` | `client/src/components/ContactSection.astro` (proposed) | Closing availability note, GitHub and LinkedIn links, visible selectable `mailto:` email, and `CopyEmailButton`. |
| `CopyEmailButton.tsx` | `client/src/components/CopyEmailButton.tsx` (proposed) | Copies email via `navigator.clipboard.writeText`, announces localized confirmation in an `aria-live="polite"` node, and selects the email text with a fallback hint when clipboard write fails or is blocked. |
| `SocialDock.tsx` | `client/src/components/SocialDock.tsx` (proposed) | React island using Magic UI `Dock` and `DockIcon` inside `<MotionConfig reducedMotion="user">`. Hidden below `768px` (`hidden md:flex`) and in print (`print:hidden`). Uses `IntersectionObserver` on the Hero action bar so the dock appears only after the user scrolls past the initial fold, avoiding overlap with the `SiDi` card at `1280x800`. Holds GitHub, LinkedIn, Email, and Résumé links with localized tooltips. |
| `VisitorCounter.tsx` | `client/src/components/VisitorCounter.tsx` (proposed) | React island hydrated with `client:idle`. Renders reserved-width `--` pill on SSR and delegates fetch/parsing to `visitor-counter.ts`. Uses Magic UI `NumberTicker` only when a valid integer arrives and reduced motion is off. |
| `ResumeSheet.astro` | `client/src/components/ResumeSheet.astro` (proposed) | Printable one-page résumé layout used by `/resume/`, `/ja/resume/`, and `/pt-br/resume/`. Reuses exact verified facts from `portfolio.ts`, with screen action bar (`Back`, `Language`, `Theme`, `Print`, safe `Download PDF`) and strict `@media print` rules. |
| `Astro pages (6 routes)` | `client/src/pages/{index,resume,ja/index,ja/resume,pt-br/index,pt-br/resume}.astro` (proposed/updated) | Thin route entries passing `locale` (`'en'`, `'ja'`, `'pt-BR'`) to `PortfolioPage.astro` or `ResumePage.astro`. |
| `components.json` | `client/components.json` (proposed) | shadcn/ui Tailwind v4 configuration registering `"@magicui": "https://magicui.design/r/{name}.json"` per [frontend-tools.md](../../frontend-tools.md). |
| `ui/*` | `client/src/components/ui/{button,tabs,badge,tooltip,dock,number-ticker,blur-fade}.tsx` (proposed) | Installed shadcn/ui and Magic UI components tailored to semantic CSS variables. |
| `public/images/projects/*.svg` | `client/public/images/projects/{shamu,rppdev,django-api,spring-boot-api}.svg` (proposed) | Swappable `800x500` (`16:10`) blueprint schematic preview images. Light and dark contrast tuned using neutral slate and vermilion accent strokes. |

### Trace of AC-6 through the boundary

When `PUBLIC_VISITOR_COUNTER_API` is unset, `HeroSection.astro` passes `endpoint=""` to `VisitorCounter.tsx`. Static SSR outputs `--` inside a fixed-minimum-width pill (`min-w-[104px]`), and client mount returns early with zero `fetch` calls. When `endpoint` is provided, `fetchVisitorCount` in `visitor-counter.ts` issues a `GET` request with a `4000ms` abort signal. A valid JSON body (`{ "count": 1248 }`) formats via `Intl.NumberFormat(locale)` and animates with `NumberTicker` when reduced motion is inactive. Any network error, HTTP status outside `200` to `299`, timeout, or malformed payload follows the dashed return arrow and leaves `--` rendered without throwing.

### Key technical decisions

1. **Zero-404 build-time PDF detection (`resume-pdf.ts`)**: Checking file presence in `client/public/resume/` during `astro build` activates dropped-in PDFs (`resume-en.pdf`, `resume-ja.pdf`, `resume-pt-br.pdf`) automatically on rebuild. When absent, the Hero omits the `Download PDF` button to avoid rendering an inactive primary-row control, and `/resume/` displays quiet `Save PDF via print` text beside `Print / Save PDF` without emitting a broken `<a href>`.
2. **Progressive-enhancement tabs (`data-js="true"` + `forceMount`)**: Radix/shadcn `Tabs` gives full WAI-ARIA `tablist`/`tab`/`tabpanel` semantics and arrow-key navigation with JS enabled. Setting `data-js="true"` in the synchronous inline `ThemeStartup.astro` prevents any visual flash while `html:not([data-js="true"])` reveals both Experience and Education stacked cleanly when JS is disabled.
3. **Self-hosted Latin fonts plus non-blocking Japanese webfont**: Bundle `@fontsource-variable/ibm-plex-sans` and `@fontsource/ibm-plex-mono` (small static assets copied into `dist/` that respect `ASTRO_BASE_PATH` automatically and work offline in Playwright/CI). Load `IBM Plex Sans JP` via unicode-range Google Fonts `<link rel="stylesheet">` with `display=swap` (or native CJK fallback stack `"Hiragino Sans", "Yu Gothic", "Meiryo"`) on `/ja/` so `dist/` avoids 10+ MB of full CJK font files while staying crisp online and offline.
4. **Paired static SVG project schematics (`public/images/projects/`)**: Shipping paired light and dark `800x500` (`16:10`) drafting plate SVG files (`*-light.svg` and `*-dark.svg`, switched via CSS `[data-theme="dark"]`) keeps every `<img>` element crisp in both themes with explicit `width` and `height` attributes. Replacing a project preview with one `.png` or `.webp` screenshot takes a single `previewImage` field edit in `site-config.ts`. `FIG. 01` maps Shamu (`Spec -> Design -> Gate -> PR`), `FIG. 02` branches directly from `Astro 7` to `GH CI -> GH Pages` (solid) and `S3/CF -> Lambda -> DDB` (dashed), and `FIG. 03` and `FIG. 04` render dashed backend template schematics.
5. **Single `localStorage` key (`resume-theme`)**: Reusing the existing `'resume-theme'` key preserves theme choice for returning visitors and matches existing browser tests.
6. **Zero raw emoji glyph boxes**: Replace the Brazil flag emoji from the old subtitle with plain localized text (`Campinas, Brazil` / `ブラジル・カンピーナス` / `Campinas, Brasil`) so Linux and Windows Chromium render zero missing regional-indicator boxes.
7. **Factual guardrail tests**: Node static tests verify that forbidden claims (such as UWP migration authorship, millions-of-devices conflation with app MAU, unverified percentages, or missing `"potential"` qualifier on AI code analysis findings) never appear in built HTML.
8. **Minimal React client hydration**: Static layout, header, language switcher, theme toggle, hero copy, skills, badges, project cards, and printable résumé ship as zero-JS Astro HTML. Only `ExperienceEducationTabs`, `VisitorCounter`, `CopyEmailButton`, and `SocialDock` hydrate as focused React islands (`client:load` for tabs/copy, `client:idle` for counter/dock).
9. **Astro `base` path discipline**: Every internal route and public asset passes through a small `withBase(path)` helper in `client/src/lib/paths.ts` using `import.meta.env.BASE_URL` so both `/` and `/RPPDev/` resolve identically.

### Tailwind v4 dark mode selector

`client/src/styles/global.css` declares `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` so Tailwind `dark:` utilities follow manual theme toggle state instead of overriding the light-default requirement with `prefers-color-scheme: dark`.

### Visitor counter API contract

When `PUBLIC_VISITOR_COUNTER_API` is configured in `.env` or build environment:

- Method: `GET`, headers `Accept: application/json`, mode `cors`, timeout `4000ms`.
- Accepted response JSON: `{ "count": 1248 }` (preferred) or `{ "visits": 1248 }`, where value is a finite integer `>= 0` and `<= 999_999_999`.
- Any other value, status, CORS failure, or timeout returns `null` and renders `--`.

## Application-wide impact

- **Routes**: Expands from 3 routes (`/`, `/ja/`, `/pt-br/`) to 6 routes by adding `/resume/`, `/ja/resume/`, and `/pt-br/resume/`.
- **Dependencies in `client/package.json`**: Adds `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `radix-ui` (or `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/react-slot`), `motion` (required by Magic UI `dock`, `number-ticker`, `blur-fade`), `@fontsource-variable/ibm-plex-sans`, and `@fontsource/ibm-plex-mono`.
- **Shared docs to update with implementation**:
  - [docs/architecture.md](../../architecture.md) (reflect 6 routes, `portfolio.ts`, `site-config.ts`, React islands, and `components.json`).
  - [docs/testing.md](../../testing.md) (reflect updated Node unit test files and Playwright browser suite).
  - [client/README.md](../../../client/README.md) (placeholder swap guide per AC-14 and updated route/asset table).
  - [README.md](../../../README.md) (updated portfolio overview, routes, and verified screenshots).
- **CI workflow**: Existing [.github/workflows/client.yml](../../../.github/workflows/client.yml) already runs `npm ci`, `npm run build`, `npm test`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, and `ASTRO_BASE_PATH=/RPPDev/ npm run build && npm test`. No workflow change is required unless `package.json` `test` script adds a new `.test.mjs` file (update the `test` script directly in `client/package.json` using glob or explicit file list).

## Implementation order

Each slice follows the test-first sequence in [test-spec.md](test-spec.md):

1. **Dependencies, shadcn/ui, Magic UI, and tokens**: Install packages, add `client/components.json` with `@magicui` registry, add shadcn/ui (`button`, `tabs`, `badge`, `tooltip`) and Magic UI (`dock`, `number-ticker`, `blur-fade`), and write three-layer tokens in `client/src/styles/global.css`.
2. **Core logic helpers and typed content**: Implement `paths.ts`, `resume-pdf.ts`, `visitor-counter.ts`, `site-config.ts`, and tri-locale `portfolio.ts` covering every verified fact and AC-7 limit.
3. **Layout shell and navigation**: Build `BaseLayout.astro`, updated `ThemeStartup.astro`, `TopNav.astro`, updated `LanguageControl.astro` (route-preserving), updated `ThemeControl.astro`, and `SocialDock.tsx`.
4. **Portfolio sections and islands**: Build `HeroSection.astro`, `HeroPortrait.astro` (including `coding-avatar` config mode), `VisitorCounter.tsx`, `AboutSection.astro`, `ExperienceEducationTabs.tsx`, `ProjectsSection.astro` with `16:10` blueprint SVG assets, `ContactSection.astro`, and `CopyEmailButton.tsx`.
5. **Localized printable résumé routes**: Build `ResumeSheet.astro`, `ResumePage.astro`, `/resume/`, `/ja/resume/`, `/pt-br/resume/`, and `@media print` stylesheet.
6. **Documentation and frontend quality passes**: Update `client/README.md` (AC-14 swap guide), `docs/architecture.md`, `docs/testing.md`, and root `README.md`. Run `impeccable` (`polish`), `web-design-guidelines`, `webapp-testing` (screenshots in desktop/mobile and light/dark), and `deslop`.

### Implementation polish notes from pre-approval recruiter review (rev 2, 9.53 / 10)

- Keep elevated `--border-strong` skill borders strictly on daily production tools (`C# / .NET`, `C++`, `SQL`); style `AWS` with standard solid `--border-default` so production experience stays distinct from certifications and planned infrastructure.
- In `ResumeSheet.astro`, place the Unicamp track and `(enrolled)` label on a dedicated subtitle line below the institution heading so `(enrolled)` never prints as an orphan word.
- Render one shared DOM across desktop and mobile so narrow viewports keep all skill chips, `(CEFR B2)` qualifiers, and `16:10` SVG schematic plates on `FIG. 03` and `FIG. 04`. Tighten header name sizing slightly below `360px` so `320px` stays free of overflow.
- Keep all three inline social links (GitHub, LinkedIn, Email) in the Hero on every locale, including `/ja/`. Use `Engenharia de IA` consistently in Brazilian Portuguese prose (`pt-BR`).
- Keep small SVG node sublabels inside `public/images/projects/*-dark.svg` at `10px` rendered size or larger in `#96A4B8` for crisp readability on `1x` displays.
