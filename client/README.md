<p align="center"><img src="public/favicon.svg" width="48" height="48" alt=""></p>

<h1 align="center">RPPDev Client</h1>
<p align="center">Tri-locale minimalist portfolio, printable one-page Resume, and blog scaffold in English, Japanese, and Brazilian Portuguese.</p>
<p align="center"><a href="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml"><img src="https://github.com/DuduRPP/RPPDev/actions/workflows/client.yml/badge.svg?branch=main" alt="Client verification"></a></p>

## Routes

| Locale | Portfolio | Printable Resume | Blog (coming soon) |
| --- | --- | --- | --- |
| English (`en`) | `/` | `/resume/` | `/blog/` |
| Japanese (`ja`) | `/ja/` | `/ja/resume/` | `/ja/blog/` |
| Portuguese (`pt-BR`) | `/pt-br/` | `/pt-br/resume/` | `/pt-br/blog/` |

## Run locally

Requires Node.js `>= 22.23.4` (CI uses Node.js `26`). On Windows PowerShell with restricted script policies, invoke `npm.cmd` and `npx.cmd`.

```sh
cd client
npm ci
npm run astro -- dev --background
```

Stop the background dev server with `npm run astro -- dev stop`.

## Build and verify

From `client/`:

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

GitHub Pages base-path check:

```sh
ASTRO_BASE_PATH=/RPPDev/ npm run build
ASTRO_BASE_PATH=/RPPDev/ npm test
```

PowerShell equivalent:

```powershell
$env:ASTRO_BASE_PATH='/RPPDev/'; npm.cmd run build; npm.cmd test; Remove-Item Env:ASTRO_BASE_PATH
```

## Asset and content swap guide (AC-14)

All editable configuration lives under `client/src/content/` and `client/public/`. No external icon CDN or map tile server is required at runtime.

### 1. Portrait photo and coding avatar switcher
- Edit `siteConfig.portrait` in `src/content/site-config.ts`.
- Add your 4:5 portrait image under `public/images/` (for example `public/images/portrait.webp`), then set `defaultSide: 'photo'`, `photoSrc: '/images/portrait.webp'`, `photoWidth`, and `photoHeight`.
- To open directly on the coding avatar, set `defaultSide: 'coding-avatar'`.
- `coding-avatar.gif` (4.9 MB) loads only after flipping to the avatar side when `prefers-reduced-motion` is not active. `coding-avatar.png` (93 KB) serves initial SSR, paused state, reduced motion, and no-JS views.

### 2. Official tech, social, and greeting SVGs
- Local brand icons live in `public/images/tech/*.svg` (38 official SVGs bundled locally with zero runtime CDN requests).
- Dark-theme variants use suffix pairs (`aws` / `aws-dark`, `django` / `django-dark`, `astro` / `astro-dark`, `claude` / `claude-dark`, `mcp-dark`, `linkedin` / `linkedin-dark`, `github-light` / `github-dark`, `mail-light` / `mail-dark`) swapped via `.theme-img-light` / `.theme-img-dark` CSS rules.
- Set `darkPlate: true` on dark-ink single-file SVGs (`.NET`, `Java`, `GitHub Actions`, `OpenAI`, `Rust`) in `src/content/portfolio-types.ts` (and `src/content/locales/*.ts` for AI items) to apply a `#E8EDF5` dark-mode backplate.
- Keep explicit integer `width` and `height` on every `<img>`.
- Replace issuer URLs inside `certifications[].url` in `src/content/portfolio-types.ts` with individual earned Credly verification links once available.

### 3. Refreshing the GitHub activity snapshot
- Data lives in `src/content/github-activity.ts` (53 weeks / 371 days, total contributions, snapshot date, `terminalRepos`, `recentRepos`).
- Refresh the raw contribution calendar via GitHub CLI (`gh`):

```sh
gh api graphql -f query='{ user(login: "DuduRPP") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }' > gh_contrib.json
gh repo list DuduRPP --source --visibility public --limit 10 --json name,primaryLanguage,updatedAt,url,homepageUrl
```

- Update `weeks`, `totalContributions`, `snapshotDate`, `snapshotLabel`, `terminalRepos`, and `recentRepos` in `src/content/github-activity.ts`.
- Keep `language: null` when GitHub returns no primary language (such as `shamu`); `formatRepoLanguage()` displays `'-'`.

### 4. Relocation map markers (`@magicui/dotted-map`)
- Edit `contact.map.locations` per locale in `src/content/locales/{en,ja,pt-br}.ts` (`lat`, `lng`, `label`, `detail`, `mapLabel`, `isBase`, `labelPlacement`, `labelWidth`).
- Edit geodesic connections in `ARCS` inside `src/components/RelocationMap.tsx`.
- The map builds inline SVG points via `svg-dotted-map` at SSR time with zero external network calls. Floating in-map SVG callout pills hide below `640px` so mobile views rely on pins, arcs, and readable legend pills.

