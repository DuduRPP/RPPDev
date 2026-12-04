<p align="center"><img src="public/favicon.svg" width="48" height="48" alt=""></p>

<h1 align="center">Cloud Resume</h1>
<p align="center">A static résumé in English and Japanese.</p>
<p align="center"><a href="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml"><img src="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml/badge.svg" alt="Client verification"></a></p>

![Desktop view of the résumé in dark mode with sample content](assets/resume-sample.png)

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
npm run preview
```

The build writes English to `dist/index.html` and Japanese to `dist/ja/index.html`. The tests inspect both files. Preview serves the production build locally.

## Structure

Astro builds both routes from a shared layout and typed résumé content. The site uses Tailwind and CSS custom properties. The scaffold also includes React. Dark is the default. Appearance choices persist across languages when browser storage is available. Both routes and their links work with JavaScript disabled.

[Architecture](../docs/cloud-resume-architecture.md) · [Test specification](../docs/cloud-resume-tests.md) · [License](../LICENSE)
