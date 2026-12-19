---
name: add-project
description: Add or promote a portfolio project in RPPDev using verified repository facts, recruiter-scan framing, tri-locale parity (en, ja, pt-BR), and the validated npm run add-project CLI.
---

# Add a project to RPPDev

Use this workflow when adding a new project card or promoting a reserved slot (`django-api`, `spring-boot-api`, or future Issue #29 placeholders) in `client/src/content/locales/{en,ja,pt-br}.ts`.

Read [references/marketability-guide.md](references/marketability-guide.md) for framing, CTA ordering, and screenshot rules. Use [client/scripts/project-template.example.json](../../../client/scripts/project-template.example.json) as the complete reference payload.

## 1. Extract verified facts only

Inspect the target repository, `README`, package manifests, CI workflows, OpenAPI specs, and live deployment URLs before drafting copy.

- Record only behaviors, stack components, constraints, and links backed by direct evidence.
- Never invent user counts, latency numbers, uptime percentages, or test coverage metrics.
- Label unfinished or planned work honestly with `badgeVariant: 'dashed'`, `In progress` / `Planned` badges, and `dashed: true` tags.
- Omit links that do not resolve to a live public `https://` endpoint.

## 2. Decide between slot promotion and a new project card

- **Promote a reserved slot** (`isPlaceholder: true` such as `django-api` or `spring-boot-api`): draft and validate the JSON spec with `--validate --strict` and `--print --strict`, then replace the slot entry in-place across `en.ts`, `ja.ts`, and `pt-br.ts`. Set `isPlaceholder: false`, update `badgeLabel` / `badgeVariant`, remove `placeholderIcon` if unneeded, and update `client/README.md` section 5 if slot notes change.
- **Add a new project card**: assign the next `FIG. 0N · <DOMAIN>` label and insert with `--write`. Do not edit `ProjectDiagram.tsx` unless introducing a bespoke one-off diagram.

## 3. Select a schematic preset or `16:10` screenshots

Every project requires at least one `kind: 'diagram'` slide (enforced by `add-project --validate`). Inside `ProjectDetailModal`, the **Architecture** tab renders each diagram slide's `gallery[].diagramKey` preset. On the Bento grid card itself, `ProjectDetailModal` passes `diagramKey={project.id}`, so custom project slugs render the `architecture` fallback schematic unless `project.id` matches a named variant in `ProjectDiagram.tsx`:

- `service`: API/client -> core service -> primary DB + cache/queue.
- `pipeline`: ingest -> transform/validate -> verify -> artifact.
- `app`: UI shell <-> state/sync -> API/store.
- `architecture`: general interface -> system core -> data/infra fallback.

Add `kind: 'screenshot'` slides only when real, cropped captures exist under `client/public/images/projects/`:

- Target `16:10` (`1280×800`) WebP or PNG, optimized under `250 KB`.
- Set local `imageSrc` starting with `/images/projects/`, localized `imageAlt`, and exact integer `width` and `height`.
- Note: the modal renders a **Screenshots (N)** tab only when at least one `kind: 'screenshot'` slide with `imageSrc` exists.

## 4. Run the `add-project` CLI workflow

Run commands from `client/` (use `npm.cmd` on Windows PowerShell with restricted script policies). Keep temporary JSON specs outside the repo or delete them before committing.

```sh
npm run add-project -- --init ../scratch-project.json
npm run add-project -- --validate ../scratch-project.json --strict
npm run add-project -- --print ../scratch-project.json --strict
npm run add-project -- --write ../scratch-project.json --strict --dry-run
npm run add-project -- --write ../scratch-project.json --strict
```

- `--init` scaffolds a starter JSON spec containing `TODO` / `REPLACE_ME` markers (passes non-strict `--validate`, fails `--strict`).
- `--validate --strict` enforces `kebab-case` `id`, `https://` URLs, `summary <= 220` chars, `2–6` tags, `2–5` highlights, screenshot metadata, tri-locale parity, and repo guardrails.
- `--print --strict` emits properly escaped TypeScript `ProjectItem` blocks for `en`, `ja`, and `pt-BR`.
- `--write --strict` refuses duplicate project IDs, checks all three locale files before editing any file, and preserves line endings.

## 5. Check tri-locale parity and repository guardrails

Write natural engineering prose in all three locales (`en`, `ja`, `pt-BR`) rather than literal word-for-word translations:

- Keep matching `tags.length`, `tag.dashed` flags, `highlights.length`, and `gallery` structural metadata (`id`, `kind`, `diagramKey`, `imageSrc`, `width`, `height`) across all three locales.
- Use `"Europe"` / `"欧州"` / `"Europa"`, never `"EU"` or `"UE"`.
- Use masculine `"no SiDi"` in Portuguese, never feminine `"na SiDi"`.
- Use plain `"Resume"` in English, never accented `"résumé"` or `"resumé"`.
- Use `https://` URLs and locally bundled `/images/...` assets only.

## 6. Verify and cross-check

From `client/`:

```sh
npm run build
npm test
npm run test:e2e
ASTRO_BASE_PATH=/RPPDev/ npm run build
ASTRO_BASE_PATH=/RPPDev/ npm test
```

PowerShell base-path check:

```powershell
$env:ASTRO_BASE_PATH='/RPPDev/'; npm.cmd run build; npm.cmd test; Remove-Item Env:ASTRO_BASE_PATH
```

If adding a net-new project card or changing a reserved slot's `id`, update the pinned project-card assertions in `client/tests/portfolio.test.mjs` (`#projects [data-project-card]` slug list) and `client/tests/browser/portfolio-layout.spec.ts` (`#projects [data-project-card]` count).

If the user also asks to feature the project on the printable Resume or activity snapshot, update `resumeSheet.projectsRows` in `locales/*.ts` or `client/src/content/github-activity.ts` separately. Delete any temporary JSON spec before staging files.
