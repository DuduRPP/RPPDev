# RPPDev UI/UX design guide

Proposed revision 4 for [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27) and the [portfolio redesign architecture](features/portfolio-redesign/architecture.md) (rev 2). Supersedes revision 3 after maintainer change requests on commit `6d53d70`.

Approved visual tokens await implementation in `client/src/styles/global.css` and `client/components.json`.

## Visual direction and references

The portfolio pairs Japanese architectural restraint with expressive editorial typography inside a centered `820px` shoji column framed by `1px` vertical hairlines (`230px` left rail, `820px` main lane, `230px` right rail at `1280px`). Light mode is the default, anchored in warm Himeji lime plaster (`#F7F5F0`), sumi ink (`#161B22`), and deep shu-iro cinnabar vermilion (`#B82E1C`). Dark mode shifts to Tokyo twilight slate-indigo (`#0E1520`), snow white text (`#F1F4F8`), and luminous vermilion (`#F26449`).

Revision 4 adds subtle Japanese atmosphere built strictly from inline SVG (zero stock photography, preserving AC-3): low-opacity `Seigaiha` (青海波) concentric waves behind the Hero corner, `Asanoha` (麻の葉) hemp-leaf dividers, sparse drifting `Sakura` (桜) petals (`#F2C2CB` light / `#E6A2B0` dark) in the outer viewport rails, quiet vertical ghost Kanji (`設計・開発`) along the left rail, subtle Japanese ruby companions beside section headings (`経歴`, `制作`, `連絡`, `記事`), and a carved square vermilion `kaku-in` monogram seal (`ER`). A persistent bilingual caption (`エドアルド · 22.9°S · Campinas, BR`) sits below the Hero portrait flip card.

### Reference traits

| Reference | Source | Adopted trait |
| --- | --- | --- |
| `tedawf.com.png` | `https://tedawf.com/` | Asymmetric desktop hero, immediate résumé and social actions, layered portrait card frame, and `Experience \| Education` tabbed card starting above the 800px desktop fold. |
| `mirayavandiepen.com.png` | `https://www.mirayavandiepen.com/` | Airy light-mode ground, open section rhythm, and crisp rounded project preview frames. |
| `bencodes.de.png` | `https://bencodes.de/` | Faint full-height vertical hairline rail cues framing the central lane. |
| `hollowww.dev.png` | `https://hollowww.dev/` | Generous restraint, lean hero copy, and explicit reduced-motion handling. |
| `rafaelamaral.dev.png` | `https://rafaelamaral.dev/` | Sticky header rhythm and segmented `Experience \| Education` tab trigger bar. |
| `thegr8binil.me.png` | `https://www.thegr8binil.me/` | Compact floating social dock on desktop, adapted to the open right outer rail at `>=1080px` with bottom pill fallback at `768px` to `1079px`. |
| `sahilverma.dev.png`, `natsha.me.png`, `prasoon-mahawar.dev.png` | Public URLs in Issue #27 | Negative references. Avoid broken images, missing regional emoji glyph boxes, floating stickers, and low-contrast buttons. |
| `client/inspirations/vibes/*` (9 photos) | Local gitignored folder | Color mood only. Himeji lime plaster (`#F7F5F0`), kawara roof tile ink (`#161B22`), Daigo-ji and Chureito vermilion lacquer (`#B82E1C`), Tokyo twilight slate-indigo (`#0E1520`), Mt. Fuji snow (`#F1F4F8`), and Tokyo Tower glow (`#F26449`). Zero stock photos appear in the UI. |
| `ai-references/codedgar-com.webp` | `https://codedgar.com/` | Balanced asymmetric text-left, portrait-right split and distinct filled versus outlined button weight. |
| `ai-references/emilkowal-ski.webp` | `https://emilkowal.ski` | Crisp typographic hierarchy for lists, skills, and metadata. |
| `ai-references/jhey-dev.webp` | `https://jhey.dev` | Single personal ink mark as the quiet visual signature and disciplined accent usage. |
| `ai-references/matveyan-com.webp` | `https://matveyan.com/` | Dark-mode contrast discipline with warm vermilion accents and clean architectural framing. |

