# Project architecture

Astro serves the localized résumé routes from [pages](../client/src/pages). [resume.ts](../client/src/content/resume.ts) owns the locale and résumé data. [ResumePage.astro](../client/src/layouts/ResumePage.astro) composes the shared layout. [Design system](design-system.md) records the shared UI conventions.