### 5. Project detail modal gallery and external links
- Use the [`add-project` agent skill](../.agents/skills/add-project/SKILL.md) and the CLI generator (`npm run add-project` from `client/`) to scaffold, validate, and insert tri-locale project entries safely:

```sh
npm run add-project -- --init ../project-spec.json
npm run add-project -- --validate ../project-spec.json --strict
npm run add-project -- --print ../project-spec.json --strict
npm run add-project -- --write ../project-spec.json --strict --dry-run
npm run add-project -- --write ../project-spec.json --strict
```

- Reference [scripts/project-template.example.json](scripts/project-template.example.json) for the full schema. Remove temporary JSON specs before committing.
- `ProjectDiagram.tsx` provides reusable schematic presets (`'service'`, `'pipeline'`, `'app'`, and `'architecture'` default fallback) in addition to the existing project-specific diagrams.
- Edit `projects.items` per locale in `src/content/locales/{en,ja,pt-br}.ts`.
- When promoting the `Django Backend API` or `Spring Boot Backend API` placeholder slots to shipped projects, set `isPlaceholder: false`, update `badgeLabel` and `badgeVariant`, and populate `links`.
- To enable the **Screenshots (N)** tab inside `ProjectDetailModal`, drop optimized `16:10` (`1280×800`) images into `public/images/projects/` and append entries to `gallery[]` with `kind: 'screenshot'`, `imageSrc`, `imageAlt`, `width`, `height`, `label`, and `caption`.
- To add action links, populate any subset of `links`:
  - `website` (`Live Website`)
  - `repo` (`GitHub Repo`)
  - `googlePlay` (`Google Play`)
  - `appStore` (`App Store`)
  - `docs` (`Docs`)
- Optional buttons render only when their URL is defined.

### 6. Localized Resume PDFs (`Download PDF`)
- Drop real PDF files into `client/public/resume/` matching `siteConfig.resumePdfs` in `src/content/site-config.ts`:
  - `public/resume/resume-en.pdf`
  - `public/resume/resume-ja.pdf`
  - `public/resume/resume-pt-br.pdf`
- `src/lib/resume-pdf.ts` checks `fs.existsSync` at build time. When absent, the UI omits `.pdf` links (zero 404s) and promotes `Print / Save PDF` to the filled primary button.

### 7. Public contact email
- Replace `siteConfig.email` (`'eduardo@example.com'`) in `src/content/site-config.ts`. It propagates across Hero, Contact, `Copy email`, `mailto:`, `SocialDock`, and `ResumeSheet`.

### 8. Live visitor counter API
- Set `PUBLIC_VISITOR_COUNTER_API` at build time (for example, `PUBLIC_VISITOR_COUNTER_API=https://api.example.com/visits npm run build`).
- Expected response: HTTP `200` JSON with finite non-negative integer (`{ "count": 1248 }` or `{ "visits": 1248 }`, max `999_999_999`).
- When unset, timed out (`4000ms`), or invalid, the counter stays `--` silently with zero console errors.

### 9. Optional organization logos
- Edit `organizations.sidi.logo` or `organizations.unicamp.logo` in `src/content/site-config.ts` with `lightSrc`, optional `darkSrc`, `width`, `height`, and `provenance`. Until set, `SiDi` and `IC` monogram tiles render cleanly.

### 10. Blog routes (`/blog/`)
- Toggle `siteConfig.blog` flags in `src/content/site-config.ts` and replace `src/components/BlogComingSoon.astro` when publishing real articles. Copy for the coming-soon cards lives under `blog` in `src/content/locales/{en,ja,pt-br}.ts`.

## Image provenance

| Local file | Source | Notes |
| --- | --- | --- |
| `public/images/coding-avatar.gif` | Public profile GIF (410 × 338, 270 frames, 4,927,518 bytes) | Git blob `08c6b2c022706f7ae8660cc6412fd94102069ab7`; lazy-loaded on flip only |
| `public/images/coding-avatar.png` | First-frame transparent PNG poster (410 × 338) | Initial SSR, paused state, reduced motion, no-JS fallback |
| `public/images/aws-certified-cloud-practitioner.png` | [Credly badge page](https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner) (600 × 600 RGBA) | SHA-256 `EEFA1B3F5751D05B55A82B7CA266FEC564451350A023AE29318C0253589FB1C7` |
| `public/images/aws-certified-ai-practitioner.png` | [Credly badge page](https://www.credly.com/org/amazon-web-services/badge/aws-certified-ai-practitioner) (600 × 600 RGBA) | SHA-256 `9D15292D5D90829CCF3107844384272C247F22063B71083FB57E7C72AF9D5F04` |
| `public/images/tech/*.svg` | Official SVGs from Devicon, Simple Icons, Fluent Emoji (`waving-hand.svg`), and Lucide (`mail-*.svg`) | 38 locally bundled SVGs; zero runtime icon CDNs |

## Links

[Architecture](../docs/architecture.md) · [Design system](../docs/design-system.md) · [Testing](../docs/testing.md) · [License](../LICENSE)