### Paper prototype artboards

Paper file: `RPPDev` (`https://app.paper.design/file/01M93DE0MYH8ZJCVRJTZMPJRQX/p-1-0`).

- **Prior pre-implementation recruiter review (rev 2)**: Round 1 scored `8.67 / 10` (`Hireability 8.8`, `Aesthetic 8.9`, `Creativity 8.3`). Round 2 scored `9.53 / 10` (`Hireability 9.6`, `Aesthetic 9.6`, `Creativity 9.4`) with `13 / 13` factual guardrails passed.
- **Revision 3 pre-implementation recruiter review**: Round 3 scored `9.17 / 10` (`Hireability 9.1`, `Aesthetic 8.9`, `Creativity 9.5`, `10 / 13` guardrails). After fixing `>100,000 MAU` secondary phrasing, full `Cambridge B2 First (CEFR B2)`, real vector skill icons and full-width marquee, single-line hero tagline, leaked meta-copy, and mobile layout parity, Round 4 cleared the `9.5` target at **`9.57 / 10`** (`Hireability 9.6`, `Aesthetic 9.5`, `Creativity 9.6`, **`13 / 13` factual guardrails passed**).

| Artboard name | Viewport and mode | Paper node ID | Status |
| --- | --- | --- | --- |
| `portfolio-redesign / design-system-board` | 1920px wide system board (4 live font pairings, WCAG contrast matrix, Japanese SVG motifs, type scale, shoji grid, components, flags, icons, AWS badges, Magic UI and Astro island map) | `254-0` | Verified in Paper (rev 3) |
| `portfolio-redesign / desktop-light` | 1280px wide, light default, Photo side of flip card, vertical right-side dock | `1-0` | Verified in Paper (rev 3) |
| `portfolio-redesign / desktop-dark` | 1280px wide, dark twilight, live `1,248` counter, Avatar side of flip card active, vertical right-side dock | `CY-0` | Verified in Paper (rev 3) |
| `portfolio-redesign / mobile-light` | 390px wide, light default, no floating dock | `PK-0` | Verified in Paper (rev 3) |
| `portfolio-redesign / mobile-dark` | 390px wide, dark twilight, Avatar side active, no floating dock | `PL-0` | Verified in Paper (rev 3) |
| `portfolio-redesign / resume-print` | 920px printable one-page sheet, light, unified `Download / Print PDF` toolbar control | `PM-0` | Verified in Paper (rev 3) |
| `portfolio-redesign / states-and-ja` | 1280px interaction states (`Shamu` detail modal, single CV dropdown menu, Photo/GIF flip back state, side vs bottom dock comparison, copy-email confetti burst and fallback, `/blog/` notice, `Education` tab active, `/ja/` and `/pt-br/` hero checks) | `PN-0` | Verified in Paper (rev 3) |

## Foundations

### Three-layer token architecture

Tokens map from base palette values to semantic theme aliases (`:root` for light default, `:root[data-theme="dark"]` for dark) and component variables in `client/src/styles/global.css`. Components read semantic tokens through Tailwind CSS v4 `@theme inline` bindings rather than raw hex literals.

### Font pairing explorations

Four verified pairings render side by side on `portfolio-redesign / design-system-board` (`en`, `pt-BR` diacritics `ç ã é ê`, and Japanese Kana/Kanji). Option A is recommended and applied across all rev 3 artboards.

| Option | Display family | Body + Japanese family | Mono family | Character |
| --- | --- | --- | --- | --- |
| **Option A (Recommended, applied)** | `Shippori Mincho B1` (500, 600, 700) | `Plus Jakarta Sans` + `Zen Kaku Gothic New` | `JetBrains Mono` | Tokyo Fontworks Mincho serif inspired by Tsukiji lead type paired with crisp geometric sans and native Japanese brush-cut harmony. |
| Option B | `Bricolage Grotesque` (600 to 800) | `DM Sans` + `Zen Kaku Gothic New` | `JetBrains Mono` | Expressive contemporary grotesque with sculpted ink-trap terminals and startup-engineer energy (all-sans option). |
| Option C | `Fraunces` (500 to 700) + `Zen Old Mincho` | `Manrope` + `IBM Plex Sans JP` | `JetBrains Mono` | Warm old-style variable serif with soft organic curves and clean Swiss body copy. |
| Option D | `Syne` (600 to 800) | `Plus Jakarta Sans` + `Zen Kaku Gothic New` | `Space Mono` | Wide geometric avant-garde display with gallery punch (requires tighter mobile sizing). |

