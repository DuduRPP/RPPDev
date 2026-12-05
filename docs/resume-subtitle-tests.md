# Résumé introduction test specification

[Issue #18](https://github.com/DuduRPP/RPPDev/issues/18) · Requirements revision 1 · Test specification revision 1 · [Architecture revision 1](resume-subtitle-architecture.md)

| Criterion | Setup and action | Expected outcome | Owner |
| --- | --- | --- | --- |
| Localized title and About | Build and parse each locale route. Inspect the introduction in DOM order. | One name heading. The subtitle immediately follows the heading in their shared title block. About is a single paragraph immediately following the complete header. Both strings match the approved copy for the locale. Existing section and experience assertions pass. | `client/tests/resume-locales.test.mjs` |
| Responsive title and full-width About | Open each locale at 320 and 1280 CSS px in light and dark. Select the theme using the existing appearance control. | The subtitle sits directly below and left-aligns with the name. About starts below the full header and matches the résumé content area's left and right edges within 1 CSS px. Text wraps without overlap, clipping or horizontal page overflow. At 320px the avatar sits above the title block, and at 1280px it sits beside it. | `client/tests/browser/introduction.spec.ts` |
| Header breakpoint edges | Open each locale at 575, 576, 767 and 768 CSS px. Inspect both themes while resizing. | The title and subtitle move together and fit the available area. The avatar follows its existing 36rem arrangement and 48rem size breakpoints. About remains below the whole header and fills the available width. | Browser visual pass |
| Avatar and motion | Run the existing browser checks and inspect keyboard focus and the avatar toggle on the changed header. | Existing animated and paused behavior, reduced-motion poster, and existing fallback checks pass. Changing avatar state leaves the title order and layout intact. | `client/tests/browser/avatar-and-badges.spec.ts` and browser visual pass |

## Test-first sequence

1. Update the existing localized HTML fixtures and assertions, using the built pages. Expect the missing subtitle and old About copy to fail. Add the locale data and markup, rebuild, and verify all locale assertions pass.
2. Add the 12-case Playwright layout matrix against the preview. Expect the existing 65ch cap to fail the wide About width check. Apply the introduction styles and rerun the matrix, including the narrow layout and the existing motion suite.

## Verification

- Use the existing Astro preview and Chromium Playwright configuration. Load the real locale routes and local avatar assets. Each browser case starts in a fresh context. The layout matrix can use reduced motion for a stable poster. Existing motion coverage exercises animated states separately.
- Run `npm ci`, `npm run build`, `npm test`, and `npm run test:e2e` from `client/`. Install Playwright Chromium if needed. The existing Client verification workflow runs all four commands on the PR. Use the verified PR head for CI and independent review.
- Use the installed Impeccable polish, Web Design Guidelines, and Webapp Testing passes on the preview. Check reading order, wrapping, subtitle contrast, theme rendering, toggle focus and width alignment. Capture representative narrow and wide screenshots and record the viewport, locale, theme, browser results and tested commit.
