<p align="center">
  <img src="client/public/favicon.svg" width="48" height="48" alt="">
</p>

<h1 align="center">RPPDev</h1>

<p align="center">Minimalist tri-locale portfolio and printable Cloud Resume for Eduardo Rambauske, built with Astro, React 19, and Tailwind CSS v4.</p>

<p align="center">
  <a href="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml"><img src="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml/badge.svg?branch=main" alt="Client verification"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-B82E1C" alt="MIT license"></a>
</p>

## Overview

- Generates **9 static routes** across English (`/`, `/resume/`, `/blog/`), Japanese (`/ja/`, `/ja/resume/`, `/ja/blog/`), and Brazilian Portuguese (`/pt-br/`, `/pt-br/resume/`, `/pt-br/blog/`).
- Keeps a 4-section portfolio layout (`#hero`, `#about`, `#projects` with a 53-week GitHub snapshot, and `#contact` with an offline `svg-dotted-map` relocation card) that degrades cleanly with JavaScript disabled.
- Defaults to warm light mode regardless of OS dark preference, persists theme selection in `localStorage` (`resume-theme`), and honors `prefers-reduced-motion`.
- Bundles 38 official tech, social, and greeting SVGs plus transparent AWS Credly badges locally with zero runtime icon CDN or map tile requests.
- Reuses one shared single-page print sheet (`ResumeSheet.astro`) inside both the `Resume` modal and the `/resume/` routes; optional localized PDFs in `client/public/resume/` enable `Download PDF` automatically at build time.

## Run locally

Requires Node.js `22.23.4` or later (CI runs Node.js `26`). On Windows PowerShell with restricted script policies, run `npm.cmd` and `npx.cmd`.

```sh
cd client
npm ci
npm run astro -- dev --background
```

Stop the server with `npm run astro -- dev stop`.

## Build and verify

From `client/`:

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

GitHub Pages base-path verification:

```sh
ASTRO_BASE_PATH=/RPPDev/ npm run build
ASTRO_BASE_PATH=/RPPDev/ npm test
```

## GitHub Pages

GitHub Actions deploys verified builds on `main` to [dudurpp.github.io/RPPDev](https://dudurpp.github.io/RPPDev/) with `ASTRO_BASE_PATH=/RPPDev/`.

## AWS Cloud Resume Challenge

Status against the [official AWS challenge](https://cloudresumechallenge.dev/docs/the-challenge/aws/):

| Steps | Status | Current state / next step |
| --- | --- | --- |
| 1 to 3 · Certification, HTML, CSS | In place | Displays verified AWS Certified Cloud Practitioner and AI Practitioner badges across all 3 locales. |
| 4 to 6 · Static hosting, HTTPS, DNS | Pending | Currently live on GitHub Pages. Next: S3 + CloudFront + custom domain over HTTPS. |
| 7 to 10 · Visitor counter, API, DB | Pending | Frontend client ready (`PUBLIC_VISITOR_COUNTER_API`, falls back to `--`). Next: API Gateway, Lambda, DynamoDB. |
| 11 to 12 · Backend tests & IaC | Pending | Add API tests and SAM/Terraform infrastructure definitions. |
| 13 to 15 · Source control & CI/CD | Partial | GitHub Actions verifies Node unit tests, Playwright E2E tests, and `/RPPDev/` builds on every PR. |
| 16 · Blog post | Pending | Localized `/blog/` coming-soon routes are in place for future write-ups. |

## Project docs

- [Client README, asset provenance & swap guide](client/README.md)
- [Project architecture](docs/architecture.md) · [Design system](docs/design-system.md) · [Project testing](docs/testing.md)
- [Portfolio redesign architecture](docs/features/portfolio-redesign/architecture.md) · [Test specification](docs/features/portfolio-redesign/test-spec.md)
- [Workflow](docs/workflow.md) · [CI guide](docs/ci.md)

## License

[MIT](LICENSE)
