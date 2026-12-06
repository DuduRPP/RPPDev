# RPPDev UI/UX design guide

Proposed revision 3 for [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27) and the [portfolio redesign architecture](features/portfolio-redesign/architecture.md) (rev 1). Supersedes the single-page résumé styling from revision 2.

Approved visual tokens await implementation in `client/src/styles/global.css` and `client/components.json`.

## Visual direction and references

The portfolio uses a compact, light-default layout inspired by Japanese shikkui plaster architecture and Swiss grid print. Content sits inside an `820px` centered column framed by faint vertical hairlines and 11px `+` registration marks at section junctions. A bespoke carved square vermilion `kaku-in` monogram seal (`ER`, inline SVG) marks the header, résumé header, and footer colophon (`22.9°S`) without stock photography or decorative gradients. A persistent bilingual caption (`エドアルド · 22.9°S · Campinas, BR`) sits below the hero portrait frame so the identity cue remains once a real photo replaces the placeholder.

The palette rejects dark-only developer clichés and warm cream paired with editorial serif and terracotta. It pairs cool-balanced lime plaster ivory, engineered neo-grotesque typography with native Japanese stroke harmony, and deep shu-iro cinnabar vermilion. Dark mode shifts to Tokyo twilight slate-indigo with snow white text and luminous vermilion accents.

### Reference traits

| Reference | Source | Adopted trait |
| --- | --- | --- |
| `tedawf.com.png` | `https://tedawf.com/` | Asymmetric desktop hero, immediate résumé and social actions, layered portrait card frame, and `Experience \| Education` tabbed card starting above the 800px desktop fold. |
| `mirayavandiepen.com.png` | `https://www.mirayavandiepen.com/` | Airy light-mode ground, open section rhythm, and crisp rounded project preview frames. |
| `bencodes.de.png` | `https://bencodes.de/` | Faint full-height vertical hairline rail cues framing the central lane. |
| `hollowww.dev.png` | `https://hollowww.dev/` | Generous restraint, uncluttered hero copy, and explicit reduced-motion handling. |
| `rafaelamaral.dev.png` | `https://rafaelamaral.dev/` | Sticky pill navigation rhythm and segmented `Experience \| Education` tab trigger bar. |
| `thegr8binil.me.png` | `https://www.thegr8binil.me/` | Compact bottom social dock on desktop, omitting multi-color cursor widgets and sticker overlays. |
| `sahilverma.dev.png`, `natsha.me.png`, `prasoon-mahawar.dev.png` | Public URLs in Issue #27 | Negative references. Avoid broken images, missing regional emoji glyph boxes, floating stickers, and low-contrast buttons. |
| `client/inspirations/vibes/*` (9 photos) | Local gitignored folder | Color mood only. Himeji lime plaster (`#F7F5F0`), kawara roof tile ink (`#161B22`), Daigo-ji and Chureito vermilion lacquer (`#B82E1C`), Tokyo twilight slate-indigo (`#0E1520`), Mt. Fuji snow (`#F1F4F8`), and Tokyo Tower glow (`#F26449`). Zero stock photos appear in the UI. |
| `ai-references/codedgar-com.webp` | `https://codedgar.com/` | Balanced asymmetric text-left, portrait-right split and distinct filled versus outlined button weight. |
| `ai-references/emilkowal-ski.webp` | `https://emilkowal.ski` | Unboxed direct-on-canvas typographic hierarchy for lists, skills, and metadata. |
| `ai-references/jhey-dev.webp` | `https://jhey.dev` | Single personal ink mark as the quiet visual signature and disciplined single-accent highlighting. |
| `ai-references/matveyan-com.webp` | `https://matveyan.com/` | Dark-mode contrast discipline with warm vermilion accents and crisp corner hairline ticks. |

### Paper prototype artboards

Paper file: `RPPDev` (`https://app.paper.design/file/01M93DE0MYH8ZJCVRJTZMPJRQX/p-1-0`).

