# Résumé introduction architecture

[Issue #18](https://github.com/DuduRPP/RPPDev/issues/18) · Requirements revision 3 · Architecture revision 3 · [Test specification revision 3](test-spec.md)

Base is `a7a8b80ccc133295533d4be0aed4a190a208bea2`, the PR #17 merge on main.

```mermaid
flowchart LR
    accTitle: Localized résumé introduction
    accDescr: The locale catalog supplies the subtitle and About copy. ResumeContent groups the name and subtitle alongside the avatar. Global styles set the layout.
    Catalog["Data · resumeContent"] -->|localized introduction| Intro["UI · ResumeContent"]
    Intro -->|header| Title["UI · Avatar and name with subtitle"]
    Intro -->|following paragraph| About["UI · About"]
    Styles["Styles · global.css"] --> Title
    Styles --> About
    Styles --> Prose["UI · Résumé prose"]
    Intro -->|static icons and localized actions| Motion["UI · Avatar motion and action control"]
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef css fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    class Catalog data
    class Intro,Title,About,Prose,Motion ui
    class Styles css
```

| Owner | Responsibility |
| --- | --- |
| [resume.ts](../../../client/src/content/resume.ts) | Add a required subtitle to the typed introduction for each locale. Keep the experience claim and existing work, focus and study areas in the About copy. |
| [ResumeContent.astro](../../../client/src/components/ResumeContent.astro) | Group the existing sole `h1` and a subtitle paragraph in one title block next to the existing avatar frame. Render About as the next paragraph after the complete header, inside the labeled introduction section. Keep the avatar assets and motion behavior. Render both action icons in the native button and show one at a time. |
| [global.css](../../../client/src/styles/global.css) | Give the subtitle system sans at 1rem in the existing secondary color, with 0.25rem above it. Allow the title block to shrink and wrap naturally. Keep the current 0.75rem space after the header. Keep About at the full content width. Apply prose justification and own the avatar button geometry. |

## Visual direction

Use the serif name and left alignment from the [sample résumé](../../../client/assets/resume-sample.png) and [UI/UX guide](../../design-system.md). Use the implemented PR #17 header as the avatar and motion baseline. Stack the avatar above the title block below 36rem. At 36rem and above, place it beside the title block when space allows, with the name and subtitle moving together when the header wraps. Keep the avatar at 7rem below 48rem and 10rem from 48rem. Let the subtitle wrap at natural language boundaries without manual line breaks. The focused UI/UX Pro Max query for mobile heading wrapping informed this choice and the browser checks. The full-width About paragraph is specific to this introduction.

## Prose and avatar control

- Justify About, Projects and Skills paragraphs and Experience and Education detail bullets. Below 30rem, align English and pt-BR prose to the start. Keep Japanese prose justified at every width. The maintainer selected this exception after Chromium measurements showed that tighter margins and 15px type still left conspicuous English word gaps on phones. Use natural final-line alignment and the existing 1.65 line height and section measures. Allow language-aware automatic hyphenation for English and pt-BR where the browser supports it. Let Japanese use the browser's native justification and line breaking. Preserve natural alignment for the title and subtitle, section and entry headings, role and program labels, standalone links, badge text and controls. Inspect actual word spacing and Japanese punctuation in the browser.
- Center a 44 × 44 CSS px native button below the image using the existing 0.5rem gap in the avatar frame. Reuse the theme border, text and focus styles. Use 16 CSS px decorative inline play and pause icons, hidden from assistive technology. Show pause during GIF playback and play in the poster state. Accessible action names reuse the existing English, pt-BR and Japanese strings. Set the accessible name and icon state together through the existing motion update path.
- Use a native action button with a changing accessible name. Track playback state for icon rendering and event handling without the pressed-state ARIA pattern, which expects a stable name. Keep the same button node and focus through changes. Preserve the no-script hidden control, reduced-motion poster on initialization and preference changes, manual playback, GIF error fallback and existing avatar dimensions.
- Keep the name position independent of the locale and available action. At a fixed viewport the image and button share a center line, and every locale uses the same button box. Retain the original phone and desktop arrangement and verify the intervening breakpoints.

## Exact copy

| Locale | Subtitle |
| --- | --- |
| en | Software Engineer, based in Brazil 🇧🇷 |
| pt-BR | Engenheiro de software, com base no Brasil 🇧🇷 |
| ja | ブラジルを拠点とするソフトウェアエンジニア 🇧🇷 |

**English**

I have over one year of software development experience. At SiDi, I develop Windows data synchronization features and investigate performance issues. I focus on backend engineering and high-performance distributed systems, and study AI engineering, including how to evaluate AI applications.

**Português (Brasil)**

Tenho mais de um ano de experiência em desenvolvimento de software. No SiDi, desenvolvo recursos de sincronização de dados para Windows e investigo problemas de desempenho. Meu foco é engenharia de back-end e sistemas distribuídos de alto desempenho. Também estudo engenharia de IA, incluindo a avaliação de aplicações.

**日本語**

ソフトウェア開発の実務経験は1年を超えています。SiDiでは、Windows向けのデータ同期機能を開発し、パフォーマンス上の問題を調査しています。バックエンド開発と高性能な分散システムに関心があり、AIアプリケーションの評価を含むAIエンジニアリングも学んでいます。

## Scope and sequence

Keep the revision 1 subtitle and About copy shown here. Keep routes, metadata, theme and language controls, résumé section order and experience content. Update the shared design guide with the prose convention and avatar button geometry after approval. Extend the first implementation on PR #19. First cover the icon action, localization and geometry, then cover prose presentation and perform the revised frontend visual checks.