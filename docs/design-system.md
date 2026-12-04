# Résumé UI/UX guide

Proposed revision 2 for the [résumé redesign](cloud-resume-architecture.md). The [sample résumé](../client/assets/resume-sample.png) shows the existing serif alias, readable measure and aligned editorial rows.

| Element | Choice | Owner |
| --- | --- | --- |
| Typography | Georgia for the alias with system serif fallback. System sans for body and controls with Hiragino Sans, Yu Gothic and Meiryo fallbacks. Body 1rem at 1.65 line height. Section headings 1.125rem, semibold. Alias 2.5rem to 4rem. | `client/src/styles/global.css` |
| Light, default | Surface `#F8F8F4`, text `#18262C`, secondary `#45565D`, links and focus `#12625C`, dividers `#A4B1B5`. | `client/src/styles/global.css` |
| Dark | Surface `#172128`, text `#F3F1EA`, secondary `#BFCAD0`, links and focus `#9BD8D3`, dividers `#50616B`. | `client/src/styles/global.css` |
| Layout | Left-align text in a centered container up to 58rem with 1rem to 2.5rem gutters. From 48rem use a 12rem label column, 1.5rem column gap and prose up to 65ch. Below that breakpoint stack labels and content with a 0.5rem gap. | `client/src/styles/global.css` |
| Imagery | Display the 64px square avatar beside the alias and 48px square badges in a wrapping list. Reserve dimensions and keep names in HTML. | `client/src/components/ResumeContent.astro` |
| Controls | Use a globe with the current native language name and a sun/moon theme button. Keep hit areas at least 44px high and wide. Render the language list in flow below its trigger. | `client/src/components/LanguageControl.astro` and `client/src/components/ThemeControl.astro` |

Keep the alias as the largest text. Use a fine rule and whitespace to separate rows. Underline links and use a 2px focus outline with a 3px offset. Allow controls and credential names to wrap. Show the current language with text as well as emphasis. The theme button changes immediately and exposes its state through `aria-pressed`. Keep the disclosure and theme transitions instant.
