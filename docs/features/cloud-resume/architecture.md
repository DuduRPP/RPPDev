# Résumé redesign architecture

Architecture revision 2 for [requirements revision 1](https://github.com/DuduRPP/RPPDev/issues/3). Review with [test specification revision 2](test-spec.md), the [exact public copy](../../resume-redesign-copy.md) and [UI/UX guide revision 2](../../design-system.md). Integration starts at `b03391216c47b74b2f5483627128af70924ca240`, which includes the preparation commits above merged PR #2.

## How a route becomes a résumé

```mermaid
flowchart TD
    accTitle: Rendering and navigating the résumé
    accDescr: Each static route selects copy and renders shared content and controls. Language links load another document. The theme button updates the document before trying browser storage.
    Routes["Static route · /, /ja/, /pt-br/"] -->|locale| Layout["Document · ResumePage"]
    Catalog["Data · resume.ts"] -->|locale table and copy| Layout
    Layout -->|localized content| Body["UI · ResumeContent"]
    Assets["Data · avatar and badge images"] --> Body
    Layout -->|current tag, choices, label| Language["UI · LanguageControl"]
    Language -->|ordinary link| Routes
    Layout -->|localized button name| Theme["UI · ThemeControl"]
    Theme -->|apply immediately to document| Root["State · html.dataset.theme"]
    Theme -->|best-effort save| Storage[("Browser · resume-theme")]
    Storage -->|valid value at startup or history restore| Root
    Root -->|effective theme| Theme
    classDef entry fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    class Routes,Root entry
    class Layout,Body,Language,Theme ui
    class Catalog,Assets,Storage data
```

| Boundary | Code | Contract |
| --- | --- | --- |
| Static entries | `client/src/pages/index.astro`, `ja/index.astro`, proposed `pt-br/index.astro` under the same directory | Pass only a locale to the existing `ResumePage`. Root always serves English. Unsupported routes take the host's normal 404 path. |
| Locale catalog | [resume.ts](../../../client/src/content/resume.ts) | Keep exports `alias`, `languages`, `profiles`, `resumeContent` and `Locale`. Derive `Locale` from the three readonly `{ locale, path, label }` records. Keep existing copy fields and the four ordered `{heading, body}` entries. Add required `description`, `currentLanguage`, `darkMode`, `certifications` (heading) and `issuerInformation` strings. Keep existing appearance labels through integration if baseline consumers still use them. |
| Shared document | [ResumePage.astro](../../../client/src/layouts/ResumePage.astro) | Resolve copy once by locale. Render UTF-8, root `lang`, title, description and existing favicon. Keep the early theme read in the head. Place language control before theme control, then render the shared content. |
| Content | Proposed `client/src/components/ResumeContent.astro` | Receive `locale: Locale` and read the catalog directly. Render one `main`, alias as sole H1, labeled introduction and five top-level editorial rows. Nest Certifications as an H3 subsection of Skills. |
| Language | Proposed `client/src/components/LanguageControl.astro` | Receive `currentLocale: string`, `choices: ReadonlyArray<{ locale: string; path: string; label: string }>`, `label: string` and `currentLabel: string`. Compose the current name from the matching choice. Integration passes `languages`, `copy.language` and `copy.currentLanguage`. |
| Theme | [ThemeControl.astro](../../../client/src/components/ThemeControl.astro) | Final prop `darkMode: string`. During the independent patch, accept the existing props for the old shell and use `dark` as the button name if `darkMode` is absent. The integration owner removes the transitional props when wiring the new shell. |
| Theme startup | Proposed `client/src/components/ThemeStartup.astro` | No props. Own the inline pre-paint storage read. Until integration, the existing inline code remains the active startup path. |

## Routes and language control

- Build the three explicit Astro routes as static HTML. Use `pt-BR` for language semantics and `/pt-br/` for the path. An explicit URL controls the locale even when browser language preferences differ. Require complete catalogs and build assertions for rendered fields. Do not fall back to English on a localized page.
- Use a named navigation landmark with native `details` and `summary`. The summary shows a decorative globe, the current native name marked with its language and a disclosure chevron. A visually hidden localized “Language” prefix names the summary alongside the visible native name. The panel contains an ordinary list of links with `href`, `lang` and `hreflang`. The active link has `aria-current="page"` and a visible localized current label. Mark only the native name span with the foreign language inside each link so the current label inherits the document language.
- Keep the disclosure native and closed initially. Opening it exposes regular links to Tab and Shift+Tab. With JavaScript, Escape closes it and returns focus to the summary. The panel expands below the summary in normal flow so it cannot cover adjacent focus targets or run against a viewport edge. No menu role, custom arrow keys or locale storage. [W3C language selectors](https://www.w3.org/International/questions/qa-navigation-select) · [WAI disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)
- Localize title and description alongside body copy. Keep locale link metadata in this release. Absolute self-canonicals and reciprocal head alternates belong with a verified production origin. This checkpoint configures no public origin. [BCP 47](https://www.rfc-editor.org/rfc/rfc5646) · [Astro routing](https://docs.astro.build/en/guides/routing/) · [Localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## Theme state

- CSS starts in light. Theme startup accepts only `light` and `dark` at `localStorage['resume-theme']`. An absent, invalid or unreadable value leaves the light default. No system preference lookup.
- The native button has a fixed localized Dark mode name and `aria-pressed` true only in dark. Show a sun in light and moon in dark. Treat both icons as decorative. Hide the button until its listener and pressed state are ready.
- Toggle `document.documentElement.dataset.theme` and update the pressed state before attempting the write. A blocked write leaves both in-page states in sync. On a persisted `pageshow`, adopt a valid saved value if readable, otherwise keep the restored document's theme. Synchronize the button on every `pageshow`. [WAI Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

## Editorial layout and assets

- The checked-in [sample résumé](../../../client/assets/resume-sample.png) supplies the serif alias, readable prose measure and shared label column. No additional inspiration directories were present. Keep those parts of the layout. Put the static coding avatar beside the alias, with the intro underneath. The avatar is the single illustration in the opening. Reserve the two badges for a compact, wrapping list under Skills with visible credential names and issuer information. Keep the six current top-level sections and their order.
- Use the existing paired palettes with light as the base. Keep the type and row grid from the [UI/UX guide](../../design-system.md). At narrow widths, stack the row headings above prose and allow the intro and controls to wrap at 320 CSS px. Let Japanese break naturally and keep Portuguese names and certificate labels readable. UI/UX Pro Max's focused keyboard search supported document-order tabbing, visible focus and keeping expanded content clear of focused controls.
- Ship `client/public/images/coding-avatar.png` from the requested [profile source](https://github.com/DuduRPP/DuduRPP/blob/main/assets/coding-avatar.png), verified with `git hash-object` against `6afd5243d9aa1cfc6f481b721dacff9596b348fd`. Use the approved AWS badge images from the profile README. Match each to the corresponding issuer page and record the exact image URL and checksum in the client README. Prefer `client/public/images/aws-certified-cloud-practitioner.png` and `client/public/images/aws-certified-ai-practitioner.png` when the source permits redistribution. If local reuse is restricted but the issuer permits embedding, use its exact hosted asset URL and document that exception. Surface any unresolved permission or image mismatch before integration.
- Set image dimensions. Use empty alt on the avatar beside the identity heading and on badges adjacent to their named links. Each badge link includes the official credential name and localized issuer information in its visible text. Link to the general issuer information page for the named certificate. [AWS Certified Cloud Practitioner](https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner) · [AWS Certified AI Practitioner](https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner)

## Worktree ownership and integration

The design coordinator owns these documents and the interactive approval. Workers start in `client/` and verify the checkout root. Start the three independent tasks together in separate Orca worktrees off the same approved checkpoint. The current interfaces permit testable slices with temporary fixtures in worker-local scratch. No prerequisite product commit is planned. Visual composition owns shared tokens, the light CSS default and header layout. Controls own their component-scoped styles, use the shared tokens and derive state from the root dataset.

| Worker and profile | Exact write paths | Independent check |
| --- | --- | --- |
| Catalog and routes · Codex Sol low | `client/src/content/resume.ts`, `client/src/pages/pt-br/index.astro`, `client/tests/resume-locales.test.mjs` | Build the third route with the existing shell. Check all documents' tags, exact existing body and Portuguese body, titles and native locale entries. Integration verifies descriptions when wired. |
| Visual composition · Antigravity Hydrogen low | `client/src/components/ResumeContent.astro`, `client/src/styles/global.css`, the three image paths above | Use a temporary preview route in worker-local scratch to render existing EN/JA content and sample long Portuguese text. Confirm order, readable badge links, responsive rows and provenance. The component takes its locale from the approved catalog contract. In the scratch checkout, supply proposed keys if the old catalog lacks them. |
| Locale and theme controls · Antigravity Hydrogen low | `client/src/components/LanguageControl.astro`, `client/src/components/ThemeControl.astro`, `client/src/components/ThemeStartup.astro` | Use a scratch fixture with three choices and both supported theme values. Exercise native flows with and without scripts, and storage and history behavior with thrown storage operations. Check the existing build with the transitional theme props. |
| Integration · Codex Sol medium | `client/src/layouts/ResumePage.astro`, `client/tests/resume.test.mjs`, `client/package.json`, `client/package-lock.json`, `client/README.md` | Own shared test wiring, DOM parsing and the combined build. Apply the worker commits, then wire the shared layout with the new contracts. Own the explicit handoff edits to `client/src/components/ThemeControl.astro` and `client/tests/resume-locales.test.mjs` after their writers settle. Edit `.github/workflows/client.yml` only if verified checks require it. |

Use separate per-worker briefs, receipt files and exit statuses per the Orca `references/parallel-start.md` reference and the [worker launch instructions](../../orca.md#launch-the-supervised-worker). Inspect all receipts before retrying a start. Check ownership against active work again at dispatch. Collect test-first evidence with worker heads. Integrate the catalog first, then visual composition and controls. Check the default route and approved English and Japanese copy after each applied patch. The integration worker wires the document after all three contributions are available. Keep scratch preview routes, temporary fixtures and raw notes outside all committed changes and release builds.

Apply Impeccable polish, Web Design Guidelines and Webapp Testing on the integrated preview. Record the fixes and checks against the exact tested commit. The coordinator verifies the worker receipts, draft PR and CI on the combined head. Dispatch a fresh read-only Codex reviewer with the pinned scope and approved revisions. A changed head requires fresh review and CI evidence. Mark the PR ready once both pass. The maintainer decides when to merge.

## Application-wide impact

The app remains static, with one layout, three route entries and one browser storage key. The client CI commands remain the same. Deployment and visitor counts remain deferred. GitHub Project lookup is pending `read:project`. Keep the existing issue progress comment current.
