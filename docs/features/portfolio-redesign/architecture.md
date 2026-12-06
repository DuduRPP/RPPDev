# Portfolio redesign architecture

- **Issue**: [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27)
- **Requirements revision**: rev 2 (rev 1 confirmed in Orca Chat `orca_session_id:295f2895-a568-4729-aab1-9e4aae038f93`, updated with maintainer's Revision 4 positioning and interaction directives on commit `842952d`)
- **Architecture revision**: rev 3
- **Test specification**: [test-spec.md](test-spec.md) (rev 3)
- **Design guide**: [docs/design-system.md](../../design-system.md) (rev 5)
- **Integration base**: `dev` (`9f21708ab84b276e280eb4a4af7ee41c59916f98`)

## Scope update recorded (requirements rev 2)

During interactive design review on commit `842952d`, the maintainer confirmed Option A typography and updated two requirements:

1. **Active AI Engineer positioning**: Display `Software & AI Engineer · Backend & Systems` in the Hero subtitle (`ソフトウェア・AIエンジニア（バックエンド・システム）` / `Engenheiro de Software e IA · Backend e Sistemas`) and `AI Engineering` (without `Current studies`) as the active Skills heading. Historical employment details remain strictly factual (`SiDi`, Samsung client, role title `Software Development Intern, C# / C++`, `>100,000 MAU` scoped strictly to the singular Chromium-based Windows application, `10+ potential` issues retaining `potential`, zero UWP migration claim, zero invented metrics).
2. **Optional `GPT Sol Max` motion asset carve-out**: All core workflow stages (design, implementation, independent code review, strict tech recruiter review) stay on `antigravity` / `gemini-4-neon-xhigh`, while bespoke animated Japanese SVG motifs or ambient loops may optionally be delegated to `GPT Sol Max` during implementation if requested.

## Proposed design

**Review question.** How do 9 localized static routes (`en`, `ja`, `pt-BR` across portfolio, printable Resume, and coming-soon blog) keep the 4-section top-level structure (`#hero`, `#about`, `#projects`, `#contact`), render real official local tech-stack SVGs, drive both the interactive **Resume modal** and multi-media **Project Detail modal**, display verified `DuduRPP` GitHub activity (`More on GitHub` inside `#projects`), degrade cleanly without JavaScript, and honor `prefers-reduced-motion`?

```mermaid
flowchart TD
    accTitle: Portfolio, Resume modal, Project modal, GitHub snapshot, and counter architecture
    accDescr: Astro generates 9 static localized routes from typed content, site config, verified GitHub snapshot data, local official tech SVGs, and build-time PDF checks. React islands hydrate interactive modals, flip card gestures, tabs, Magic UI animations, and the optional live visitor counter.
    Config["Data · site-config.ts"] --> Pages["UI · Astro pages (9 routes)"]
    Content["Data · portfolio.ts"] --> Pages
    GhSnap["Data · github-activity.ts"] --> Pages
    TechIcons[("Assets · public/images/tech/*.svg")] --> Pages
    PdfCheck["Logic · resume-pdf.ts"] --> Pages
    Disk[("Storage · public/resume/*.pdf")] -->|build-time existsSync| PdfCheck
    Pages --> Shell["UI · BaseLayout.astro + ThemeStartup.astro + JapaneseBackdrop.astro"]
    Shell --> ThemeBtn["UI · AnimatedThemeToggler.tsx"]
    ThemeBtn <-->|read/write resume-theme| LocalStore[("Storage · localStorage")]
    Pages --> Progress["UI · ScrollProgress.tsx"]
    Pages --> ResumeDlg["UI · ResumeModal.tsx (plain Resume btn)"]
    Pages --> Flip["UI · PortraitFlipCard.tsx (G1/G2/G3)"]
    Pages --> Tabs["UI · ExperienceEducationTabs.tsx (3 SiDi projects)"]
    Pages --> Skills["UI · SkillsMarquee.tsx + official SVGs"]
    Pages --> ProjDlg["UI · ProjectDetailModal.tsx (gallery + Live/Store links)"]
    Pages --> GhBlock["UI · GitHubActivityBlock.tsx (heatmap + Terminal)"]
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
    class Pages,Shell,ThemeBtn,Progress,ResumeDlg,Flip,Tabs,Skills,ProjDlg,GhBlock,Copy,Dock,Counter ui
    class PdfCheck logic
    class Config,Content,GhSnap,TechIcons,Disk,LocalStore data
    class Api ext
```

### Code map

| Module | Repo path and status | Ownership |
| --- | --- | --- |
| `site-config.ts` | `client/src/content/site-config.ts` (proposed) | Single typed config for public email placeholder (`eduardo@example.com`), social URLs, portrait default side (`'placeholder' \| 'photo' \| 'coding-avatar'`), portrait path, avatar switcher gesture mode (`'flip-3d' \| 'iris-wipe' \| 'split-slider'`), Hero style mode (`'open-shoji' \| 'aurora-card'`), GitHub widget mode (`'terminal' \| 'file-tree'`), localized PDF filenames, and blog flag. |
| `portfolio.ts` | `client/src/content/portfolio.ts` (proposed) | Typed tri-locale (`en`, `ja`, `pt-BR`) copy using plain `"Resume"` in English. Includes Hero greeting/tagline, rich `About` paragraph spans with semantic highlight tones, **3 nested SiDi work-experience project objects** (stack chips, badges, verified bullets), `Education`, 3 uniform `Skills` groups keyed to real local SVG files, `Certifications`, `Languages` (SVG flag keys), `Projects` with rich modal fields (`gallery[]`, `overview`, `problem`, `architecture`, `highlights[]`, `marketableTags[]`, `links: { repo?, website?, googlePlay?, appStore?, docs? }`), `Contact`, `Blog` coming-soon copy, and Resume sheet labels. |
| `github-activity.ts` | `client/src/content/github-activity.ts` (proposed) | Verified static build snapshot of `DuduRPP` GitHub contribution weeks (`318` contributions, last 12 months) and latest non-fork public repositories (`RPPDev`, `shamu`, `JapanTrip`, `StickerSmash`, `RustyDagger`) plus snapshot date, avoiding flaky runtime rate limits and fabricated numbers. Includes a refresh script doc in `client/README.md`. |
| `paths.ts` | `client/src/lib/paths.ts` (proposed) | Resolves internal routes and public asset paths safely under both `ASTRO_BASE_PATH=/` and `/RPPDev/`. |
| `resume-pdf.ts` | `client/src/lib/resume-pdf.ts` (proposed) | Build-time `fs.existsSync` check on `client/public/resume/<filename>` returning verified download metadata only when a real PDF exists (zero 404s). |
| `visitor-counter.ts` | `client/src/lib/visitor-counter.ts` (proposed) | Pure parser and `fetch` client with `4000ms` `AbortController` timeout. Accepts finite non-negative integers (`{ count }` or `{ visits }`, `<= 999_999_999`); returns `null` silently on any failure. |
| `public/images/tech/*.svg` | `client/public/images/tech/*.svg` (proposed) | Locally bundled official brand SVGs sourced from Devicon, Simple Icons, and Iconify (`csharp`, `cplusplus`, `dotnet`, `postgresql`, `windows`, `python`, `java`, `django`, `django-dark`, `spring`, `aws`, `aws-dark`, `docker`, `astro`, `astro-dark`, `react`, `typescript`, `tailwindcss`, `playwright`, `git`, `perforce`, `jenkins`, `githubactions`, `claude`, `claude-dark`, `openai`, `googlegemini`, `modelcontextprotocol`, `mcp-dark`, `mongodb`, `rust`, `github-light`, `github-dark`, `waving-hand`). Zero AI-drawn language logos, zero external CDN requests. |
| `BaseLayout.astro` & `ThemeStartup.astro` | `client/src/layouts/BaseLayout.astro`, [ThemeStartup.astro](../../../client/src/components/ThemeStartup.astro) | Shared HTML shell for all 9 routes, inline zero-FOUC theme restoration (`'resume-theme'`, light default regardless of OS dark preference), `data-js="true"`, Option A font imports, and optional `<meta name="visitor-counter-api">`. |
| `JapaneseBackdrop.astro` | `client/src/components/JapaneseBackdrop.astro` (proposed) | Inline SVG outer-rail motifs (`Seigaiha`, `Asanoha`, drifting `Sakura` petals, left-rail vertical Kanji `設計・開発`, `22.9°S · 47.0°W`), optionally swappable with `GPT Sol Max`-authored SVG animation loops. All marked `aria-hidden="true"`, paused on reduced motion, hidden `<1080px` and in print. |
| `TopNav.astro` & `LanguageControl.astro` | `client/src/components/TopNav.astro`, [LanguageControl.astro](../../../client/src/components/LanguageControl.astro) | Sticky bar (`840px` inner lane), carved `ER` hanko, `About`, `Projects`, `Contact`, highlighted `Blog` (`Soon`) pill, native `<details>` locale switcher preserving route suffix (`''`, `'resume/'`, `'blog/'`), `AnimatedThemeToggler`, and `ScrollProgress` (`0%` width at `y = 0`). |
| `HeroSection.astro` | `client/src/components/HeroSection.astro` (proposed) | Enlarged editorial Hero: `waving-hand.svg` + `Hi, I'm`, `VisitorCounter`, `54px` `Shippori Mincho B1` `Eduardo Rambauske` (`エドアルド ハンバウスケ` on `/ja/`), `WordRotate` subtitle (`Software & AI Engineer · Backend & Systems`), results-focused `Highlighter` tagline (`>100,000 MAU` singular app, `backend systems`, `AI-driven workflows`), **only 2 compact credential pills (`2x AWS Certified`, `JLPT N1`)** + quiet `Brazil · Japan · Europe` note, plain **`Resume`** button opening `ResumeModal`, colorful brand socials, and enlarged `PortraitFlipCard`. |
| `ResumeModal.tsx` | `client/src/components/ResumeModal.tsx` (proposed) | Plain `Resume` trigger rendered as an `<a href="/resume/">` for progressive enhancement: with JS enabled, click opens an accessible shadcn `Dialog` (`role="dialog"`, `aria-modal="true"`) rendering the full formatted localized one-page Resume sheet plus `Download PDF` (only active when verified via `resume-pdf.ts`), `Print` (`window.print()` or print view), and `Full page ->` link to `/resume/`. Middle-click / Ctrl-click / no-JS navigates directly to `/resume/`. |
| `PortraitFlipCard.tsx` | `client/src/components/PortraitFlipCard.tsx` (proposed) | Stacked `244x300` desktop (`102x124` mobile with buttons cleanly below the frame) switcher implementing chosen option (`G1` 3D spring card flip + `-3.5deg` rear card peek + `+-6deg` cursor tilt + `BorderBeam`, or `G2` circular iris wipe, or `G3` draggable split slider). Supports click, horizontal swipe (`>=40px`), and keyboard (`Enter`/`Space`). Lazy-loads `coding-avatar.gif` (4.9 MB) ONLY when flipped to avatar side and reduced motion is off; shows `coding-avatar.png` (93 KB) when paused or on reduced motion. |
| `AboutSection.astro` & `ExperienceEducationTabs.tsx` | `client/src/components/AboutSection.astro`, `client/src/components/ExperienceEducationTabs.tsx` | Rich warm marketing-grade narrative box with inline WCAG-verified color-highlighted phrases (`mirayavandiepen.com` inspiration), followed by `Experience \| Education` shadcn `Tabs` (`forceMount` for no-JS stacking). `Experience` renders `SiDi · Samsung client` with **3 structured nested project cards** (`01 Windows Application & Cloud Data Synchronization`, `02 Internal Network Testing Tool`, `03 Notebook EC, Drivers & UEFI Firmware`), uniform `Skills` with `SkillsMarquee` + real official SVGs (active `AI Engineering` row), **`80x80` desktop (`64x64` mobile) transparent AWS Credly badge tiles without issuer text**, and `Languages` with one shared full-detail inline SVG flag set. |
| `ProjectsSection.astro` & `ProjectDetailModal.tsx` | `client/src/components/ProjectsSection.astro`, `client/src/components/ProjectDetailModal.tsx` | Inside `<section id="projects">` (preserving AC-1's 4 top-level sections): asymmetric Magic UI `BentoGrid` + `MagicCard` featuring `Shamu` (`AI-Driven Development`, `Multi-Agent Orchestration`), `RPPDev Cloud Resume` (`Astro`, `React`, `TypeScript`, `AWS`, live link `https://dudurpp.github.io/RPPDev/`), plus dashed `Django Backend API` and `Spring Boot Backend API` placeholders. Clicking `Details ->` / `Preview slot ->` opens a rich scrollable **multi-media `Dialog`** with category tabs (`Architecture`, `Screenshots`, `Light / Dark`), thumbnail gallery switcher, `Overview & Problem`, `Architecture & Trade-offs`, `Key Highlights`, marketable tags, and typed action buttons (`Live Website`, `GitHub Repo`, optional `Google Play` / `App Store` rendered ONLY when a verified URL exists). |
| `GitHubActivityBlock.tsx` | `client/src/components/GitHubActivityBlock.tsx` (proposed) | Rendered directly beneath the Bento cards inside `#projects`. Plots the real verified `DuduRPP` `318`-contribution SVG heatmap in light/dark vermilion scale, pairs it with Magic UI `Terminal` (`M1`, or `FileTree` if `M2` chosen) and clickable recent public repository cards (`JapanTrip`, `StickerSmash`, `RustyDagger`), plus a prominent `View all repos` CTA to `https://github.com/DuduRPP?tab=repositories`. |
| `ContactSection.astro` & `CopyEmailButton.tsx` | `client/src/components/ContactSection.astro`, `client/src/components/CopyEmailButton.tsx` | Availability line (`Aug 2027`, `Brazil, Japan, Europe`, `European passport`), visible selectable email, `Copy email` with Magic UI `Confetti` burst (skipped under reduced motion) + `aria-live="polite"` status + manual `Select & copy` fallback on clipboard error, `Send email` (`mailto:`), and colorful GitHub/LinkedIn brand SVG links shared identically in light and dark modes. |
| `SocialDock.tsx` | `client/src/components/SocialDock.tsx` (proposed) | Magic UI `Dock` inside `<MotionConfig reducedMotion="user">`. Right-side vertical floating pill at `>=1080px` (zero overlap with `840px` column), scroll-revealed bottom horizontal pill at `768px` to `1079px`, hidden `<768px` and in print. Includes `GitHub`, `LinkedIn`, `Email`, `CV` (opens `ResumeModal`), and `Blog`. |
| `ResumeSheet.astro` & `BlogComingSoon.astro` | `client/src/components/{ResumeSheet,BlogComingSoon}.astro` | Shared printable one-page Resume sheet reused inside BOTH `ResumeModal` and the `/resume/` (x3) routes, plus localized `/blog/` (x3) coming-soon routes preventing 404s. |

### Key technical decisions

1. **Preserve 4 top-level `<main > section>` elements (AC-1)**: Place `More on GitHub` (`<div id="github">`) inside `<section id="projects">` right beneath the 4 Bento cards so visitors jump naturally from highlighted work to broader GitHub activity while keeping exact 4-section document structure (`#hero`, `#about`, `#projects`, `#contact`).
2. **Real `Resume` modal + zero-regression `/resume/` route**: Wiring the plain `Resume` button as `<a href="/resume/">` intercepted on standard click by `ResumeModal.tsx` delivers instant in-page preview + one-click `Download PDF` / `Print` while keeping middle-click, direct URL sharing, browser print media, and no-JS reading 100% functional.
3. **Zero external icon CDNs at runtime**: Download authentic MIT/CC0/brand Devicon and Simple Icons SVGs into `client/public/images/tech/` during implementation (copyable from verified package sources such as `devicon` / `simple-icons`) so icons never break offline, inside CI Playwright runs, or under strict privacy extensions.
4. **Honest GitHub contribution snapshot**: Bundling the verified `DuduRPP` contribution calendar (`318` contributions, `2026-12-05` snapshot) and real non-fork repositories (`RPPDev`, `shamu`, `JapanTrip`, `StickerSmash`, `RustyDagger`) prevents GitHub API unauthenticated 60 req/hr 403 failures in client browsers and guarantees deterministic tests with zero fabricated activity numbers.
5. **Verified `Live Website` / `Google Play` / `App Store` typed link schema**: `links: { repo?: string; website?: string; googlePlay?: string; appStore?: string; docs?: string }`. Only `RPPDev` ships with a verified `website` (`https://dudurpp.github.io/RPPDev/`) today; optional store buttons appear automatically in both card footers and `ProjectDetailModal` the moment a verified URL is entered in `portfolio.ts`.
6. **Self-hosted Option A fonts + unicode-range Japanese webfonts**: Bundle `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`, and Latin subset of `@fontsource/shippori-mincho-b1` (`500`, `600`, `700`). Load full CJK glyph ranges for `Shippori Mincho B1` and `Zen Kaku Gothic New` via unicode-range Google Fonts `<link rel="stylesheet">` (`display=swap`) plus native OS Mincho/Gothic fallbacks.
7. **Inline text spans inside Hero tagline**: Render `Contributing to a production app for >100,000 MAU, scalable backend systems, and AI-driven workflows.` as natural inline prose wrapped by `Highlighter` components so commas hug highlighted phrases with zero flex-gap whitespace before punctuation.
8. **Tailwind v4 dark mode isolation**: `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` preserves light default even when the OS reports `prefers-color-scheme: dark`.

## Application-wide impact

- **Routes**: 9 static routes (`/`, `/resume/`, `/blog/`, `/ja/`, `/ja/resume/`, `/ja/blog/`, `/pt-br/`, `/pt-br/resume/`, `/pt-br/blog/`).
- **Dependencies in `client/package.json`**: `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/react-slot`, `@radix-ui/react-dialog`, `motion`, `rough-notation`, `canvas-confetti`, `@types/canvas-confetti`, `@fontsource/shippori-mincho-b1`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono`. (No `@radix-ui/react-icons` and no `@radix-ui/react-dropdown-menu` needed once `Resume` opens `ResumeModal`!)
- **Shared docs to update with implementation**: `docs/architecture.md`, `docs/testing.md`, `client/README.md` (complete AC-14 swap guide covering portrait/avatar options, local tech SVGs, GitHub snapshot refresh command, project modal multi-image gallery + Website / Google Play / App Store link fields, 3 localized PDFs, public email, `PUBLIC_VISITOR_COUNTER_API`, optional org logos, and `/blog/`), and root `README.md`.
- **CI workflow**: Existing [.github/workflows/client.yml](../../../.github/workflows/client.yml) runs `npm ci`, `npm run build`, `npm test`, Playwright install, `npm run test:e2e`, and `ASTRO_BASE_PATH=/RPPDev/ npm run build && npm test`.

## Implementation order

1. **Dependencies, local official tech SVGs, shadcn/ui, Magic UI, and tokens**: Install npm packages, bundle verified official SVGs into `client/public/images/tech/`, add `client/components.json` with `@magicui`, scaffold shadcn/ui and Magic UI components, write three-layer tokens in `global.css`. *(Optional parallel step if maintainer selects it: delegate animated Japanese SVG motif loops to `GPT Sol Max`.)*
2. **Core logic helpers and typed content**: Implement `paths.ts`, `resume-pdf.ts`, `visitor-counter.ts`, `site-config.ts`, `github-activity.ts`, and tri-locale `portfolio.ts` (3 SiDi projects, highlighted About copy, multi-media project gallery & link schema, plain `Resume` naming).
3. **Layout shell, backdrop, and navigation**: Build `BaseLayout.astro`, `ThemeStartup.astro`, `JapaneseBackdrop.astro`, `TopNav.astro` (`Blog` pill + `ScrollProgress`), `LanguageControl.astro` (full SVG flags + route preservation), `AnimatedThemeToggler.tsx`, and responsive `SocialDock.tsx`.
4. **Portfolio sections, GitHub block, and modals**: Build `HeroSection.astro` (`waving-hand.svg`, `WordRotate`, `Highlighter`, `2x AWS` + `JLPT N1` pills, `ResumeModal.tsx`, `PortraitFlipCard.tsx`, `VisitorCounter.tsx`), `AboutSection.astro` (rich highlighted narrative, `ExperienceEducationTabs.tsx` with 3 SiDi project cards, `SkillsMarquee.tsx` + uniform real SVG icon chips, `80x80` AWS Credly badges without issuer text, `LanguageFlags.astro`), `ProjectsSection.astro` (`BentoGrid` + `MagicCard` + paired `16:10` schematics + `ProjectDetailModal.tsx` multi-image carousel + `GitHubActivityBlock.tsx`), and `ContactSection.astro` (`CopyEmailButton.tsx` + `Confetti`).
5. **Printable Resume and Blog coming-soon routes**: Build `ResumeSheet.astro`, `/resume/` (x3), `BlogComingSoon.astro`, and `/blog/` (x3).
6. **Docs & frontend verification passes**: Update `client/README.md`, `docs/architecture.md`, `docs/testing.md`, and root `README.md`. Run `impeccable` (`polish`), `web-design-guidelines`, `webapp-testing` (desktop/mobile light/dark + Resume modal + Project gallery modal + avatar flip captures), and `deslop`.

### Implementation watch-items from Round 5 recruiter review (`9.57 / 10`)

- **Print sheet copy & toolbar**: Use `10+ person teams` (never `10+ teams`), keep open-source `Shamu` multi-agent tooling syntactically distinct from the `SiDi` employment clause in `SUMMARY`, list both `dudurpp.github.io/RPPDev` and `github.com/DuduRPP/RPPDev`, and keep the `Theme` button inside the non-printing `/resume/` toolbar.
- **Desktop fold framing**: Trim desktop Hero vertical padding to `38px` top / `32px` bottom so both opening highlighted `About` paragraphs stay completely visible and unsliced inside `1280x800`.
- **More on GitHub block**: Render all 52 to 53 verified `DuduRPP` weeks edge-to-edge (horizontal scroll enabled on narrow `320px` to `390px` viewports), show the snapshot date (`2026-12-05`) plus a quiet note (`Public activity · SiDi/Samsung work is private`), display all 4 padded rows inside `gh repo list DuduRPP --limit 4`, and avoid fabricating a GitHub primary language label when the API returns `null` (display `-` or `Markdown` / `Workflow` clearly for `shamu`).
- **Skills & card parity**: Render `MongoDB` consistently in both portfolio Skills and Resume print sheet (matching verified SQL/NoSQL profile context). Pair conceptual AI chips (`Multi-Agent Orchestration`, `RAG & Embeddings`, `Evals & MLOps`) with minimal monochrome `lucide-react` stroke icons for uniform visual rhythm. Keep `Spring Boot Backend API` placeholder copy focused on backend APIs (`Repository, architecture notes, and API docs will be added when shipped.`). Use masculine `no SiDi` in `pt-BR`.
- **Modals & interactive states**: Inside `ResumeModal`, when `pdf.available === false`, omit the disabled `Download PDF` button and promote `Print / Save PDF` to the filled primary vermilion CTA. Only display `Screenshots (N)` tabs inside `ProjectDetailModal` when real screenshot assets exist. Keep dock `CV` tooltip plain `"Resume"` in English. Verify `>= 4.5:1` contrast on dark-mode `Blog Soon` and `React · TS` tags. Remove repetitive `"flip"` helper labels once a real portrait photo is configured.
- **Hero spacing**: Keep Hero padding synchronized (`38px` top / `32px` bottom desktop) with `design-system.md`.
