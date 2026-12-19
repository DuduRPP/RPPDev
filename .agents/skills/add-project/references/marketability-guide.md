# Portfolio Project Marketability Guide

Recruiters and hiring managers scan a project card for **10–20 seconds** before deciding whether to open the detail modal or click GitHub. Lead with concrete engineering value and keep every claim verifiable.

## 1. Card scan hierarchy

| Field | Goal | Target |
| --- | --- | --- |
| `figureLabel` | Signal domain fast | `FIG. 0N · <DOMAIN>` (e.g., `DISTRIBUTED API`, `DATA PIPELINE`, `CLI TOOL`) |
| `badgeLabel` / `badgeVariant` | Honest status | `Featured` / `Shipped` (`accent`), `In progress` / `AWS planned` (`dashed`), archived/internal (`muted`) |
| `title` | Memorable, concise name | 2–4 words; avoid generic subtitles |
| `summary` | Outcome-first elevator pitch | `<= 220` chars: what it does, primary mechanism, and real delivery state |
| `tags` | High-signal tech stack scan | `2–6` tags ordered: **runtime/language → framework → data/infra → key trait** |

Mark unshipped or planned stack items with `dashed: true` so the card communicates status honestly at a glance.

## 2. Modal technical breakdown

Write each section for an engineer reviewing architectural judgment:

- **`overview`**: One to two sentences stating the deliverable and target user or workflow.
- **`problem`**: The concrete failure mode, reliability constraint, or workflow friction solved.
- **`architecture`**: Core components, data boundaries, and at least one deliberate trade-off (why this approach instead of the simpler alternative).
- **`highlights`** (`2–5` bullets): Verifiable outcomes, invariants, CI checks, or test guarantees. Avoid filler words like *scalable*, *cutting-edge*, *robust*, or *seamless* unless paired with concrete mechanisms.

## 3. CTA link hierarchy

`ProjectDetailModal` renders buttons in a fixed visual hierarchy. Configure only verified `https://` links returning HTTP `200` (or valid store/repo pages):

1. `website` (`Live Website`) — filled primary button when present.
2. `repo` (`GitHub Repo`) — primary when no `website` exists; secondary beside `website`.
3. `googlePlay` (`Google Play`) — secondary button for Android releases.
4. `appStore` (`App Store`) — secondary button for iOS releases.
5. `docs` (`Docs`) — secondary button for OpenAPI, architecture, or user docs.

## 4. Visual selection: schematic presets vs. screenshots

Bento grid cards pass `project.id` to `ProjectDiagram.tsx` (rendering the `'architecture'` fallback schematic for custom project slugs), while the detail modal's **Architecture** tab renders each diagram slide's `gallery[].diagramKey`. Include at least one `kind: 'diagram'` slide using the closest built-in preset:

| Preset | Best for | Flow shown |
| --- | --- | --- |
| `service` | Backend REST/gRPC APIs, microservices, workers | `Client / API` → `Service Core` → `Primary DB` + `Cache · Queue` |
| `pipeline` | CI/CD automation, ETL jobs, build/agent runners | `Ingest` → `Transform` → `Verify` → `Artifact` |
| `app` | Web, desktop, or mobile client applications | `UI Shell` ↔ `State · Sync` → `API · Store` |
| `architecture` | Multi-module tools, libraries, or custom fallback | `Interface` → `System Core` → `Data · Infra` |

### Screenshot checklist (`kind: 'screenshot'`)

- Capture at `1280×800` (`16:10` aspect ratio) with clean sample data and zero secrets or personal tokens.
- Export optimized WebP (or PNG) under `client/public/images/projects/<slug>-<view>.webp` (`< 250 KB`).
- Provide accurate integer `width` and `height` and descriptive localized `imageAlt` text for screen readers.
- Prefer one decisive UI or API-explorer capture over a cluttered collage.

## 5. Before / after rewrite examples

### Card summary

- **Weak:** *"A modern, scalable Django REST API built with best practices to robustly manage transactions and webhooks."*
- **Strong:** *"Idempotent webhook ingestion and double-entry ledger API built with PostgreSQL uniqueness constraints, structured retries, and OpenAPI CI checks."*

### Highlight bullet

- **Weak:** *"Implemented comprehensive testing and seamless CI/CD."*
- **Strong:** *"OpenAPI contract generated and checked in CI alongside containerized PostgreSQL integration tests."*
