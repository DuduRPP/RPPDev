# Résumé introduction architecture

[Issue #18](https://github.com/DuduRPP/RPPDev/issues/18) · Requirements revision 1 · Architecture revision 1 · [Test specification revision 1](resume-subtitle-tests.md)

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
    classDef data fill:#dcfce7,stroke:#15803d,color:#143621
    classDef ui fill:#e0f2fe,stroke:#0369a1,color:#0c2d48
    classDef css fill:#ede9fe,stroke:#6d28d9,color:#2e1065
    class Catalog data
    class Intro,Title,About ui
    class Styles css
```

| Owner | Responsibility |
| --- | --- |
| [resume.ts](../client/src/content/resume.ts) | Add a required subtitle to the typed introduction for each locale. Keep the experience claim and existing work, focus and study areas in the About copy. |
| [ResumeContent.astro](../client/src/components/ResumeContent.astro) | Group the existing sole `h1` and a subtitle paragraph in one title block next to the existing avatar frame. Render About as the next paragraph after the complete header, inside the labeled introduction section. Keep the avatar assets, toggle and script. |
| [global.css](../client/src/styles/global.css) | Give the subtitle system sans at 1rem in the existing secondary color, with 0.25rem above it. Allow the title block to shrink and wrap naturally. Keep the current 0.75rem space after the header. Remove the 65ch limit only on the About paragraph and align its edges with the résumé content area. |

## Visual direction

Use the serif name and left alignment from the [sample résumé](../client/assets/resume-sample.png) and [UI/UX guide](design-system.md). Use the implemented PR #17 header as the avatar and motion baseline. Stack the avatar above the title block below 36rem. At 36rem and above, place it beside the title block when space allows, with the name and subtitle moving together when the header wraps. Keep the avatar at 7rem below 48rem and 10rem from 48rem. Let the subtitle wrap at natural language boundaries without manual line breaks. The focused UI/UX Pro Max query for mobile heading wrapping informed this choice and the browser checks. The full-width About paragraph is specific to this introduction.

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

Keep routes, metadata, theme and language controls, and all résumé sections after the introduction. The stylesheet change applies only to the introduction. Record the subtitle and About layout in the design guide after approval as an introduction-specific entry. First verify the localized static HTML, then verify responsive layout and existing motion behavior using the matching test specification.
