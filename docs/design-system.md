# RPPDev UI/UX design guide

Proposed revision 5 for [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27) and the [portfolio redesign architecture](features/portfolio-redesign/architecture.md) (rev 3). Incorporates maintainer Revision 4 feedback (Option A font confirmed, bigger Hero with waving hand and two compact credential pills, `Software & AI Engineer` positioning, rich `mirayavandiepen.com`-style About highlights, 3-project SiDi Experience structure, real official tech-stack SVG icons, GitHub activity and latest repos section, plain `Resume` modal + print page, expanded multi-media Project Detail modal, and side-by-side design options).

Approved visual tokens await implementation in `client/src/styles/global.css` and `client/components.json`.

## Visual direction and references

The portfolio pairs Japanese architectural restraint with expressive editorial typography inside a centered `840px` shoji column framed by `1px` vertical hairlines (`220px` left rail, `840px` main lane, `220px` right rail at `1280px`). Light mode is the default, anchored in warm Himeji lime plaster (`#F7F5F0`), sumi ink (`#161B22`), and deep shu-iro cinnabar vermilion (`#B82E1C`). Dark mode shifts to Tokyo twilight slate-indigo (`#0E1520`), snow white text (`#F1F4F8`), and luminous vermilion (`#F26449` / `#F78871` text tint).

Subtle Japanese atmosphere is built strictly from inline SVG and optional maintainer-authorized `GPT Sol Max` animated vector/loop assets (zero stock photography, preserving AC-3): low-opacity `Seigaiha` (青海波) concentric waves behind the upper-right Hero corner, `Asanoha` (麻の葉) subtle accents, sparse drifting `Sakura` (桜) petals (`#F2C2CB` light / `#E6A2B0` dark) in the outer viewport rails, quiet vertical ghost Kanji (`設計・開発`) along the left rail, subtle Japanese ruby companions beside section headings (`経歴`, `制作`, `活動`, `連絡`, `記事`), and a carved square vermilion `kaku-in` monogram seal (`ER`). A persistent bilingual caption (`エドアルド · 22.9°S · Campinas, BR`) sits below the stacked Hero portrait card.

### Reference traits

| Reference | Source | Adopted trait |
| --- | --- | --- |
| `tedawf.com.png` | `https://tedawf.com/` | Friendly `Hi, I'm` + waving hand greeting, asymmetric desktop hero, slightly tilted two-card layered portrait frame, plain `Resume` action + socials, and `Experience \| Education` tabbed card. |
| `mirayavandiepen.com.png` | `https://www.mirayavandiepen.com/` | Airy light-mode ground and warm editorial `About` copy with inline color-highlighted key phrases and subtle inline marks. |
| `bencodes.de.png` | `https://bencodes.de/` | Faint full-height vertical hairline rail cues framing the central lane. |
| `hollowww.dev.png` | `https://hollowww.dev/` | Visual restraint and explicit reduced-motion handling. |
| `rafaelamaral.dev.png` | `https://rafaelamaral.dev/` | Sticky header rhythm and segmented `Experience \| Education` tab trigger bar. |
| `thegr8binil.me.png` | `https://www.thegr8binil.me/` | Floating desktop social dock adapted to the open `220px` right outer rail at `>=1080px` with bottom pill fallback at `768px` to `1079px`. |
| `sahilverma.dev.png`, `natsha.me.png`, `prasoon-mahawar.dev.png` | Public URLs in Issue #27 | Negative references. Avoid broken images, missing regional emoji glyph boxes, floating stickers, and low-contrast buttons. |
| `client/inspirations/vibes/*` (9 photos) | Local gitignored folder | Color mood only. Himeji lime plaster (`#F7F5F0`), kawara roof tile ink (`#161B22`), Daigo-ji and Chureito vermilion lacquer (`#B82E1C`), Tokyo twilight slate-indigo (`#0E1520`), Mt. Fuji snow (`#F1F4F8`), and Tokyo Tower glow (`#F26449`). Zero stock photos appear in the UI. |

### Paper prototype artboards

Paper file: `RPPDev` (`https://app.paper.design/file/01M93DE0MYH8ZJCVRJTZMPJRQX/p-1-0`).

