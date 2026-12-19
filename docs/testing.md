# Project testing

Node tests in [client/tests](../client/tests) run via `npm test` from `client/`:

- `tenure.test.mjs`: localized elapsed tenure math (`en`, `ja`, `pt-BR`) and boundary pluralization.
- `resume-pdf.test.mjs`: base-path resolution (`/` and `/RPPDev/`), path-traversal filename guards, and build-time PDF presence detection.
- `visitor-counter.test.mjs`: payload validation, HTTP/network failure handling, and abort timeout.
- `github-api.test.mjs`: GitHub repository and 53-week contribution normalization, 30-minute `localStorage` TTL caching, abort timeouts, and silent fallback.
- `portfolio.test.mjs`: 9-route build output, 4-section DOM order, local official SVGs, 53-week GitHub snapshot, offline relocation map placement, zero `.pdf` 404s, base-path prefixes, `#top` anchor coverage, and `@magicui` registry config.
- `portfolio-locales.test.mjs`: tri-locale factual guardrails, active positioning, and plain `"Resume"` naming in English.

Playwright browser tests in [client/tests/browser](../client/tests/browser) run via `npm run test:e2e`: `controls.spec.ts`, `portfolio-layout.spec.ts`, `interactions.spec.ts`, `visitor-counter.spec.ts`, `github-activity.spec.ts`, `resume-route.spec.ts`, `assets.spec.ts`, and `accessibility.spec.ts`. They verify light-default theming, persistence, mobile parity (`320px` to `1280px`), flip-card gestures and lazy GIF loading, modals, clipboard/confetti fallbacks, live GitHub refresh with 30-minute cache and error/no-JS fallback, print media, no-JS degradation, reduced motion, hit targets, and contrast. [client.yml](../.github/workflows/client.yml) defines the CI workflow.
