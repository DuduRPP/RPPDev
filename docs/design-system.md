# RPPDev UI/UX design guide

Proposed revision 6 for [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27), the [portfolio redesign architecture](features/portfolio-redesign/architecture.md) (rev 4), and [Issue #31](https://github.com/DuduRPP/RPPDev/issues/31) refinements. Incorporates maintainer Revision 5 feedback on top of confirmed decisions (`Option A` typography, `H1` open shoji Hero, and `M1` full-width GitHub heatmap + terminal) plus Issue #31 updates: calmer two-tone editorial color restraint (sumi ink + single vermilion accent), static localized Hero role subtitles, an enlarged image-focused 2-card swipe/shuffle portrait deck, a minimalist popping downward arrow scroll cue, authentic official social brand SVGs, animated Japanese SVG motifs (`Seigaiha`, falling `Sakura`, and `Asanoha` lattice), airy full-parity mobile light and dark layouts (`390px`), a Magic UI `dotted-map` relocation map placed last inside `Contact`, `Software Engineer (C++ / C#)` paired with a subtle `Intern` pill and programmatic tenure duration (`1 yr 2 mos`), and a sharper development-only printable `Resume` summary.

Approved visual tokens await implementation in `client/src/styles/global.css` and `client/components.json`.

## Visual direction and references

The portfolio pairs Japanese architectural restraint with expressive editorial typography inside a centered `840px` shoji column framed by `1px` vertical hairlines (`220px` left rail, `840px` main lane, `220px` right rail at `1280px`). Light mode is the default, anchored in warm Himeji lime plaster (`#F7F5F0`), sumi ink (`#161B22`), and deep shu-iro cinnabar vermilion (`#B82E1C`). Dark mode shifts to Tokyo twilight slate-indigo (`#0E1520`), snow white text (`#F1F4F8`), and luminous vermilion (`#F26449` / `#F78871` text tint).

Color discipline stays strictly two-tone across prose, experience sub-cards, and project tags: bold sumi ink (`--text-primary`) for primary emphasis, one signature vermilion accent (`--accent` / `--accent-text-dark`) reserved for high-signal metrics (`>100,000 MAU`, target dates, active states, primary CTAs), and neutral hairline borders (`--border-default`). Earlier multi-color violet, jade, blue, and amber text highlights are retired. Multi-color fidelity lives strictly inside authentic official brand logos (Devicon / Simple Icons tech badges, LinkedIn badge, AWS Credly badges, and inline SVG country flags).

Japanese atmosphere is built strictly from inline SVG and optional maintainer-authorized `GPT Sol Max` animated vector loops (zero stock photography, preserving AC-3), tuned in rev 6 for crisp visibility in both light and dark modes:

- **`Seigaiha` (青海波) waves & lake water-drop ripples** (`data-motif="seigaiha"`, `data-motif="water-ripples"`): calm static wave arches behind the upper-right Hero corner (`opacity: 0.34` light, `0.32` dark), paired with `HeroWaterRipples.tsx` (`client:load`, `aria-hidden="true"`, `pointer-events-none`) spawning up to 3 concurrent drops every ~`1.8–3.2s` at random Hero `(x, y)` coordinates (`3` staggered concentric GPU-scaled rings at `0 / 420 / 840ms` with stepped peak opacity `0.62` / `0.48` / `0.32` fading out over `3.2s`).
- **Wind-blown diagonal `Sakura` (桜) petals** (`data-motif="sakura"`): sparse `2` petals per desktop outer rail (`4` total, `>=1080px`, `max-height: 480px`) staggered over `24s` cycles so ~`1–2` drift diagonally (`translate3d` at ~`35°`) at once with gentle tumble/fade, plus `2` staggered diagonal mobile Hero corner petals (`#F2C2CB` fill / `#D99AA7` stroke at `--sakura-opacity: 0.78` light; `#E6A2B0` / `#F2C2CB` at `0.63` dark).
- **`Asanoha` (麻の葉) hemp-leaf lattice** (`data-motif="asanoha"`): subtle 6-leaf geometric lattice panels along outer desktop rails (`width: min(42%, 96px); height: 136px`), the lower-left Hero edge (`46x110px`), and section header top-right corners (`main > section:not(#hero)::before`), combining slow GPU diagonal drift (`translate3d`) with breathing opacity (`0.30–0.58` light, `0.34–0.62` dark) and a soft shimmer gradient while keeping headings, section numbers, and prose unobstructed.
- **Vertical ghost Kanji (`設計・開発`)**: along the left outer viewport rail (`opacity: 0.16` light, `opacity: 0.17` dark).
- **Section Kanji companions**: quiet ruby companions beside headings (`経歴`, `制作`, `活動`, `連絡`, `記事`).
- **Carved `kaku-in` monogram seal (`ER`)**: square vermilion stamp in top nav, footer, and printable Resume header.
- **Bilingual portrait caption**: `エドアルド · 22.9°S · Campinas, BR` centered under the stacked Hero portrait card.

### Reference traits

| Reference | Source | Adopted trait |
| --- | --- | --- |
| `tedawf.com.png` | `https://tedawf.com/` | Friendly `Hi, I'm` + waving hand greeting, asymmetric desktop hero, slightly tilted two-card layered portrait frame, plain `Resume` action + socials, and `Experience \| Education` tabbed card. |
| `mirayavandiepen.com.png` | `https://www.mirayavandiepen.com/` | Airy light-mode ground, calm editorial `About` card rhythm, and crisp project framing (toned down to disciplined two-tone ink + vermilion emphasis). |
| `bencodes.de.png` | `https://bencodes.de/` | Faint full-height vertical hairline rail cues framing the central lane. |
| `hollowww.dev.png` | `https://hollowww.dev/` | Visual restraint and explicit reduced-motion handling. |
| `rafaelamaral.dev.png` | `https://rafaelamaral.dev/` | Sticky header rhythm and segmented `Experience \| Education` tab trigger bar. |
| `thegr8binil.me.png` | `https://www.thegr8binil.me/` | Floating desktop social dock adapted to the open `220px` right outer rail at `>=1080px` with bottom pill fallback at `768px` to `1079px`. |
| `sahilverma.dev.png`, `natsha.me.png`, `prasoon-mahawar.dev.png` | Public URLs in Issue #27 | Negative references. Avoid broken images, missing regional emoji glyph boxes, floating stickers, and low-contrast buttons. |
| `client/inspirations/vibes/*` (9 photos) | Local gitignored folder | Color mood only. Himeji lime plaster (`#F7F5F0`), kawara roof tile ink (`#161B22`), Daigo-ji and Chureito vermilion lacquer (`#B82E1C`), Tokyo twilight slate-indigo (`#0E1520`), Mt. Fuji snow (`#F1F4F8`), and Tokyo Tower glow (`#F26449`). Zero stock photos appear in the UI. |

### Paper prototype artboards

Paper file: `RPPDev` (`https://app.paper.design/file/01M93DE0MYH8ZJCVRJTZMPJRQX/p-1-0`). An offline archive of all 8 artboard renders, layer trees, portable JSX exports, tokens, and canvas metadata is stored in [docs/features/portfolio-redesign/paper/README.md](features/portfolio-redesign/paper/README.md) for agents working when Paper MCP is unavailable.

- **Prior pre-implementation recruiter reviews**: Rev 2 cleared at `9.53 / 10` (`13 / 13` guardrails). Rev 3 Round 3 scored `9.17 / 10`; Rev 3b Round 4 cleared at `9.57 / 10`. Rev 4 Round 5 cleared at `9.57 / 10` (`Hireability 9.4`, `Aesthetic 9.6`, `Creativity 9.7`).
- **Revision 5 comparative pre-implementation review (Round 6 and Round 6b)**: Cold independent comparative review against the local reference portfolios (`tedawf.com`, `mirayavandiepen.com`, `bencodes.de`, `hollowww.dev`, `rafaelamaral.dev`, `thegr8binil.me`, `sahilverma.dev`) initially scored `9.33 / 10` (`11 / 15` guardrails) and flagged five Paper defects (shrunken `2-3px` in-map mobile pin labels, `27px` `Details ->` offset on `desktop-light`, `44` vs `53` cached heatmap columns, omitted dark-mode skill group and section headings, and a stray green dot on mobile dark `Visits`). After fixing all five defects plus the printable Resume `2027.` summary widow, Round 6b cleared the `9.5` target at **`9.57 / 10`** (`Hireability 9.6`, `Aesthetic 9.5`, `Creativity 9.6`, `15 / 15` guardrails passing, zero blocking findings).

| Artboard name | Viewport and mode | Paper node ID | Status |
| --- | --- | --- | --- |
| `portfolio-redesign / design-system-board` | 1920px wide foundational board (4 live font pairings A to D, WCAG contrast matrix, Japanese SVG motifs, type scale, shoji grid, base components, system map) | `254-0` | Verified in Paper |
| `portfolio-redesign / rev4-options-board` | 1920px wide options comparison board (`H1`/`H2`, `G1`/`G2`/`G3`, `M1`/`M2`, 25 real official tech-stack SVG icons, optional `GPT Sol Max` carve-out) | `47F-0` | Verified in Paper |
| `portfolio-redesign / desktop-light` | 1280px wide, light default, calm two-tone restraint, boosted Japanese motifs, `Scroll to explore` cue, official social SVGs, `Software Engineer (C++ / C#)` + `Intern` + `1 yr 2 mos`, 3 SiDi projects, 53-week GitHub heatmap + 4-row terminal (`shamu -`), `DottedMap` last in Contact | `1-0` | Verified in Paper (rev 5) |
| `portfolio-redesign / desktop-dark` | 1280px wide, dark twilight, `0%` initial scroll progress, live `1,248` counter, Avatar side active, boosted dark Japanese motifs, dark-variant official SVGs, 53-week dark heatmap + terminal, dark `DottedMap` last in Contact | `CY-0` | Verified in Paper (rev 5) |
| `portfolio-redesign / mobile-light` | 390px wide, airy full-parity light layout (`Scroll to explore`, stacked `162x196` portrait flip card, all sections matching desktop order, `64x64` AWS badges, full inline SVG flags, `DottedMap` last in Contact, `Top` footer, no floating dock) | `PK-0` | Verified in Paper (rev 5) |
| `portfolio-redesign / mobile-dark` | 390px wide, airy full-parity dark twin matching `mobile-light` section order (`5056px` vs `5054px`), Avatar side active + pause button, 8-ray sun icon, dark official SVGs, dark `DottedMap` last in Contact, no floating dock | `PL-0` | Verified in Paper (rev 5) |
| `portfolio-redesign / resume-print` | 920px printable one-page Resume sheet (`/resume/`), restored `Theme` toggle in non-printing toolbar, concise dev-only `SUMMARY`, `Software Engineer (C++ / C#) · Intern` + `Oct 2025 - Present (1 yr 2 mos)`, both live and repo URLs for `RPPDev`, `MongoDB` in skills | `PM-0` | Verified in Paper (rev 5) |
| `portfolio-redesign / states-and-ja` | 1280px modals and states (single-line header, non-wrapping tech line in `ProjectDetailModal`, honest `Print / Save PDF` primary CTA in `ResumeModal` when no PDF is uploaded, `Education` tab, `/ja/` and `/pt-br/` with masculine `no SiDi` and localized tenure) | `PN-0` | Verified in Paper (rev 5) |

## Confirmed typography (Option A)

Maintainer confirmed **Option A** (`Shippori Mincho B1` + `Plus Jakarta Sans` / `Zen Kaku Gothic New` + `JetBrains Mono`).

| Role | Family | Weight | Desktop size / line-height | Mobile size / line-height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Greeting (`Hi, I'm`) | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 600 | `18px` / `26px` | `15px` / `22px` | `-0.01em` |
| Display (`h1`) | `Shippori Mincho B1` | 700 | `54px` / `56px` | `36px` / `38px` | `-0.025em` |
| Katakana companion (`/ja/`) | `Zen Kaku Gothic New` | 600 | `15px` / `22px` | `14px` / `20px` | `0.04em` |
| Subtitle (role) | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 600, 700 | `16px` / `24px` | `13px` / `19px` | `-0.01em` |
| Section heading (`h2`) | `Shippori Mincho B1` | 700 | `26px` / `32px` | `23px` / `29px` | `-0.015em` |
| Section Kanji companion | `Shippori Mincho B1` | 500 | `14px` / `20px` | `13px` / `18px` | `0.04em` |
| Featured card heading (`h3`) | `Shippori Mincho B1` | 700 | `19px` / `25px` | `18px` / `24px` | `-0.01em` |
| Sub-project / entry heading | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 700 | `13.5px` to `16px` / `20px` to `22px` | `13.5px` to `15.5px` / `19px` to `22px` | `-0.01em` |
| Body prose | `Plus Jakarta Sans`, `Zen Kaku Gothic New` | 400 | `14.5px` to `15.5px` / `24px` to `25px` | `13.5px` to `14.5px` / `21px` to `23px` | `0em` |
| Technical metadata | `JetBrains Mono` | 400, 500, 600 | `10px` to `12px` / `15px` to `18px` | `9.5px` to `10.5px` / `14px` to `16px` | `0.01em` |

Fallback stacks:

- Display: `"Shippori Mincho B1", "Hiragino Mincho ProN", "Yu Mincho", Georgia, serif`
- Sans: `"Plus Jakarta Sans", "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", "Meiryo", system-ui, sans-serif`
- Mono: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

Apply `font-variant-numeric: tabular-nums` on visitor counts, tenure durations, contribution totals, dates, rankings, and project coordinates. Use plain `"Resume"` (no accent marks) across English UI text.

## Semantic color tokens and contrast

| Semantic token | Light (`:root`, default) | Dark (`[data-theme="dark"]`) | Usage |
| --- | --- | --- | --- |
| `--bg-canvas` | `#F7F5F0` | `#0E1520` | Page background |
| `--bg-card` | `#FDFCFA` | `#151E2C` | Raised cards, narrative box, tabbed card, Bento cards, GitHub card, map card, modals, dock |
| `--bg-subtle` | `#EFECE5` | `#1C2738` | Tab track, marquee track, schematic plates, recessed pills, neutral `Intern` pill |
| `--border-grid` | `#E2DDD3` | `#1F2B3D` | Full-height vertical shoji hairlines and subtle section rules |
| `--border-default` | `#D0C9BC` | `#2C3A50` | Card borders, uniform skill chips, neutral project tags, `Scroll to explore` pill |
| `--border-strong` | `#888175` | `#566A87` | Hover borders, project 02 neutral left bar, dashed placeholder project cards |
| `--text-primary` | `#161B22` | `#F1F4F8` | Primary headings and bold editorial emphasis (`15.88:1` light / `16.60:1` dark) |
| `--text-secondary` | `#464E5A` | `#B8C3D1` | Body prose and secondary text (`7.72:1` light / `10.26:1` dark) |
| `--text-muted` | `#555D6A` | `#96A4B8` | Metadata, dates, labels (`6.10:1` light / `7.24:1` dark) |
| `--accent` | `#B82E1C` | `#F26449` | Links, active indicators, focus outline, scroll progress, vermilion highlighter, map geodesic arcs and pins |
| `--accent-text-dark` | `#B82E1C` | `#F78871` | High-contrast text inside dark tinted pills (`Blog Soon`, `Software & AI Engineer`, `>100,000 MAU`, tenure pill) |
| `--accent-solid` | `#B82E1C` | `#C4341E` | Filled `Resume` button, `Copy email`, carved `ER` hanko seal |
| `--accent-solid-hover` | `#992415` | `#D94028` | Primary button hover fill |
| `--accent-subtle` | `#F9EAE7` | `#2B1B1D` | Award wash, `Blog` pill, role pill, tenure badge, copied confirmation, diagram focus node |
| `--accent-border` | `#E6BEB6` | `#66312A` | Tinted pill borders |
| `--color-sakura` | `#F2C2CB` | `#E6A2B0` | Decorative ambient SVG sakura petals (`aria-hidden`) |
| `--color-motif-stroke` | `#B89B8B` | `#566A87` | Higher-contrast `Seigaiha` wave stroke (`aria-hidden`) |
| `--color-map-dot` | `#CEC7B9` | `#2E3E56` | Inactive continent matrix dots inside `RelocationMap` |
| `--color-confetti-gold` | `#C9973E` | `#C9973E` | Subtle copy-email confetti accent only (not used on body prose) |
| `--heatmap-0` to `--heatmap-4` | `#EAE5DC`, `#F4CAC2`, `#E28B7B`, `#C84B36`, `#992415` | `#1C2738`, `#3D2124`, `#702C25`, `#BC3F2B`, `#F26449` | Real `DuduRPP` GitHub contribution heatmap scale |

## Confirmed design choices

All multi-option choices from `rev4-options-board` are locked in by maintainer selection:

- **Typography**: **Option A** (`Shippori Mincho B1` + `Plus Jakarta Sans` / `Zen Kaku Gothic New` + `JetBrains Mono`).
- **Hero treatment**: **H1** open shoji canvas, `Hi, I'm` + `waving-hand.svg`, `54px` desktop (`35px` mobile) `Shippori Mincho B1`, static localized role subtitle (`Software & AI Engineer - Backend & Systems` / `ソフトウェア・AIエンジニア - バックエンド・システム` / `Engenheiro de Software e IA - Backend e Sistemas`), restrained `Highlighter` results line (`>100,000 MAU` underlined in vermilion), `2x AWS Certified` + `JLPT N1` pills only, plain `Resume` button opening `ResumeModal`, official brand socials, enlarged `280x340` desktop (`224x276` mobile) stacked 2-card portrait deck, and minimalist popping downward arrow cue (`data-scroll-cue`, `44x44` hit target, anchored to `#about`) directly below the Hero without extra dividing rules.
- **Photo / GIF switcher**: **2-card swipe/shuffle deck** (`PortraitFlipCard.tsx`): two full-bleed cards stacked at a subtle rear offset (`x: +-13px, y: 8px, rotate: +-4.5deg, scale: 0.96`), Magic UI `BorderBeam` rim on hover; click, pointer/touch swipe (`>=40px`), or `Enter`/`Space` slides the top card laterally and tucks it cleanly behind the second card; floating circular icon-only `44x44` Pause/Play sibling button (`[data-avatar-pause]`) outside `role="button"` when the animated GIF card is active; zero badge/hint text bars or dark dimmed rear backdrop. The transparent coding avatar (`coding-avatar.png` / `.gif`) renders with `object-contain` and bottom clearance padding (`pb-8 md:pb-6`) inside `.avatar-card-stage` (warm sunlit washi/Fuji-sky wash in light mode; twilight slate-indigo wash in dark mode, replacing hardcoded `#1C2430`) so the full avatar, Guaraná can, and Mt. Fuji/torii window stay uncropped.
- **Experience role header**: `Software Engineer (C++ / C#)` as the primary role heading paired with a subtle muted `Intern` pill (`--bg-subtle` fill, `--border-default` border) and a programmatic total tenure badge (`1 yr 2 mos` / `1年2か月` / `1 ano e 2 meses`, `tabular-nums`) computed from `Oct 2025`.
- **GitHub section**: **M1** full 53-week verified `DuduRPP` contribution heatmap (`318` contributions, snapshot date + private-work note) + Magic UI `Terminal` (`gh repo list DuduRPP --limit 4`, using `-` when GitHub reports `language: null` on `shamu`) + clickable recent public repo cards (`JapanTrip`, `StickerSmash`, `RustyDagger`) + `View all repos` CTA.
- **Contact relocation map**: Magic UI `dotted-map` (`svg-dotted-map`) card placed **last inside `Contact`**, highlighting **Campinas, Brazil** (base), **Europe** (`European passport`, open to relocate), and **Japan** (`JLPT N1`, open to relocate) connected by curved dashed vermilion arcs. Never label Europe as `EU`. At `<640px` mobile widths, hide floating in-map SVG callout text pills so labels never shrink to unreadable sizes; keep enlarged glowing pins and dashed arcs crisp and let the legend pills immediately below carry the readable labels. Use vermilion tint on the current base legend pill (`Campinas, BR`) and neutral borders on relocation targets (`Europe`, `Japan`) across both desktop and mobile.
- **Desktop dock**: Vertical floating pill pinned to right outer rail (`>=1080px`, zero overlap); auto-switches to bottom horizontal pill at `768px` to `1079px`; hidden `<768px` and in print.

## Authentic icons, flags, and imagery

- **Authentic official tech-stack SVGs (zero AI-drawn logos)**: Bundle original official SVGs from **Devicon**, **Simple Icons**, and **Iconify** directly under `client/public/images/tech/` (no runtime external CDN dependency, crisp at any DPR, zero monogram stubs). Include dark-safe variants (`aws-dark.svg`, `django-dark.svg`, `astro-dark.svg`, `claude-dark.svg`, `mcp-dark.svg`, `github-dark.svg`).
- **Authentic official social icons**: Replace any custom-drawn social paths with genuine official bundled SVGs: `linkedin.svg` (`devicon/linkedin`), `linkedin-dark.svg` (`skill-icons/linkedin`), `github-light.svg` / `github-dark.svg` (`simple-icons/github`), and `mail-light.svg` / `mail-dark.svg` (`lucide/mail` tinted to `--accent`).
- **Waving hand icon**: Local `fluent-emoji/waving-hand.svg` (`26x26` desktop, `20x20` mobile, `aria-hidden="true"`) with gentle CSS wave keyframes paused under `prefers-reduced-motion: reduce`.
- **Inline SVG language flags**: One shared set of 5 rounded-rect `21x14` (`rx="2.2"`) inline SVG flags (`BR`, `GB` with full diagonal saltires, `JP`, `ES`, `KR` with corner trigrams) preventing Windows Chromium monochrome regional-indicator boxes.
- **Official AWS Credly badges**: Display the local `600x600` transparent RGBA PNGs at **`80x80` CSS px on desktop** (`64x64` CSS px on mobile) with explicit integer `width` and `height`. Omit any visible `Credly issuer page` text; wrap each entire tile as an accessible external Credly verification link.
- **Skills styling**: Uniform solid chips (`1px solid --border-default`, `--bg-card` fill) across all three groups (`Systems & engineering`, `Backend, web & cloud`, `AI Engineering`). Include `MongoDB` in `Backend, web & cloud`. No dashed highlight border on `AI Engineering`.
- **Arrow semantics**: Use `->` for in-page actions (`Details ->`, `Preview slot ->`, `Full page ->`) and reserve external arrow icons strictly for links leaving the current site.
- **Optional `GPT Sol Max` motion asset carve-out**: Maintainer authorized optional orchestration of `GPT Sol Max` strictly to generate richer animated Japanese SVG motifs inside `client/public/images/motifs/` or `JapaneseBackdrop.astro` during implementation, always marked `aria-hidden="true"` and paused under `prefers-reduced-motion: reduce`.

## Magic UI component registry (`client/components.json`)

Base `shadcn/ui` components: `button`, `tabs`, `badge`, `tooltip`, `dialog` (`ProjectDetailModal` and `ResumeModal`), `separator`.

| Magic UI component | npm dependencies | Usage and reduced-motion behavior |
| --- | --- | --- |
| `animated-theme-toggler` | `lucide-react` | Sticky nav dark/light switch with View Transitions circular reveal (instant fallback when unsupported or reduced motion active). |
| `scroll-progress` | `motion` | Thin `2px` vermilion bar under sticky nav, starting at `0%` width at `y = 0` in both light and dark modes. |
| `highlighter` | `motion`, `rough-notation` | Restrained vermilion underline on `>100,000 MAU` in Hero; static crisp underline on reduced motion or no-JS. |
| `border-beam` | `motion` | Subtle traveling vermilion rim on `PortraitFlipCard` 2-card deck during hover; hidden on reduced motion. |
| `bento-grid` + `magic-card` | `lucide-react`, `motion` | Featured Projects grid (`Details ->` rows aligned horizontally via flex column `justify-between`) + dashed placeholder row with pointer border glow (disabled on touch and reduced motion). |
| `marquee` | None | Full-width CSS `mask-image` edge-faded ribbon of real official tech logos above grouped Skills; pauses on hover and stops on reduced motion. |
| `terminal` | None | Code-native interactive block inside `More on GitHub` displaying `gh repo list DuduRPP --limit 4`; prints all 4 rows statically on reduced motion and no-JS. |
| `dotted-map` | `svg-dotted-map` | World availability and relocation map placed last inside `Contact`, plotting Campinas (Brazil), Europe, and Japan with curved dashed vermilion arcs; zero external tile requests; static markers on reduced motion. |
| `dock` | `motion` | Responsive floating social rail (`GitHub`, `LinkedIn`, `Email`, `CV` opening Resume modal, `Blog`). Vertical right rail `>=1080px`, bottom pill `768px` to `1079px`, hidden `<768px` and in print. |
| `confetti` | `canvas-confetti`, `@types/canvas-confetti` | Subtle micro-burst (vermilion, kintsugi gold, sakura) on `Copy email` success; skipped on reduced motion. |
| `number-ticker` | `motion` | Live visitor counter animation; immediate digits on reduced motion. |
| `blur-fade` | `motion` | Subtle initial Hero entrance only when JS runs and reduced motion is off. |

## Spacing, breakpoints, and accessibility

- Content container: centered `max-width: 840px` (`52.5rem`), `36px` desktop inner gutters (`20px` mobile `360px` to `639px`, `16px` narrow `<360px`, `24px` `640px` to `767px`).
- Desktop Hero framing: `28px` top / `18px` bottom padding with the centered minimalist downward arrow cue (`data-scroll-cue`) so the `54px` display title, static role subtitle, `280x340` 2-card portrait deck, `2x AWS Certified` + `JLPT N1` pills, plain `Resume` button, scroll cue, AND the opening `About` heading sit cleanly inside `1280x800`.
- Mobile Hero and vertical rhythm (`390px`): single-column open layout with `20px` top / `12px` bottom Hero padding, full-width `35px` display `h1`, centered `224x276` 2-card portrait deck, full-width `46px` `Resume` button, 3-button official social row, centered popping downward arrow cue, and `36px` gaps between sections. Full DOM and section-order parity with desktop (`Hero`, `About`, `Experience | Education`, `Technical skills`, `Certifications`, `Languages`, `Projects` incl. `More on GitHub`, `Contact` with `RelocationMap` last, `Footer` with `Top` link).
- Hit targets: minimum `44x44 CSS px` interactive target area across nav, dock, portrait deck surface and floating pause button, tab triggers, modal close buttons, scroll cue, and CTA buttons.
- Reduced motion: wrap React islands in `<MotionConfig reducedMotion="user">`, stop `Marquee`, pause waving hand, scroll cue bob, diagonal `Sakura` petals, drifting `Asanoha` lattices, and keep `Seigaiha` still with zero `HeroWaterRipples` timers or ripple rings rendered, swap `PortraitFlipCard` cards flat without shuffle transforms or `BorderBeam`, skip `Confetti`, print `Terminal` lines immediately, disable map pulse animations, and never request `coding-avatar.gif` (4.9 MB) when `prefers-reduced-motion: reduce` is active.
- Print view (`/resume/`, `/ja/resume/`, `/pt-br/resume/`): non-printing toolbar (`Back to portfolio`, localized `Language`, `Theme`, `Print / Save PDF` or `Download PDF` when a PDF is present); `@media print` sets `@page { size: auto; margin: 10mm 11mm; }`, `#FFFFFF` background, `#111111` ink, concise dev-only `SUMMARY` (~32 words), dedicated Unicamp track line, and `break-inside: avoid` for single-page fit.
