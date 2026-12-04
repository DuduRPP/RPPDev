# Cloud Resume architecture

Architecture revision 1. Requirements revision 1. [Issue #1](https://github.com/DuduRPP/RPPDev/issues/1) · [Test specification revision 1](cloud-resume-tests.md) · [Proposed UI/UX guide](design-system.md)

How does a reader switch languages without losing their appearance choice?

```mermaid
flowchart TD
    accTitle: Switching résumé language and appearance
    Copy[("Data · resumeContent")] -->|localized content at build| Layout["UI · ResumePage"]
    EN["Route · index.astro"] -->|en| Layout
    JA["Route · ja/index.astro"] -->|ja| Layout
    Layout -->|ordinary links| EN
    Layout -->|ordinary links| JA
    Layout -->|native radio change| Theme["Logic · theme controller"]
    Theme -->|root theme and checked state| Layout
    Theme <-->|read or write preference| Storage[("Browser · localStorage")]
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef logic fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    class EN,JA,Layout ui
    class Theme logic
    class Copy,Storage data
```

| Owner | Path | Contract |
| --- | --- | --- |
| English and Japanese routes | [English entry](../client/src/pages/index.astro) and proposed `client/src/pages/ja/index.astro` | Pass `en` or `ja` to the same layout. Emit independent HTML at `/` and `/ja/`. |
| `resumeContent` | Proposed `client/src/content/resume.ts` | Type both locale records against the same shape. Store the approved copy, localized labels and titles, and the two selected profile URLs. |
| `ResumePage` | Proposed `client/src/layouts/ResumePage.astro` | Render language metadata, header controls, and all six sections at build time. Use one introductory H1 and H2s for the other sections. |
| Theme controller | Proposed `client/src/components/ThemeControl.astro` with an early inline initializer in the layout | Restore a valid preference before the first paint. Reveal a native Light/Dark radio group once wired. Apply selection to the document before attempting persistence. |
| Theme styles | [Global stylesheet](../client/src/styles/global.css) | Own the palette, typography, spacing, and focus rules. |

## Rendering and interaction

- The header places language links and the theme choice above the introduction. English and 日本語 are ordinary links with language metadata and an indicated current page. Scope the theme group to the local language.
- The introduction leads with the GitHub alias. Below it, Socials, Education, Professional Experience, Projects, and Skills follow in document order. At wide widths, headings occupy a narrow left column and section content shares one right edge of alignment. At phone widths, headings sit above their content. Use the proposed guide for tokens and wrapping behavior.
- CSS starts in dark mode. Both routes use the same origin and `resume-theme` key, with valid values `light` and `dark`. Guard storage reads and writes independently. An absent or invalid value and a failed read start in dark. A failed write leaves the selected theme and radio state usable on the current page.
- JavaScript enhances theme selection only. Without it, the page uses the dark palette, the unwired radio group stays hidden, and both languages and profile links remain available. Astro is sufficient for the static markup and native inputs. The base React, TypeScript, and Tailwind setup remains available in the client.
- The exact English and Japanese copy is reviewed in the feature chat before it enters app source. Build-time content comes from the approved locale records. Use sample content in any screenshot published before copy approval.

## Application-wide impact

The routes add two static entry points and share one theme preference. This slice covers the résumé and its controls. AWS infrastructure, deployment, and the visitor counter are deferred.

## Implementation order

1. Render the approved locale records in the shared layout. Verify static output and profile links.
2. Add the stylesheet and theme choice. Verify theme state and real browser behavior in both locales.
3. Verify a clean build, document client commands, and run the app CI check and independent review at the proposed PR head.