- **Prior pre-implementation recruiter reviews**: Rev 2 cleared at `9.53 / 10` (`13 / 13` guardrails). Rev 3 Round 3 scored `9.17 / 10`; Rev 3b Round 4 cleared at `9.57 / 10` (`13 / 13` guardrails).
- **Revision 4 pre-implementation recruiter review (Round 5)**: Cleared the `9.5` target at **`9.57 / 10`** (`Hireability 9.4`, `Aesthetic 9.6`, `Creativity 9.7`) against Requirements rev 2. Patched the two flagged printable Resume phrasing slips immediately (`10+ teams` corrected to `10+ person teams`, and personal multi-agent tooling separated from the SiDi employment clause in `SUMMARY`). All remaining non-blocking visual parity items are captured in `architecture.md`.

| Artboard name | Viewport and mode | Paper node ID | Status |
| --- | --- | --- | --- |
| `portfolio-redesign / design-system-board` | 1920px wide foundational board (4 live font pairings A to D, WCAG contrast matrix, Japanese SVG motifs, type scale, shoji grid, base components, system map) | `254-0` | Verified in Paper |
| `portfolio-redesign / rev4-options-board` | 1920px wide Revision 4 options comparison board (Hero `H1` vs `H2`, Photo/GIF gestures `G1` vs `G2` vs `G3`, GitHub section `M1` vs `M2`, 25 real official tech-stack SVG icons, optional `GPT Sol Max` carve-out) | `47F-0` | Verified in Paper (rev 4) |
| `portfolio-redesign / desktop-light` | 1280px wide, light default, bigger Hero (`H1`), stacked Photo card (`G1`), 3-project SiDi Experience, real Devicon/Simple Icons skills, Bento Projects, `More on GitHub` (`M1`), right vertical dock | `1-0` | Verified in Paper (rev 4) |
| `portfolio-redesign / desktop-dark` | 1280px wide, dark twilight, live `1,248` counter, Avatar side active, dark-variant tech icons, dark vermilion GitHub heatmap, right vertical dock | `CY-0` | Verified in Paper (rev 4) |
| `portfolio-redesign / mobile-light` | 390px wide, light default, no floating dock | `PK-0` | Verified in Paper (rev 4) |
| `portfolio-redesign / mobile-dark` | 390px wide, dark twilight, Avatar side active, no floating dock | `PL-0` | Verified in Paper (rev 4) |
| `portfolio-redesign / resume-print` | 920px printable one-page Resume sheet (`/resume/`), light, plain `Resume` spelling, 3-project SiDi Experience | `PM-0` | Verified in Paper (rev 4) |
| `portfolio-redesign / states-and-ja` | 1280px modals and states (multi-media `ProjectDetailModal` with gallery + Website / Play Store / App Store slots, interactive `ResumeModal`, `Education` tab, `/ja/` and `/pt-br/` heroes, dock/confetti/`/blog/`) | `PN-0` | Verified in Paper (rev 4) |

## Confirmed typography (Option A)

Maintainer confirmed **Option A** (`Shippori Mincho B1` + `Plus Jakarta Sans` / `Zen Kaku Gothic New` + `JetBrains Mono`) after reviewing all four live pairings on `design-system-board`.

| Role | Family | Weight | Desktop size / line-height | Mobile size / line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Greeting (`Hi, I'm`) | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 600 | `18px` / `26px` | `13px` / `19px` | `-0.01em` |
| Display (`h1`) | `Shippori Mincho B1` | 700 | `54px` / `56px` | `30px` / `32px` | `-0.025em` |
| Katakana companion (`/ja/`) | `Zen Kaku Gothic New` | 600 | `15px` / `22px` | `14px` / `20px` | `0.04em` |
| Subtitle (role) | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 600, 700 | `16px` / `24px` | `12px` to `13px` / `18px` | `-0.01em` |
| Section heading (`h2`) | `Shippori Mincho B1` | 700 | `26px` / `32px` | `22px` / `28px` | `-0.015em` |
| Section Kanji companion | `Shippori Mincho B1` | 500 | `14px` / `20px` | `13px` / `18px` | `0.04em` |
| Featured card heading (`h3`) | `Shippori Mincho B1` | 700 | `19px` / `25px` | `16px` / `22px` | `-0.01em` |
| Sub-project / entry heading | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 700 | `13.5px` to `16px` / `20px` to `22px` | `13px` / `19px` | `-0.01em` |
| Body prose | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 400 | `14.5px` to `15.5px` / `24px` to `25px` | `13px` to `13.5px` / `20px` to `21px` | `0em` |
| Technical metadata | `JetBrains Mono` | 400, 500, 600 | `10px` to `12px` / `15px` to `18px` | `9.5px` to `10.5px` / `14px` | `0.01em` |