- **Pre-implementation recruiter review**: Round 1 scored `8.67 / 10` (`Hireability 8.8`, `Aesthetic 8.9`, `Creativity 8.3`). Round 2 cleared the `9.5` target at `9.53 / 10` (`Hireability 9.6`, `Aesthetic 9.6`, `Creativity 9.4`) with `13 / 13` factual guardrails passed.

| Artboard name | Viewport and mode | Paper node ID | Status |
| --- | --- | --- | --- |
| `portfolio-redesign / desktop-light` | 1280px wide, light default | `1-0` | Verified in Paper (rev 2) |
| `portfolio-redesign / desktop-dark` | 1280px wide, dark twilight | `CY-0` | Verified in Paper (rev 2) |
| `portfolio-redesign / mobile-light` | 390px wide, light default | `PK-0` | Verified in Paper (rev 2) |
| `portfolio-redesign / mobile-dark` | 390px wide, dark twilight | `PL-0` | Verified in Paper (rev 2) |
| `portfolio-redesign / resume-print` | 920px print sheet, light | `PM-0` | Verified in Paper (rev 2) |
| `portfolio-redesign / states-and-ja` | 1280px interaction states (`Education` tab, `/ja/` hero with avatar mode, visitor counter, copy confirmation and fallback, scroll dock and PDF toggle, `/pt-br/` length stress check) | `PN-0` | Verified in Paper (rev 2) |

## Foundations

### Three-layer token architecture

Tokens map from primitive palette values to semantic theme aliases (`:root` for light default, `:root[data-theme="dark"]` for dark) and component variables in `client/src/styles/global.css`. Components consume semantic tokens through Tailwind CSS v4 `@theme inline` bindings rather than raw hex literals.

### Typography

| Role | Family | Weight | Desktop size / line-height | Mobile size / line-height | Tracking | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Display (`h1`) | `IBM Plex Sans`, `IBM Plex Sans JP` | 700 | `42px` / `46px` | `32px` / `36px` | `-0.03em` | `global.css` (planned) |
| Katakana companion (`/ja/`) | `IBM Plex Sans JP` | 500 | `16px` / `24px` | `15px` / `22px` | `0.04em` | `global.css` (planned) |
| Subtitle (hero role) | `IBM Plex Sans`, `IBM Plex Sans JP` | 500 | `18px` / `26px` | `16px` / `24px` | `-0.01em` | `global.css` (planned) |
| Section heading (`h2`) | `IBM Plex Sans`, `IBM Plex Sans JP` | 600 | `20px` / `28px` | `19px` / `26px` | `-0.015em` | `global.css` (planned) |
| Entry / card heading (`h3`) | `IBM Plex Sans`, `IBM Plex Sans JP` | 600 | `16px` / `24px` | `16px` / `24px` | `-0.01em` | `global.css` (planned) |
| Body prose | `IBM Plex Sans`, `IBM Plex Sans JP` | 400 | `15px` / `24px` | `15px` / `24px` | `0em` | `global.css` (planned) |
| Small / UI label | `IBM Plex Sans`, `IBM Plex Sans JP` | 500 | `14px` / `20px` | `14px` / `20px` | `0em` | `global.css` (planned) |
| Technical metadata | `IBM Plex Mono` | 400, 500 | `12px` / `18px` | `12px` / `18px` | `0.01em` | `global.css` (planned) |

Fallback stacks guarantee readable rendering offline and during font swap:

- Sans: `"IBM Plex Sans", "IBM Plex Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", system-ui, sans-serif`
- Mono: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

Apply `font-variant-numeric: tabular-nums` on the visitor counter, date ranges, rankings, and project coordinates. Keep all portfolio headings in sentence case without all-caps tracked eyebrows. Exception: the printable `/resume/` sheet uses traditional compact all-caps mono section headers (`SUMMARY`, `EXPERIENCE`, `EDUCATION`, `PROJECTS`, `TECHNICAL SKILLS`, `CERTIFICATIONS & LANGUAGES`) and the project drafting plates use compact figure captions (`FIG. 01` through `FIG. 04`).

### Semantic color tokens and verified contrast

