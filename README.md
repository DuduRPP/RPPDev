<p align="center">
  <img src="client/public/favicon.svg" width="48" height="48" alt="">
</p>

<h1 align="center">Cloud Resume</h1>

<p align="center">A static résumé in English, Japanese, and Brazilian Portuguese, built for the AWS Cloud Resume Challenge.</p>

<p align="center">
  <a href="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml"><img src="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml/badge.svg?branch=main" alt="Client verification"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-086a6f" alt="MIT license"></a>
</p>

<p align="center">
  <img src="docs/assets/resume-desktop.png" width="680" alt="Desktop résumé with language and theme controls above the avatar, introduction, and experience section">
  <img src="docs/assets/resume-mobile.png" width="235" alt="Mobile résumé with the avatar above the name and the introduction in a single column">
</p>

## The résumé

- Astro builds static HTML and CSS for English at `/`, Japanese at `/ja/`, and Brazilian Portuguese at `/pt-br/` from a shared layout and typed content.
- Language navigation works with JavaScript disabled. The site starts in light mode and remembers the selected theme across routes when browser storage is available.
- The Skills section lists AWS Certified Cloud Practitioner and AWS Certified AI Practitioner. The avatar respects reduced-motion preferences.

## Run locally

Use Node.js 22.23.4 or later and npm. CI uses Node.js 26.

```sh
cd client
npm ci
npm run astro -- dev --background
```

Open the local URL printed by Astro. Run `npm run astro -- dev stop` to stop the server.

## Build and verify

From `client/`, run these commands.

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

Astro writes the three pages to `client/dist/`, `client/dist/ja/`, and `client/dist/pt-br/` as `index.html` files. The Node.js tests check generated markup and localized copy. Playwright starts Astro Preview and checks browser behavior such as keyboard navigation and theme persistence. On Linux, use `npx playwright install --with-deps chromium` to install Chromium and its system dependencies.

## GitHub Pages

GitHub Actions publishes the verified client to [GitHub Pages](https://dudurpp.github.io/RPPDev/) after a push to `main`. The Pages build uses the `/RPPDev/` base path. The AWS deployment is tracked below.

## AWS Cloud Resume Challenge

The table tracks the steps against this repository. [Official AWS challenge](https://cloudresumechallenge.dev/docs/the-challenge/aws/)

| Steps | Status | Implementation or next step |
| --- | --- | --- |
| 1–3 · Certification, HTML, CSS | In place | The résumé lists AWS Certified Cloud Practitioner. The client builds the styled HTML for each locale. |
| 4–6 · Static hosting, HTTPS, DNS | Pending | Deploy `client/dist/` to Amazon S3, serve it over HTTPS with CloudFront, and point a custom domain to the distribution. Verify direct visits to all three locale URLs. |
| 7–10 · Visitor counter, database, API, Python | Pending | Add a JavaScript visitor counter that calls API Gateway. Use a Python Lambda function and boto3 to update and read the count in DynamoDB. |
| 11–12 · Tests and infrastructure as code | Pending | Add Python tests for the counter API. Define the API Gateway, Lambda, and DynamoDB resources in AWS SAM, or follow the challenge's Terraform variant. |
| 13–15 · Source control and CI/CD | Partial | GitHub tracks the client and GitHub Actions builds and tests it. Set up backend source control and test-gated deployment, then add frontend deployment to S3 and CloudFront cache invalidation as needed. The challenge describes separate frontend and backend repositories. |
| 16 · Blog post | Pending | Publish a short write-up about lessons from the project and link it from the résumé. |

## Project docs

- [Client README and image provenance](client/README.md)
- [Frontend architecture](docs/features/cloud-resume/architecture.md), [UI/UX guide](docs/design-system.md), and [test specification](docs/features/cloud-resume/test-spec.md)
- [Contributor workflow](docs/workflow.md) and [CI guide](docs/ci.md)

## License

[MIT](LICENSE)
