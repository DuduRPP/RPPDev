# Résumé UI/UX guide

Proposed revision 2 for the [résumé redesign](features/cloud-resume/architecture.md). The [sample résumé](../client/assets/resume-sample.png) shows the existing serif alias, readable measure and aligned editorial rows.

| Element | Choice | Owner |
| --- | --- | --- |
| Typography | Georgia for the alias with system serif fallback. System sans for body and controls with Hiragino Sans, Yu Gothic and Meiryo fallbacks. Body 1rem at 1.65 line height. Section headings 1.125rem, semibold. Alias 2.5rem to 4rem. | `client/src/styles/global.css` |
| Light, default | Surface `#F8F8F4`, text `#18262C`, secondary `#45565D`, links and focus `#12625C`, dividers `#A4B1B5`. | `client/src/styles/global.css` |
| Dark | Surface `#172128`, text `#F3F1EA`, secondary `#BFCAD0`, links and focus `#9BD8D3`, dividers `#50616B`. | `client/src/styles/global.css` |
| Layout | Left-align text in a centered container up to 58rem with 1rem to 2.5rem gutters. From 48rem use a 12rem label column, 1.5rem column gap and prose up to 65ch. Below that breakpoint stack labels and content with a 0.5rem gap. | `client/src/styles/global.css` |
| Imagery | Display the 64px square avatar beside the alias and 48px square badges in a wrapping list. Reserve dimensions and keep names in HTML. | `client/src/components/ResumeContent.astro` |
| Controls | Use a globe with the current native language name and a sun/moon theme button. Keep hit areas at least 44px high and wide. Render the language list in flow below its trigger. | `client/src/components/LanguageControl.astro` and `client/src/components/ThemeControl.astro` |

Keep the alias as the largest text. Use a fine rule and whitespace to separate rows. Underline links and use a 2px focus outline with a 3px offset. Allow controls and credential names to wrap. Show the current language with text as well as emphasis. The theme button changes immediately and exposes its state through `aria-pressed`. Keep the disclosure and theme transitions instant.

## Structured résumé entries

Proposed for [résumé profile architecture revision 1](features/resume-profile/architecture.md).

- Keep the display name at the existing 2.5rem to 4rem Georgia scale. Let longer names wrap at spaces. Keep the avatar at 64px and reserve its dimensions.
- Put organization names in semibold 1rem headings. Use the existing body measure and secondary color for the role or program and details. Leave 1rem between entries. Keep the section rule as the main divider.
- Render organization names as text. When using an approved logo, preserve its aspect ratio, brand clear space and official colors. Remove the image and its space when unavailable. Use the existing 48rem label-column breakpoint and allow entry headers to wrap.

## Résumé introduction

Added for [résumé introduction architecture revision 1](features/resume-subtitle/architecture.md).

- Group the display name and a `1rem` system-sans subtitle in `var(--secondary)` with `0.25rem` top spacing inside `.introduction-title`, allowing the title block to shrink and wrap naturally beside the avatar at `36rem` and above.
- Remove the `65ch` measure cap only on `.introduction-about` so the introduction paragraph aligns with the full résumé content width below `.introduction-header`.
- Center a `44 × 44 CSS px` (`2.75rem`) native icon button (`.avatar-toggle`) below the avatar with `16 CSS px` (`1rem`) decorative inline play/pause icons and a changing localized `aria-label` (no `aria-pressed` or visible text).
- Justify prose in `.introduction-about`, `.resume-row-content > p`, and `.entry-details li` with `hyphens: auto` for English and pt-BR at `30rem` and above (aligning to `start` below `30rem`), and keep native Japanese justification at all widths. Keep natural alignment for headings, subtitle, role labels, standalone links, badge text, and controls.
