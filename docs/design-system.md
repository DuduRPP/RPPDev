# Résumé UI/UX guide

Proposed revision 1 for the Cloud Resume architecture. The confirmed visual direction is a clean editorial résumé. No reference images were present in the worktree.

| Element | Proposed choice | Owner |
| --- | --- | --- |
| Typography | Georgia for the alias with system serif fallback. System sans for body and controls, with Japanese system sans fallbacks such as Hiragino Sans, Yu Gothic, and Meiryo. Body size 1rem, line height 1.65. Section headings 1.125rem, semibold. Alias scales between 2.5rem and 4rem. | `client/src/styles/global.css` |
| Dark | Surface `#172128`, text `#F3F1EA`, secondary text `#BFCAD0`, links and focus `#9BD8D3`, dividers `#50616B`. | `client/src/styles/global.css` |
| Light | Surface `#F8F8F4`, text `#18262C`, secondary text `#45565D`, links and focus `#12625C`, dividers `#A4B1B5`. | `client/src/styles/global.css` |
| Layout | Left-align text in a centered container up to 58rem wide. Use fluid gutters from 1rem to 2.5rem. At 48rem, align section content on a shared column after a 12rem label column. Limit prose to roughly 65ch. | `client/src/styles/global.css` |
| Section spacing | Use 1.5rem between heading and content on wide layouts and 0.5rem when stacked. Separate sections with whitespace and a fine rule. | `client/src/styles/global.css` |

Let the alias set the type hierarchy. Keep section titles close to their content and use visible, underlined links. Allow controls to wrap before either language or its labels clip. Indicate the current language and selected theme with text or native selection in addition to color. Use a 2px focus outline with separation from the control. Keep the theme change immediate.