Fallback stacks:

- Display: `"Shippori Mincho B1", "Hiragino Mincho ProN", "Yu Mincho", Georgia, serif`
- Sans: `"Plus Jakarta Sans", "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif`
- Mono: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

Apply `font-variant-numeric: tabular-nums` on visitor counts, contribution totals, dates, rankings, and project coordinates. Use plain `"Resume"` (no accent marks) across English UI text.

## Semantic color tokens and contrast

| Semantic token | Light (`:root`, default) | Dark (`[data-theme="dark"]`) | Usage |
| --- | --- | --- | --- |
| `--bg-canvas` | `#F7F5F0` | `#0E1520` | Page background |
| `--bg-card` | `#FDFCFA` | `#151E2C` | Raised cards, narrative box, tabbed card, Bento cards, GitHub card, modals, dock |
| `--bg-subtle` | `#EFECE5` | `#1C2738` | Tab track, marquee track, schematic plates, recessed pills |
| `--border-grid` | `#E2DDD3` | `#1F2B3D` | Full-height vertical shoji hairlines and subtle section rules |
| `--border-default` | `#D0C9BC` | `#2C3A50` | Card borders and uniform skill chips |
| `--border-strong` | `#888175` | `#566A87` | Hover borders and dashed placeholder project cards |
| `--text-primary` | `#161B22` | `#F1F4F8` | Primary headings and emphasized copy (`15.88:1` light / `16.60:1` dark) |
| `--text-secondary` | `#464E5A` | `#B8C3D1` | Body prose and secondary text (`7.72:1` light / `10.26:1` dark) |
| `--text-muted` | `#555D6A` | `#96A4B8` | Metadata, dates, labels (`6.10:1` light / `7.24:1` dark) |
| `--accent` | `#B82E1C` | `#F26449` | Links, active indicators, focus outline, scroll progress, vermilion highlighter |
| `--accent-text-dark` | `#B82E1C` | `#F78871` | High-contrast text inside dark tinted pills (`Blog Soon`, `Software & AI Engineer`, `>100,000 MAU`) |
| `--accent-solid` | `#B82E1C` | `#C4341E` | Filled `Resume` button, `Copy email`, carved `ER` hanko seal |
| `--accent-solid-hover` | `#992415` | `#D94028` | Primary button hover fill |
| `--accent-subtle` | `#F9EAE7` | `#2B1B1D` | Award wash, `Blog` pill, role pill, copied confirmation, diagram focus node |
| `--accent-border` | `#E6BEB6` | `#66312A` | Tinted pill borders |
| `--color-sakura` | `#F2C2CB` | `#E6A2B0` | Decorative ambient SVG sakura petals (`aria-hidden`) |
| `--color-gold-accent` | `#9A6700` (text) / `#C9973E` (stroke) | `#FBBF24` (text) / `#C9973E` (stroke) | Editorial AI tools highlight, `Highlighter` underline, copy confetti |
| `--color-editorial-blue` | `#0A66C2` | `#60A5FA` | LinkedIn brand mark, About `backend & systems` highlight, SiDi project 02 accent |
| `--color-editorial-violet` | `#6D28D9` | `#C084FC` | About `AI-driven development` highlight and `Shamu` tag (`>= 5.1:1` vs card) |
| `--color-editorial-jade` | `#047857` | `#34D399` | About `multi-agent orchestration` highlight and `Shamu` tag (`>= 5.0:1` vs card) |
| `--heatmap-0` to `--heatmap-4` | `#EAE5DC`, `#F4CAC2`, `#E28B7B`, `#C84B36`, `#992415` | `#1C2738`, `#3D2124`, `#702C25`, `#BC3F2B`, `#F26449` | Real `DuduRPP` GitHub contribution heatmap scale |