### Active typography scale (Option A)

| Role | Family | Weight | Desktop size / line-height | Mobile size / line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display (`h1`) | `Shippori Mincho B1` | 700 | `46px` / `50px` (48/52 max) | `27px` to `30px` / `32px` | `-0.025em` |
| Katakana companion (`/ja/`) | `Zen Kaku Gothic New` | 500 | `15px` / `22px` | `14px` / `20px` | `0.04em` |
| Subtitle (hero role) | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 600 | `17px` / `24px` | `14px` / `20px` | `-0.01em` |
| Section heading (`h2`) | `Shippori Mincho B1` | 700 | `24px` / `30px` | `21px` / `27px` | `-0.015em` |
| Section Kanji companion | `Shippori Mincho B1` | 500 | `14px` / `20px` | `13px` / `18px` | `0.04em` |
| Featured card heading (`h3`) | `Shippori Mincho B1` | 700 | `18px` / `24px` | `16px` / `22px` | `-0.01em` |
| Companion / entry heading (`h3`) | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 700 | `15.5px` / `22px` | `14px` / `20px` | `-0.01em` |
| Body prose | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 400 | `14.5px` to `15px` / `22px` to `24px` | `13.5px` to `14px` / `20px` to `22px` | `0em` |
| Technical metadata | `JetBrains Mono` | 400, 500, 600 | `11px` to `12px` / `16px` to `18px` | `10px` to `11px` / `15px` | `0.01em` |

Fallback stacks guarantee readable rendering offline and during font swap:

- Display: `"Shippori Mincho B1", "Hiragino Mincho ProN", "Yu Mincho", Georgia, serif`
- Sans: `"Plus Jakarta Sans", "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif`
- Mono: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

Apply `font-variant-numeric: tabular-nums` on the visitor counter, date ranges, rankings, and project coordinates. Keep all portfolio headings in sentence case. Exception: the printable `/resume/` sheet uses compact uppercase mono section labels (`SUMMARY`, `EXPERIENCE`, `EDUCATION`, `PROJECTS`, `TECHNICAL SKILLS`, `CERTIFICATIONS & LANGUAGES`), and project plates use compact figure captions (`FIG. 01` through `FIG. 04`).

### Semantic color tokens and verified contrast