| Semantic token | Light (`:root`, default) | Dark (`[data-theme="dark"]`) | Light contrast pair | Dark contrast pair | Usage |
| --- | --- | --- | --- | --- | --- |
| `--bg-canvas` | `#F7F5F0` | `#0E1520` | Base | Base | Page background |
| `--bg-card` | `#FDFCFA` | `#151E2C` | Raised over canvas | Raised over canvas | Tabbed card, project cards, floating nav and dock |
| `--bg-subtle` | `#EFECE5` | `#1C2738` | Recessed | Recessed | Tab track, tag pills, schematic plate background, hover fills |
| `--border-grid` | `#E2DDD3` | `#1F2B3D` | Decorative hairline | Decorative hairline | Full-height vertical shoji grid lines |
| `--border-default` | `#D0C9BC` | `#2C3A50` | Decorative container rule | Decorative container rule | Card borders, section rules, horizontal dividers |
| `--border-strong` | `#888175` | `#566A87` | `3.54:1` vs canvas | `3.32:1` vs canvas | Interactive control borders on hover, registration `+` marks, dashed placeholder cues |
| `--text-primary` | `#161B22` | `#F1F4F8` | `15.88:1` vs canvas | `16.60:1` vs canvas | Headings, primary prose, active tabs |
| `--text-secondary` | `#464E5A` | `#B8C3D1` | `7.72:1` vs canvas | `10.26:1` vs canvas | Supporting copy, bullets, inactive nav links |
| `--text-muted` | `#555D6A` | `#96A4B8` | `6.10:1` vs canvas, `5.63:1` vs subtle | `7.24:1` vs canvas, `5.94:1` vs subtle | Dates, metadata, visitor counter label, placeholders |
| `--accent` | `#B82E1C` | `#F26449` | `5.59:1` vs canvas, `5.94:1` vs card | `5.84:1` vs canvas, `5.34:1` vs card | Links, active indicators, focus outline, status dot, icon accent |
| `--accent-solid` | `#B82E1C` | `#C4341E` | `5.94:1` with `--on-accent` | `5.31:1` with `--on-accent` | Filled primary button (`View résumé`) and hanko monogram |
| `--accent-solid-hover` | `#992415` | `#D94028` | `7.82:1` with `--on-accent` | `4.64:1` with `--on-accent` | Primary button hover and active fill |
| `--accent-subtle` | `#F9EAE7` | `#2B1B1D` | `5.21:1` with `--accent` | `5.24:1` with `--accent` | H1 2026 award badge wash, copied confirmation tint, active diagram focus node |
| `--accent-border` | `#E6BEB6` | `#66312A` | Decorative tint rule | Decorative tint rule | Award badge and confirmation pill borders |
| `--on-accent` | `#FDFCFA` | `#FDFCFA` | On `--accent-solid` | On `--accent-solid` | Text and icons inside vermilion buttons and hanko seal |

### Semantic border grammar

Reserve solid vermilion for the primary action (`View résumé`), the carved `ER` hanko seal, the H1 2026 high-performance award badge, the live visitor indicator dot, the active tab dot, copied confirmation, external link text, and the focal node in real architecture plates. Use elevated solid borders (`--border-strong`, semibold) strictly for the daily production stack (`C# / .NET`, `C++`, `SQL`) and standard solid borders (`--border-default`) for familiar project, certification, and coursework skills (`Python`, `Java`, `Django`, `Spring Boot`, `AWS`, `Docker`). Use neutral dashed borders (`1px dashed --border-strong`, `--bg-canvas` fill, `--text-secondary` ink) for unshipped, planned, or in-progress items: the `AI Engineering` current-studies chips, the `AWS planned` badge, planned AWS schematic nodes, and the two placeholder project cards.

### Spacing, layout, and breakpoints