## Multi-option decisions (`rev4-options-board`)

| Area | Recommended (applied on artboards) | Alternatives presented |
| --- | --- | --- |
| **Hero treatment** | **H1**: Open shoji canvas, `Hi, I'm` + SVG waving hand, `54px` `Shippori Mincho B1`, `WordRotate` role pill, `Highlighter` results line, `2x AWS Certified` + `JLPT N1` pills only, plain `Resume` button, `244x300` stacked peeking card (`tedawf.com` tilt). | **H2**: Framed warm sakura-tinted hero card with `AuroraText` vermilion-gold title sweep, `TextAnimate` blur-in, and `ShimmerButton` CTA. |
| **Photo / GIF switcher** | **G1**: 3D spring card flip (`perspective: 1000px`, `rotateY(180deg)`, stiffness `260`, damping `24`), tilted `-3.5deg` rear card peek, subtle pointer parallax tilt (`+-6deg`), Magic UI `BorderBeam` rim on hover/flip; click, touch swipe (`>=40px`), or `Enter`/`Space` to flip; pause/play on GIF back. | **G2**: Circular `clip-path: circle()` iris reveal expanding from exact pointer click point. **G3**: Draggable vertical before/after split curtain slider (`role="slider"`, `ArrowLeft`/`ArrowRight`). |
| **GitHub section** | **M1**: Full-width verified `DuduRPP` contribution heatmap (`318` contributions) + Magic UI `Terminal` (`gh repo list DuduRPP --limit 4`) + clickable latest public repo cards (`JapanTrip`, `StickerSmash`, `RustyDagger`) + `View all repos` CTA. | **M2**: Contribution heatmap paired with expandable Magic UI `FileTree` repo browser. |
| **Desktop dock** | Vertical floating pill pinned to right outer rail (`>=1080px`, zero overlap); auto-switches to bottom horizontal pill at `768px` to `1079px`; hidden `<768px`. | Bottom-only scroll-revealed horizontal pill across all desktop widths (`>=768px`). |

## Authentic icons, flags, and imagery

- **Authentic official tech-stack SVGs (zero AI-drawn language logos)**: Bundle original official SVGs from **Devicon**, **Simple Icons**, and **Iconify** directly under `client/public/images/tech/` (no runtime external CDN dependency, crisp at any DPR, zero 2-letter monogram stubs). Include dark-safe variants (`aws-dark.svg`, `django-dark.svg`, `astro-dark.svg`, `claude-dark.svg`, `mcp-dark.svg`, `github-dark.svg`).
- **Waving hand icon**: Local `fluent-emoji/waving-hand.svg` (`26x26` desktop, `18x18` mobile, `aria-hidden="true"`) with gentle CSS wave keyframes paused under `prefers-reduced-motion: reduce`. Guarantees rich colorful waving hand across Windows, macOS, and Linux CI with zero raw emoji box glitches.
- **Inline SVG language flags**: One shared set of 5 rounded-rect `21x14` (`rx="2.5"`) inline SVG flags (`BR`, `GB` with full diagonal saltires, `JP`, `ES`, `KR` with corner trigrams) preventing Windows Chromium monochrome regional-indicator boxes.
- **Official AWS Credly badges**: Display the local `600x600` transparent RGBA PNGs at **`80x80` CSS px on desktop** (`64x64` CSS px on mobile) with explicit integer `width` and `height`. Omit any visible `Credly issuer page` text; wrap each entire tile as an accessible external Credly verification link.
- **Skills styling**: Uniform solid chips (`1px solid --border-default`, `--bg-card` fill) across all three groups (`Systems & engineering`, `Backend, web & cloud`, `AI Engineering`). No dashed highlight border on `AI Engineering`.
- **Arrow semantics**: Use `->` for in-page actions (`Details ->`, `Preview slot ->`, `Full page ->`) and reserve external arrow icons strictly for links leaving the current site.
- **Optional `GPT Sol Max` motion asset carve-out**: Maintainer authorized optional orchestration of `GPT Sol Max` to generate richer animated Japanese SVG motifs (drifting sakura petals, tiling `Seigaiha`/`Asanoha` loops, subtle torii line-art) inside `client/public/images/motifs/` or `JapaneseBackdrop.astro` during implementation, always marked `aria-hidden="true"` and paused under `prefers-reduced-motion: reduce`.

