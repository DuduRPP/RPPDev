# Résumé introduction test specification

[Issue #18](https://github.com/DuduRPP/RPPDev/issues/18) · Requirements revision 2 · Test specification revision 2 · [Architecture revision 2](resume-subtitle-architecture.md)

| Criterion | Setup and action | Expected outcome | Owner |
| --- | --- | --- | --- |
| Localized title and About | Build and parse each locale route. Inspect the introduction in DOM order. | One name heading. The subtitle immediately follows the heading in their shared title block. About is a single paragraph immediately following the complete header. Both strings match the approved copy for the locale. Existing section and experience assertions pass. | `client/tests/resume-locales.test.mjs` |
| Responsive title and full-width About | Open each locale at 320 and 1280 CSS px in light and dark. Select the theme using the existing appearance control. | The subtitle sits directly below and left-aligns with the name. About starts below the full header and matches the résumé content area's left and right edges within 1 CSS px. Text wraps without overlap, clipping or horizontal page overflow. At 320px the avatar sits above the title block, and at 1280px it sits beside it. | `client/tests/browser/introduction.spec.ts` |
| Header breakpoint edges | Open each locale at 575, 576, 767 and 768 CSS px. Inspect both themes while resizing. | The title and subtitle move together and fit the available area. The avatar follows its existing 36rem arrangement and 48rem size breakpoints. About remains below the whole header and fills the available width. | Browser visual pass |
| Avatar actions and geometry | In each locale, start with motion enabled at 320 and 1280 CSS px in light and dark. Tab to the pause icon, press Enter to pause, then Space to resume. | Native button exposes the correct localized action name and shows the matching icon with no visible text. Focus stays on the button with a visible outline. Button is 44 × 44 CSS px and centered beneath the image. At the same viewport and theme, compare image, button and name coordinates before and after toggling and across locales, within 1 CSS px. | Browser introduction matrix and avatar suite |
| Motion preferences and fallback | Run the existing reduced-motion, no-JavaScript and GIF error scenarios. | Existing poster and GIF behavior passes. When shown, the button exposes the action and icon matching the poster or playing state. | Existing static and avatar browser checks |
| Justified prose | In the same narrow and wide matrix, inspect About, Projects, Skills and Experience and Education detail bullets. Check headings, role labels, subtitle, links and controls. | Prose is justified and its last line aligns naturally. Typography and measures remain consistent with the architecture. Other named elements retain natural alignment. Verify no clipped words, horizontal overflow or conspicuous word gaps, and inspect Japanese spacing and line breaks. | Browser introduction matrix and recorded visual pass |

## Test-first sequence

1. Add localized accessible-action, icon, focus and geometry assertions against the existing implementation. The visible text and label-dependent width should fail the new assertions. Implement the icon button and rerun all motion and introduction tests.
2. Add justification and natural alignment assertions against the existing layout. Expect the prose alignment checks to fail. Apply the scoped typography change and rerun the matrix. Inspect actual line spacing at narrow and wide sizes and in both themes.

## Verification

- Use the existing Astro preview and Chromium Playwright configuration. Load the real locale routes and local avatar assets. Each browser case starts in a fresh context. Exercise both playback states in the layout matrix. Use reduced motion for specific preference and fallback cases.
- Run `npm ci`, `npm run build`, `npm test`, and `npm run test:e2e` from `client/`. Install Playwright Chromium if needed. The existing Client verification workflow runs all four commands on the PR. Use the verified PR head for CI and independent review.
- Use the installed Impeccable polish, Web Design Guidelines, and Webapp Testing passes on the preview. Record the findings and fixes for each named pass at the exact head. Record focus visibility and geometry before and after toggling. Inspect justification in all three locales and both themes at narrow and wide widths. Capture narrow and wide screenshots that together show both icons. Record viewport, locale, theme, playback action, browser results and tested commit.