- Spacing scale: `4px` base unit (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64`).
- Content container: centered `max-width: 820px` (`51.25rem`) bordered left and right by `1px solid var(--border-grid)` rails.
- Horizontal gutters: `16px` at `<640px`, `24px` at `640px` to `767px`, `32px` at `>=768px`.
- Breakpoints: mobile `<640px` (verified at `320px` and `390px`), tablet `640px` to `767px`, desktop `>=768px` (verified at `1280x800` and `1440x900`).
- Vertical section padding: Hero `40px` top and `36px` bottom on desktop so the `About` heading, `Experience | Education` segmented tab bar, and first `SiDi` experience lines appear inside `1280x800`. Standard sections (`About`, `Projects`, `Contact`) use `48px` to `56px` vertical rhythm.
- Focus clearance: `scroll-padding-top: 84px` for the sticky top bar and `scroll-padding-bottom: 92px` on desktop (`>=768px`) for the floating social dock.
- Footer clearance on desktop adds `88px` bottom padding so the floating dock never overlaps footer links at full scroll.

### Shape and depth

- Do not use heavy drop shadows or colored neon glows. Establish separation through background luminance step (`--bg-canvas` to `--bg-card`) and crisp `1px` borders.
- Corner radii vary deliberately by hierarchy:
  - Hanko seal: `3px`
  - Skill chips and metadata tags: `6px`
  - Buttons, segmented tab trigger, and inline inputs: `8px`
  - Tabbed card, project cards, and portrait frame: `12px`
  - Sticky pill dock and visitor counter pill: `9999px`
- Floating navigation and desktop dock use translucent `--bg-card` (`90%` opacity with `backdrop-filter: blur(12px)`) and a subtle hairline ring shadow (`0 6px 20px -12px rgb(22 27 34 / 0.14)` in light mode, `0 10px 28px -12px rgb(0 0 0 / 0.45)` in dark mode).

### Icons and imagery

- Icon family: `lucide-react` vector icons (`1.75px` stroke width, `16px` inline, `18px` dock/header buttons), plus minimal inline SVG marks for GitHub, LinkedIn, and the `ER` hanko stamp. Zero emojis as structural icons or country flags (use plain text `Campinas, Brazil`).
- Every decorative icon beside visible text has `aria-hidden="true"`. Standalone icon controls carry localized `aria-label` or `.sr-only` text.
- Explicit dimensions and aspect ratios on every image and placeholder:
  - Hero portrait frame: `4:5` (`216x266` inner frame with `8px` offset mat totaling `224x274` on desktop, `96x120` on mobile in placeholder or photo mode; `410x338` poster ratio centered inside a warm recessed `--bg-subtle` mat frame when `coding-avatar` mode is enabled).
  - Project preview frames: `16:10` (`800x500` intrinsic SVG drafting plates labeled `FIG. 01` through `FIG. 04`, or swapped raster screenshots). Omit layout aspect-ratio captions from shipped repository plates.
  - Official AWS Credly badges: `48x48` display size serving the original local `600x600` transparent RGBA PNGs.

## Components and interactions

### Component registry choices

- Styling: Tailwind CSS v4 (`@tailwindcss/vite`).
- Accessible base components (`shadcn/ui` via `client/components.json`): `button`, `tabs`, `badge`, `tooltip`, `separator`.
- Motion components (`@magicui` registry configured in `client/components.json`):
  - `dock` (`Dock`, `DockIcon`): scroll-revealed desktop floating social bar (`hidden md:flex`), triggered once the Hero action row leaves the viewport. Magnification pauses when `prefers-reduced-motion: reduce`.
  - `number-ticker` (`NumberTicker`): animates live visitor counter digits when `PUBLIC_VISITOR_COUNTER_API` returns a valid integer and reduced motion is off.
  - `blur-fade` (`BlurFade`): single subtle load fade on the hero visual group only when JS runs and reduced motion is off. Never leaves below-the-fold text at `opacity: 0` with JS disabled.

### Component state matrix

| Component | Default | Hover | Active / selected | Focus-visible | Disabled / fallback | No-JS |
| --- | --- | --- | --- | --- | --- | --- |
| Primary button (`View résumé`) | `--accent-solid` bg, `--on-accent` text | `--accent-solid-hover` bg | `scale(0.99)` (motion allowed) | `2px solid --accent`, `3px` offset | N/A (always navigates) | Standard `<a href>` link |
| Secondary button (`Download PDF`, `Copy email`) | `--bg-card` bg, `--text-primary`, `1px --border-default` | `--bg-subtle` bg, `1px --border-strong` | `--bg-subtle` bg | `2px solid --accent`, `3px` offset | Omitted from Hero when no PDF exists; `/resume/` shows `Save PDF via print` text beside `Print / Save PDF` (zero 404) | PDF link rendered only when a verified file exists; email visible and selectable |
| Segmented tab (`Experience \| Education`) | Track `--bg-subtle`; inactive `--text-secondary` | `--text-primary` | `--bg-card` bg, `--text-primary`, `1px --border-default`, inline `6px` vermilion dot beside label | `2px solid --accent`, `2px` offset | N/A | Both panels stack visibly with headings |
| Language disclosure (`<details>`) | Native code + globe + chevron, min `44x44px` | `--bg-subtle` bg | Panel opens, chevron rotates 180deg, active item `aria-current="page"` | `2px solid --accent`, `3px` offset | N/A | Native `<details>` with `<a href>` works without JS |
| Theme toggle | Hidden in static HTML (`hidden`), revealed inline by JS, min `44x44px` | `--bg-subtle` bg | `aria-pressed="true"` in dark mode, instant token swap | `2px solid --accent`, `3px` offset | Keeps visible state even if `localStorage` throws | Remains hidden |
| Visitor counter pill | Reserved width `min-w-[98px]`, `--bg-subtle`, hollow dot, `--` | Static readout (non-interactive, stays in hero metadata row on every locale) | Same neutral `--bg-subtle` pill + solid `6px` `--accent` dot + formatted `tabular-nums` count | N/A (non-interactive) | Silent `--` fallback on unset env, timeout, or error | Displays `--` |
| Project card | `--bg-card`, `1px solid --border-default` | `1px solid --border-strong` on linked cards | N/A | Link ring `2px solid --accent` | Placeholder cards use `1px dashed --border-strong` and one `Placeholder` badge | Full HTML and SVG schematic render |
| Desktop floating dock | Translucent `--bg-card` pill at `bottom: 20px`, `44x44px` vector icon items + `Résumé` pill; hidden above the fold until Hero CTA row leaves viewport via `IntersectionObserver` | Subtle scale magnification (reduced-motion off) + tooltip | Link navigation | `2px solid --accent`, `2px` offset | Hidden below `768px`, at initial top scroll position, and in `@media print` | Links remain accessible inline in Hero and Contact |

### Print view (`/resume/`, `/ja/resume/`, `/pt-br/resume/`)

- Screen presentation renders a centered `820px` crisp sheet (`--bg-card`) beneath a compact non-printing action bar (`Back to portfolio`, localized `Language` menu pointing to localized `/resume/` routes, `Theme` toggle, `Print`, and drop-in `Download PDF` control).
- `@media print` hides the action bar and any floating chrome, sets `@page { size: auto; margin: 11mm 12mm; }`, resets background to `#FFFFFF` and text to `#111111`, tightens spacing (`10pt` body, `1.35` leading), retains the thin vermilion header rule (`print-color-adjust: exact`), and sets `break-inside: avoid` on entries to keep the résumé cleanly on one page.

### Accessibility and motion rules

- Every interactive button, link control in nav/dock, tab trigger, and summary disclosure meets at least `44x44 CSS px` tap area.
- Color is never the sole carrier of meaning. Tabs use solid background contrast plus `aria-selected`; the live visitor counter uses both formatted digits and indicator fill; placeholders carry explicit text labels (`Placeholder`).
- Under `prefers-reduced-motion: reduce`, wrap React motion islands in `<MotionConfig reducedMotion="user">`, disable `Dock` magnification, render final `NumberTicker` digits without counting animation, disable `BlurFade` transforms, and serve static `coding-avatar.png` without requesting `coding-avatar.gif`.
- Keep theme switch transitions instant to prevent stale border or background lag across controls.
