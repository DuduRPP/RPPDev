# Project architecture

Astro generates 9 static localized routes (`en`, `ja`, `pt-BR`) from [client/src/pages](../client/src/pages):

- Portfolio: `/`, `/ja/`, `/pt-br/` ([PortfolioPage.astro](../client/src/layouts/PortfolioPage.astro))
- Printable Resume: `/resume/`, `/ja/resume/`, `/pt-br/resume/` ([ResumeRoutePage.astro](../client/src/layouts/ResumeRoutePage.astro), sharing [ResumeSheet.astro](../client/src/components/ResumeSheet.astro) with [ResumeModal.tsx](../client/src/components/ResumeModal.tsx))
- Blog (coming soon): `/blog/`, `/ja/blog/`, `/pt-br/blog/` ([BlogRoutePage.astro](../client/src/layouts/BlogRoutePage.astro))

Typed data lives in [site-config.ts](../client/src/content/site-config.ts), [portfolio.ts](../client/src/content/portfolio.ts) (shared schema in [portfolio-types.ts](../client/src/content/portfolio-types.ts) and locale modules under `client/src/content/locales/`), and [github-activity.ts](../client/src/content/github-activity.ts). [client/src/lib](../client/src/lib) holds pure helpers for base-path resolution (`paths.ts`), programmatic tenure math (`tenure.ts`), build-time PDF checks (`resume-pdf.ts`), and visitor-counter fetching with a 4s abort timeout (`visitor-counter.ts`), plus the SSR-safe `useSyncExternalStore` motion hook (`use-motion-allowed.ts`). [BaseLayout.astro](../client/src/layouts/BaseLayout.astro) and [ThemeStartup.astro](../client/src/components/ThemeStartup.astro) default to light mode (`resume-theme` in `localStorage`) and hydrate selective React 19 islands wrapped in reduced-motion guards. [Design system](design-system.md) records the visual tokens and layout rules; see [portfolio redesign architecture](features/portfolio-redesign/architecture.md) for feature details.