| Semantic token | Light (`:root`, default) | Dark (`[data-theme="dark"]`) | Light contrast pair | Dark contrast pair | Usage |
| --- | --- | --- | --- | --- | --- |
| `--bg-canvas` | `#F7F5F0` | `#0E1520` | Base | Base | Page background |
| `--bg-card` | `#FDFCFA` | `#151E2C` | Raised over canvas | Raised over canvas | Tabbed card, highlight cards, project cards, floating nav and dock |
| `--bg-subtle` | `#EFECE5` | `#1C2738` | Recessed | Recessed | Tab track, tag pills, schematic plate background, marquee track |
| `--border-grid` | `#E2DDD3` | `#1F2B3D` | Decorative hairline | Decorative hairline | Full-height vertical shoji grid lines |
| `--border-default` | `#D0C9BC` | `#2C3A50` | Decorative container rule | Decorative container rule | Card borders, uniform skill chips, section rules |
| `--border-strong` | `#888175` | `#566A87` | `3.54:1` vs canvas | `3.32:1` vs canvas | Interactive hover borders, dashed placeholder project cues |
| `--text-primary` | `#161B22` | `#F1F4F8` | `15.88:1` vs canvas | `16.60:1` vs canvas | Headings, primary prose, active tabs |
| `--text-secondary` | `#464E5A` | `#B8C3D1` | `7.72:1` vs canvas | `10.26:1` vs canvas | Supporting copy, bullets, inactive nav links |
| `--text-muted` | `#555D6A` | `#96A4B8` | `6.10:1` vs canvas, `5.63:1` vs subtle | `7.24:1` vs canvas, `5.94:1` vs subtle | Dates, metadata, visitor counter label, placeholders |
| `--accent` | `#B82E1C` | `#F26449` | `5.59:1` vs canvas, `5.94:1` vs card | `5.84:1` vs canvas, `5.34:1` vs card | Links, active indicators, focus outline, scroll progress bar, highlighter stroke |
| `--accent-solid` | `#B82E1C` | `#C4341E` | `5.94:1` with `--on-accent` | `5.31:1` with `--on-accent` | Filled primary button (`CV / Résumé`), copy button, hanko seal |
| `--accent-solid-hover` | `#992415` | `#D94028` | `7.82:1` with `--on-accent` | `4.64:1` with `--on-accent` | Primary button hover fill |
| `--accent-subtle` | `#F9EAE7` | `#2B1B1D` | `5.21:1` with `--accent` | `5.24:1` with `--accent` | Award badge wash, highlighted `Blog` pill, copied tint, diagram focal node |
| `--accent-border` | `#E6BEB6` | `#66312A` | Decorative tint rule | Decorative tint rule | Award badge, `Blog` pill, and confirmation pill borders |
| `--on-accent` | `#FDFCFA` | `#FDFCFA` | On `--accent-solid` | On `--accent-solid` | Text and icons inside vermilion buttons and hanko seal |
| `--color-sakura` | `#F2C2CB` | `#E6A2B0` | Decorative (`aria-hidden`) | Decorative (`aria-hidden`) | Ambient inline SVG sakura petals (outer margins only) |
| `--color-gold-accent` | `#C9973E` | `#C9973E` | Decorative | Decorative | Secondary `Highlighter` underline and copy-email `Confetti` accents |
| `--color-brand-github` | `#24292F` | `#F1F4F8` | `13.4:1` vs card | `14.1:1` vs card | Authentic GitHub brand icon and label |
| `--color-brand-linkedin` | `#0A66C2` | `#4DA3FF` | `5.65:1` vs card | `6.12:1` vs card | Authentic LinkedIn brand icon and label |

### Semantic border grammar

- Reserve solid vermilion for the single `CV / Résumé` split button, the `Copy email` primary action, the `ER` hanko seal, the `ScrollProgress` bar, the highlighted `Blog` pill tint, the H1 2026 award badge, active tab dot, live visitor dot, and focal nodes in shipped project schematics.
- **Technical skills use uniform crisp solid chips (`1px solid --border-default`, `--bg-card` fill, colored high-res brand SVG icons) across all three groups.** Do not add dashed borders or vermilion highlight treatments to `AI Engineering` skill chips. Preserve AC-7 honesty through the quiet row heading (`AI Engineering · Current studies`).
- Reserve dashed borders (`1px dashed --border-strong`) strictly for unshipped infrastructure and project slots: the `AWS planned` badge, planned AWS nodes inside `FIG. 02`, and the two editable placeholder project cards (`Django Backend API`, `Spring Boot Backend API`).

### Japanese SVG motifs (`JapaneseBackdrop.astro`)

All Japanese decorative graphics are lightweight inline SVGs marked `aria-hidden="true"` and `pointer-events-none`. Zero raster stock photography appears anywhere.

- **Seigaiha (青海波)**: concentric wave strokes anchored softly behind the upper-right Hero corner at `5%` to `7%` rendered opacity.
- **Asanoha (麻の葉)**: geometric hemp-leaf lattice used selectively on dark twilight accents and section separators (`5%` opacity).
- **Sakura petals (桜)**: 6 to 8 sparse vector blossoms/petals placed in the outer `230px` desktop rails (hidden below `1080px` and in print). Gentle CSS float stops immediately under `prefers-reduced-motion: reduce`.
- **Vertical ghost Kanji (`tategaki`)**: `設計・開発` (Design and Engineering) along the left outer rail (`7%` to `8.5%` opacity, `aria-hidden="true"`), plus subtle section heading ruby glyphs (`経歴`, `制作`, `連絡`, `記事`).
- **Carved `kaku-in` seal (`ER`)**: `3px` radius square vermilion monogram at `18px` (footer), `26px` (nav), and `34px` (résumé sheet); displayed at `20 / 28 / 40 / 56px` specimen steps on `design-system-board`.

