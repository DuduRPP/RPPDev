# Résumé positioning test specification

Issue #16 · Requirements revision 3 · Test revision 3 · Approved (https://github.com/DuduRPP/RPPDev/issues/16#issuecomment-7420595000)

| Criterion | Entry point and setup | Action and expected result |
| --- | --- | --- |
| AC-1 · Default GIF | Chromium with motion allowed, clean browser context | Visit a résumé route. The avatar starts with a poster and then renders the local GIF. Its bytes match the verified source, intrinsic dimensions are 410 × 338, and the animation is visibly active. Record the actual asset transfer cost. |
| AC-1 · Reduced motion | Chromium with reduced motion before navigation | Visit every route. The poster renders with the same aspect ratio and no GIF request. Switch the media preference on a loaded page and verify the poster replaces the animation. |
| AC-1 · Pause and failure | Motion allowed, then a separate run with the GIF request aborted | Use keyboard to pause and resume. Verify localized button text, focus, stable image geometry and restart behavior. In the aborted run the poster remains visible. With scripting disabled, verify the poster and static locale links. |
| AC-2 · Positioning | Built HTML for all three locale paths | Compare rendered introduction, metadata and Projects to the exact approved wording. Confirm Brazil is the stated location and the SiDi title still identifies the internship. |
| AC-3 · Entry attribution | Built HTML and independent copy review | Check one SiDi entry with three Samsung contributions and one Unicamp entry with the track and credential. Verify the figure refers to application users, internship and graduation dates align with the private source, and the firmware contribution is described as documentation and technical support. |
| AC-3 · Organization headings | Built HTML and Chromium on every locale route | Check both localized organization headings and their entries in the shared layout. Verify heading and role or program legibility in both themes and check that the text uses the full header width. |
| AC-4 · Routes and controls | English, Brazilian Portuguese and Japanese routes with distinct browser language preferences | Load and reload each link, switch language by keyboard and use browser back. Verify the explicit URL selects the copy, document language and metadata. Toggle both themes and verify persistence after navigation and reload. |
| AC-1/3/4 · Responsive rendering | Each locale at 320, 390 and 1280 CSS px, both themes | Inspect the name wrap, avatar silhouette and alignment, keys and glyphs, list wrapping and focus. Check 200% zoom and the 36rem and 48rem transitions. Verify zero horizontal overflow and no clipping. Save representative phone and desktop captures at the tested head. |
| AC-4 · Static build boundary | Clean client build | Inspect the output inventory and generated pages. Confirm the intended public files and approved catalog are the inputs and the raw private folder, contacts, internal artifacts and draft copy are absent. |
| AC-5 · Badge backdrop and issuer links | Chromium on each locale route in light and dark themes, at the existing 48 CSS px badge size | Scroll to Certifications and wait for both PNGs to load. Assert each image decodes at 600 × 600, the computed badge background is transparent, and the link targets match the existing Credly URLs. Inspect both edges and transparent corners against each theme surface. Verify the artwork and adjacent credential labels remain legible. Compare the badge PNG hashes to the verified base. |

## Test-first slices

1. Extend `client/tests/resume-locales.test.mjs` for exact changed copy, shared name, titles and item structure in all locales. Expect content assertions to fail on the base. Integrate the approved catalog.
2. Extend `client/tests/resume.test.mjs` and the Playwright suite under `client/tests/browser/` for the avatar contract and motion scenarios. Expect the GIF selection, poster dimensions and pause checks to fail on the base. Integrate the avatar and image assets.
3. Verify the shared entry structure and text-only headings in built HTML and Chromium. Reuse the existing control regressions.
4. Add the AC-5 Chromium regression in `client/tests/browser/`. Expect the computed-background assertion to fail on the base with rgb(255, 255, 255). Remove the fill and rerun in both themes. Capture the badges at their displayed size for visual review.
5. Run the preview audit and screenshot pass. Verify the GIF over several frames and compare the still and moving compositions in both themes. Check the reduced-motion request log on a fresh context.

## Commands and merge evidence

Run `npm ci`, `npm run build`, `npm test` and `npm run test:e2e` from `client/`. Install Chromium if needed using the command in `.github/workflows/client.yml`. Existing client CI covers the build, HTML and Chromium suites. Record browser observations and checks for the proposed head. Require successful CI and a fresh independent review before marking the PR ready.
