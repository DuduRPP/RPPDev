# Cloud Resume test specification

Test specification revision 1. Requirements revision 1. [Issue #1](https://github.com/DuduRPP/RPPDev/issues/1) · [Architecture revision 1](cloud-resume-architecture.md)

| Criterion | Setup and action | Expected result | Owner and verification |
| --- | --- | --- | --- |
| AC-1 | Build, then inspect `dist/index.html` and `dist/ja/index.html`. Load each with JavaScript disabled and follow the alternate language link in both directions. | Correct `lang`, localized title and copy, six sections in order, and exactly the selected external profile destinations. Both links work. The page stays readable in dark mode. | `ResumePage` and both routes. Build-output checks in `client/tests/resume.test.mjs` and exploratory browser checks. |
| AC-2 | Open a clean storage context, then use Tab and arrow keys or Space to select Light. Reload, follow the Japanese link, select Dark, and return to English. | Dark starts selected in both locales for a fresh context. Each choice updates the visible palette and selection immediately and survives reload and language changes. The group label and choices match the locale. | `ThemeControl` and layout initializer. Browser. |
| AC-2 | Seed an unsupported preference and reload. In a separate browser context, inject a throwing storage read before page scripts and exercise the theme control. Repeat with reads allowed and writes throwing. | Invalid or unreadable state starts dark. A failed read or write causes no uncaught error. With writes blocked, the visible palette and checked state still follow the user's choice for the current page. | Theme controller and layout initializer. Browser fault injection. |
| AC-3 | Inspect both languages and themes at 320px, 390px, and 1440px wide. Tab through language, theme, and profile controls and zoom at 200% on desktop. | Sections and controls remain readable in document order. Labels wrap, the viewport has no horizontal overflow, and focus remains visible. Text and focus meet the contrast target of 4.5:1 for normal text and 3:1 for focus. | `ResumePage` and global CSS. Browser and contrast measurement. |
| AC-4 | Build in a clean checkout without private notes. Review the tracked diff and generated files against the approved copy and check source imports and external destinations. | Clean build succeeds with approved bilingual content. No raw notes, references to private files in build inputs, or internal project details appear in tracked files or output. | Curated content module and build. Clean checkout and manual copy audit. |

## Boundaries and fixtures

- Check the actual build output for both routes. The browser covers cross-document navigation, keyboard behavior, and localStorage integration. Limit fault injection to the browser's storage interface.
- Use clean browser contexts for default and unavailable storage, and reuse a single origin for persistence scenarios. Use approved content for private verification and sample content for any screenshot published before approval.

## Test-first sequence

1. Add build-output assertions for both routes and their public structure. The starter should fail on the missing Japanese entry and résumé sections. Run `npm run build` then `npm test` when the approved layout is in place.
2. Try the theme scenarios against the static layout. Expect theme selection and persistence to be unavailable before wiring the control. Repeat with both storage fault modes after implementation and verify phone and desktop layouts.
3. Inspect the diff and build outputs, repeat checks in a clean checkout, and record real browser evidence and CI for the proposed head.

## Verification and CI

From `client/` with compatible Node and npm, run `npm ci`, `npm run build`, and `npm test` for the proposed static output checks. Follow [client development instructions](../client/AGENTS.md) for browser sessions using `npm run astro -- dev --background`. Verify the production HTML with a static preview and record browser engine, viewport, and result. Review the two generated entry points alongside the exact approved copy.

Add a minimal app workflow under `.github/workflows/` with a stable client verification job on PRs and main pushes. Use a Node release that meets the client engine and the lockfile under `client/`. Run install, build, and output tests in that order. Check the PR's current head or its GitHub merge commit before handoff. [CI guide](ci.md)