### Spacing, layout, and breakpoints

- Spacing scale: `4px` base unit (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64`).
- Content container: centered `max-width: 820px` (`51.25rem`) bordered left and right by `1px solid var(--border-grid)` rails.
- Outer rails at `1280px`: `230px` left (`設計・開発` + sparse sakura) and `230px` right (sparse sakura + vertical floating `SocialDock`).
- Horizontal gutters: `16px` at `<640px`, `24px` at `640px` to `767px`, `32px` at `>=768px`.
- Breakpoints: mobile `<640px` (verified at `320px` and `390px`), tablet `640px` to `1079px` (bottom horizontal dock active `768px` to `1079px`), desktop `>=1080px` (vertical right-side dock active in outer rail with zero content overlap; verified at `1280x800` and `1440x900`).
- Vertical Hero padding: `34px` top and `26px` bottom on desktop so the lean Hero, 3 position/achievement highlight cards, `About 経歴` heading, `Experience | Education` segmented tab card, and the first `SiDi` lines (including H1 2026 award) all render inside `1280x800`.
- Focus clearance: `scroll-padding-top: 84px` everywhere; `scroll-padding-bottom: 92px` only at `768px` to `1079px` when the bottom horizontal dock fallback is active.

### Shape and depth

- Establish hierarchy via luminance step (`--bg-canvas` to `--bg-card`) and crisp `1px` borders, avoiding heavy drop shadows or neon glows.
- Corner radii: hanko seal `3px`, skill chips and metadata tags `6px`, buttons and inline controls `8px`, highlight cards / tabbed card / project cards / portrait card `10px` to `12px`, `Blog` pill / visitor counter / floating dock `9999px`.

### Icons, flags, and imagery

- **UI icons**: `lucide-react` (`1.75px` stroke width).
- **Colorful social icons**: authentic inline SVG brand marks (`GitHub` `#24292F` / `#F1F4F8`, `LinkedIn` `#0A66C2` / `#4DA3FF`, `Email` `#B82E1C` / `#F26449`).
- **Inline SVG language flags (replacing raw Unicode emojis)**: crisp rounded-rect `21x14` (`rx="2.5"`) inline SVG flags for Brazil (`PT`), United Kingdom (`EN`), Japan (`JA`), Spain (`ES`), and South Korea (`KO`). This delivers rich colorful flag icons on every OS while guaranteeing zero Windows/Linux Chromium missing regional-indicator tofu boxes (AC-3).
- **High-res skill brand icons**: recognizable vector SVG brand logos (`simple-icons` paths or crisp equivalents; never 2-letter monogram squares) for technologies (`C# / .NET`, `C++`, `SQL`, `WinUI 3`, `Git`, `Perforce`, `Jenkins`, `GitHub Actions`, `Python`, `Java`, `Django`, `Spring Boot`, `AWS`, `Docker`), paired with minimal `lucide-react` stroke icons for conceptual AI Engineering items (`LLM APIs`, `RAG & Embeddings`, `Prompt Engineering`, `AI Agents`, `Evals`). Use `→` for in-page actions (`Details →`, `Preview slot →`, `View interactive résumé →`) and reserve `↗` strictly for external links.
- **Certifications**: display the local `600x600` transparent RGBA AWS PNG badges prominently at **`76x76` CSS px on desktop** (`64x64` CSS px on mobile) with explicit integer `width` and `height`. **Omit any visible `Credly issuer page` caption.** Wrap each entire badge tile as an external Credly verification `<a>` carrying localized accessible text.
- **Hero portrait flip card (`PortraitFlipCard`)**: `4:5` outer card (`214x264` desktop, `88x106` mobile with flip and pause controls placed beneath the frame so artwork stays uncovered) flipping smoothly between the user photo / architectural placeholder (front) and local `coding-avatar.png` / `coding-avatar.gif` (`410x338` aspect preserved inside the frame, back), with a corner `Photo ⇄ GIF` button on desktop and pause/play toggle when the avatar side is active. Under `prefers-reduced-motion: reduce`, swap via instant opacity cut and serve static `coding-avatar.png` without fetching `coding-avatar.gif`.
- **Project preview frames**: `16:10` paired light/dark SVG drafting plates (`800x500` intrinsic `width`/`height`, `FIG. 01` and `FIG. 02` featured shipped cards; `FIG. 03` and `FIG. 04` render compact dashed reserved schematic strips on the Bento grid and switch cleanly to full `16:10` once populated with raster screenshots via `site-config.ts`).

## Components and interactions

### Component registry choices (`client/components.json`)

- Styling: Tailwind CSS v4 (`@tailwindcss/vite`).
- Accessible base components (`shadcn/ui`): `button`, `tabs`, `badge`, `tooltip`, `dialog` (`ProjectDetailModal`), `dropdown-menu` (single `CV / Résumé` split button), `separator`.
- Magic UI components (`"@magicui": "https://magicui.design/r/{name}.json"`):

| Magic UI component | npm dependencies | Usage and reduced-motion behavior |
| --- | --- | --- |
| `animated-theme-toggler` | `lucide-react` | Sticky header dark/light switch with View Transitions circular clip-path reveal; falls back to instant token swap when View Transitions are unsupported or reduced motion is active. |
| `scroll-progress` | `motion` | Thin `2px` vermilion reading progress bar pinned to the bottom edge of the sticky top nav. Starts at `0%` width at `y = 0` and updates width statically without spring bounce on reduced motion. |
| `highlighter` | `motion`, `rough-notation` | Hand-drawn marker wash on `C++ / C#` and underline strokes on `>100,000 MAU` and `AI Engineering.` in the Hero tagline; renders crisp static underline/highlight when reduced motion is active or JS is disabled. |
| `confetti` | `canvas-confetti`, `@types/canvas-confetti` | Subtle micro-burst (vermilion `#B82E1C`, kintsugi gold `#C9973E`, sakura `#F2C2CB`) triggered only when `Copy email` succeeds; skipped entirely under `prefers-reduced-motion: reduce`. |
| `bento-grid` + `magic-card` | `lucide-react`, `motion` | Asymmetric 2-row Projects Bento layout (`Shamu` `58%` / `RPPDev` `42%` featured row; `Django` / `Spring Boot` dashed placeholder row) with subtle radial cursor border glow (`MagicCard`, disabled on reduced motion and touch). Swaps the registry default arrow icon to `lucide-react` to avoid an extra icon package. |
| `marquee` | None | Full-width, edge-faded (`mask-image` gradient) low-speed ribbon of recognizable vector stack icons above stacked uniform grouped Skills rows; pauses on hover and stops completely under `prefers-reduced-motion: reduce`. *(Optional `icon-cloud` swap documented in `client/README.md`.)* |
| `dock` | `motion` | Floating desktop social rail (`GitHub`, `LinkedIn`, `Email`, `CV`, `Blog`). Vertical right-side pill at `>=1080px` (zero content overlap); automatic horizontal bottom pill at `768px` to `1079px`; hidden `<768px` and in print. Magnification disabled on reduced motion. |
| `number-ticker` | `motion` | Formats live visitor count when `PUBLIC_VISITOR_COUNTER_API` returns a valid integer; renders final digits immediately on reduced motion. |
| `blur-fade` | `motion` | Subtle initial load fade on the Hero visual column only when JS runs and reduced motion is off. Never leaves content hidden without JS. |

### Component state matrix

| Component | Default | Hover | Active / selected | Focus-visible | Disabled / fallback | No-JS |
| --- | --- | --- | --- | --- | --- | --- |
| Single `CV / Résumé` split button | Filled `--accent-solid`, left navigates to `/resume/`, right `▾` opens dropdown | `--accent-solid-hover` | Dropdown lists `View interactive résumé` + `Download PDF` (if file exists) | `2px solid --accent`, `3px` offset | When PDF absent, menu shows calm `Save PDF via print` hint linking to `/resume/` (zero 404) | Left half works as standard `<a href="/resume/">`; PDF link omitted unless verified |
| Highlighted `Blog` nav pill | `--accent-subtle` bg, `--accent-border`, `5px` `--accent` dot, `Soon` tag | Subtle border deepen | Links to localized `/blog/` coming-soon page (`aria-current="page"` when active) | `2px solid --accent`, `3px` offset | Zero 404 coming-soon view with return link | Standard `<a href>` link |
| `PortraitFlipCard` | Front shows `4:5` photo or architectural placeholder + `⇄ GIF` toggle pill | Crisp border lift | Back shows `coding-avatar` (`410x338` inside frame) + `⇄ Photo` + `Pause/Play` button | `2px solid --accent`, `3px` offset | Missing GIF or reduced motion serves `coding-avatar.png` | Shows configured default static image (`placeholder`, `photo`, or `coding-avatar.png`) |
| `Experience \| Education` tabs | Track `--bg-subtle`; inactive `--text-secondary` | `--text-primary` | `--bg-card` bg, `--border-default`, `6px` vermilion dot beside label | `2px solid --accent`, `2px` offset | N/A | Both panels stack visibly with headings |
| Project Bento card + `ProjectDetailModal` | Featured: solid `--border-default`; Placeholder: dashed `--border-strong` | Subtle `MagicCard` pointer border highlight | Clicking `Details` opens accessible shadcn `Dialog` (`Problem`, `Architecture`, `Status`, larger schematic, repo link); `Esc` restores focus | `2px solid --accent`, `3px` offset | Placeholder modal explains how to swap slot via `site-config.ts` | Card `Repo` `<a href>` navigates directly; full summary visible inline |
| `Copy email` + `Confetti` | Filled `--accent-solid` beside `Send email ↗` | `--accent-solid-hover` | Copies email, announces `Copied` via `aria-live="polite"`, fires subtle confetti (motion-safe) | `2px solid --accent`, `3px` offset | Clipboard failure selects visible email and displays manual copy hint | Email remains visible, selectable, and linked via `mailto:` |
| `SocialDock` (side / bottom) | `>=1080px`: vertical pill pinned to right outer rail (`right: 24px`, `top: 50%`); `768px` to `1079px`: bottom horizontal pill after Hero CTAs scroll off | Subtle scale magnification (reduced motion off) + tooltip | Navigates to link | `2px solid --accent`, `2px` offset | Hidden below `768px` and in `@media print` | Links stay visible inline in Hero and Contact |

### Print view (`/resume/`, `/ja/resume/`, `/pt-br/resume/`)

- Screen presentation renders a centered `820px` crisp sheet (`#FFFFFF`) beneath a non-printing action bar (`Back to portfolio`, localized `Language` menu pointing to localized `/resume/` routes, `Theme` toggle, and unified `Download / Print PDF ▾` control with zero leaked dev labels).
- Unicamp degree track (`Computer Engineering · Computer Systems track (enrolled)`) occupies its own dedicated subtitle line below `University of Campinas (Unicamp)` so `(enrolled)` never prints as an orphan word.
- `@media print` hides the action bar and any floating chrome, sets `@page { size: auto; margin: 11mm 12mm; }`, resets background to `#FFFFFF` and text to `#111111`, keeps the vermilion header rule (`print-color-adjust: exact`), and sets `break-inside: avoid` on entries for single-page fit.

### Accessibility and motion rules

- Every interactive button, nav/dock control, tab trigger, and disclosure meets at least `44x44 CSS px` hit area (achieved via padding or minimum box size on compact header icon chips).
- Color is never the sole carrier of meaning. Tabs pair background luminance with `aria-selected` and dot indicators; placeholder projects carry explicit `Placeholder` text badges; live visitor counts pair digit change with dot fill.
- Under `prefers-reduced-motion: reduce`, wrap React islands in `<MotionConfig reducedMotion="user">`, stop `Marquee` scrolling, pause ambient CSS sakura drift, skip `Confetti`, replace `AnimatedThemeToggler` clip-path reveal with instant token swap, render static `Highlighter` marks, swap `PortraitFlipCard` without 3D rotation, disable `Dock` magnification and `MagicCard` glow, render final `NumberTicker` digits without counting, and never fetch `coding-avatar.gif`.