## Magic UI component registry (`client/components.json`)

Base `shadcn/ui` components: `button`, `tabs`, `badge`, `tooltip`, `dialog` (`ProjectDetailModal` and `ResumeModal`), `separator`.

| Magic UI component | npm dependencies | Usage and reduced-motion behavior |
| --- | --- | --- |
| `animated-theme-toggler` | `lucide-react` | Sticky nav dark/light switch with View Transitions circular reveal (instant fallback when unsupported or reduced motion active). |
| `scroll-progress` | `motion` | Thin `2px` vermilion bar under sticky nav, starting at `0%` width at `y = 0`. |
| `word-rotate` | `motion` | Subtle vertical role cycling (`Software & AI Engineer` / `Backend & Systems` / `Multi-Agent Workflows`) in Hero (`H1`); static `Software & AI Engineer` on reduced motion. |
| `highlighter` | `motion`, `rough-notation` | Hand-drawn marker/underline strokes in Hero (`>100,000 MAU`, `backend systems`, `AI-driven workflows`) and key terms in `About`; static crisp underlines on reduced motion or no-JS. |
| `text-animate` / `aurora-text` / `shimmer-button` | `motion` (or CSS-only for `aurora-text`/`shimmer-button`) | Optional `H2` or subtle Hero enhancements; static text when reduced motion is active. |
| `border-beam` | `motion` | Subtle traveling vermilion rim on `PortraitFlipCard` during hover/flip; hidden on reduced motion. |
| `bento-grid` + `magic-card` | `lucide-react`, `motion` | Asymmetric featured Projects grid + dashed placeholder row with pointer border glow (disabled on touch and reduced motion). |
| `marquee` | None | Full-width CSS `mask-image` edge-faded ribbon of real official tech logos above grouped Skills; pauses on hover and stops on reduced motion. |
| `terminal` (or `file-tree` for `M2`) | None | Code-native interactive block inside `More on GitHub` displaying `gh repo list DuduRPP --limit 4`; prints all lines statically on reduced motion and no-JS. |
| `dock` | `motion` | Responsive floating social rail (`GitHub`, `LinkedIn`, `Email`, `CV` opening Resume modal, `Blog`). Vertical right rail `>=1080px`, bottom pill `768px` to `1079px`, hidden `<768px` and in print. |
| `confetti` | `canvas-confetti`, `@types/canvas-confetti` | Subtle micro-burst (vermilion, kintsugi gold, sakura) on `Copy email` success; skipped on reduced motion. |
| `number-ticker` | `motion` | Live visitor counter animation; immediate digits on reduced motion. |
| `blur-fade` | `motion` | Subtle initial Hero entrance only when JS runs and reduced motion is off. |

## Spacing, breakpoints, and accessibility

- Content container: centered `max-width: 840px` (`52.5rem`), `36px` desktop inner gutters (`16px` mobile `<640px`, `24px` `640px` to `767px`).
- Bigger Hero padding: `52px` top / `46px` bottom on desktop so the enlarged `54px` display title, `244x300` stacked flip card, `2x AWS Certified` + `JLPT N1` pills, plain `Resume` button, AND the opening of the highlighted `About` narrative stay visible inside `1280x800`.
- Hit targets: minimum `44x44 CSS px` interactive target area across nav, dock, mobile flip + pause controls, tab triggers, modal close buttons, and CTA buttons.
- Reduced motion: wrap React islands in `<MotionConfig reducedMotion="user">`, stop `Marquee`, pause waving hand and ambient sakura drift, disable 3D flip rotation and `BorderBeam`, skip `Confetti`, keep `WordRotate` static, print `Terminal` lines immediately, and never request `coding-avatar.gif` (4.9 MB) when `prefers-reduced-motion: reduce` is active.
- Print view (`/resume/`, `/ja/resume/`, `/pt-br/resume/`): non-printing toolbar (`Back to portfolio`, localized `Language`, `Theme`, `Download / Print PDF`); `@media print` sets `@page { size: auto; margin: 10mm 11mm; }`, `#FFFFFF` background, `#111111` ink, dedicated Unicamp track line, `break-inside: avoid` for single-page fit.
