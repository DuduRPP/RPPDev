<p align="center"><img src="public/favicon.svg" width="48" height="48" alt=""></p>

<h1 align="center">Cloud Resume</h1>
<p align="center">A static résumé in English, Japanese, and Brazilian Portuguese.</p>
<p align="center"><a href="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml"><img src="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml/badge.svg" alt="Client verification"></a></p>

## Run locally

Use Node.js 22.23.4 or later and npm.

```sh
cd client
npm ci
npm run astro -- dev --background
```

Open the local URL printed by Astro. Use `npm run astro -- dev stop` to stop the background server.

## Build and verify

Run these commands from `client/`.

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

The build writes English to `dist/index.html`, Japanese to `dist/ja/index.html`, and Brazilian Portuguese to `dist/pt-br/index.html`. Use `npm test` to check the generated copy and markup. Use Playwright for behavior that needs a browser, such as keyboard interaction, navigation, and theme persistence. Playwright starts Astro Preview for the built site. On Linux, use `npx playwright install --with-deps chromium` to install the browser and its system dependencies.

## Structure

Astro builds the three routes from a shared layout and typed résumé content. Light is the default. The theme button remembers the preferred mode across routes when browser storage is available. The language disclosure and all three routes work with JavaScript disabled.

[Architecture](../docs/cloud-resume-architecture.md) · [UI/UX guide](../docs/design-system.md) · [Test specification](../docs/cloud-resume-tests.md) · [License](../LICENSE)

## Image provenance

| Local file | Source | Verified checksum |
| --- | --- | --- |
| `public/images/coding-avatar.gif` | Public profile GIF (410 × 338, 270 frames, 18s loop, 4,927,518 bytes transfer cost; loaded when motion is allowed) | Git blob `08c6b2c022706f7ae8660cc6412fd94102069ab7` |
| `public/images/coding-avatar.png` | Transparent first-frame PNG poster extracted from `coding-avatar.gif` (410 × 338; used for initial HTML, reduced motion, paused state, and no-JS fallback) | — |
| `public/images/aws-certified-cloud-practitioner.png` | [Issuer page](https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner) · [Original PNG](https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png) | SHA-256 `EEFA1B3F5751D05B55A82B7CA266FEC564451350A023AE29318C0253589FB1C7` |
| `public/images/aws-certified-ai-practitioner.png` | [Issuer page](https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner) · [Original PNG](https://images.credly.com/images/4d4693bb-530e-4bca-9327-de07f3aa2348/image.png) | SHA-256 `9D15292D5D90829CCF3107844384272C247F22063B71083FB57E7C72AF9D5F04` |

Both issuer PNGs match the artwork linked by the résumé owner's profile. The AWS Certification Program Agreement §1.5 grants credential holders a limited license to display their badge to indicate certification status. This site serves the original 600 × 600 RGBA bytes locally with a transparent background so the current theme surface shows through. [AWS Certification Program Agreement](https://aws.amazon.com/certification/certification-agreement/) · [AWS badge usage rules](https://aws.amazon.com/certification/policies/general-policies/)
