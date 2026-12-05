# Résumé positioning architecture

Issue #16 · Requirements revision 3 · Architecture revision 3 · Approved (https://github.com/DuduRPP/RPPDev/issues/16#issuecomment-7420595000)

```mermaid
flowchart LR
  Catalog["resume.ts localized copy"] --> Content["ResumeContent.astro"]
  Routes["Existing static locale routes and ResumePage.astro"] --> Content
  Content --> Entry["ResumeEntry.astro"]
  Content --> Avatar["Avatar, motion preference and pause button"]
  Assets["Local GIF and poster"] --> Avatar
  CSS["global.css"] --> Avatar
  CSS --> Entry
  classDef data fill:#eee6f8,color:#222,stroke:#684d84
  classDef render fill:#e0f3eb,color:#222,stroke:#36725e
  class Catalog,Assets,CSS data
  class Routes,Content,Entry,Avatar render
```

## Content and scope

- Put the approved wording in the existing typed locale catalog. Private copy revision 1 accompanies this revision. Render the three Samsung engagements as three detail items under one SiDi internship. Retain the shared entry structure and the existing organization names, role labels, locale paths, headings and appearance controls.
- The October 2025 SiDi start date through December 2026 supports over one year of software development experience, including the internship. The opening uses the requested professional description. The Experience role remains the actual internship title. The 100,000 monthly active users refer to the Windows application.
- Backend API work appears in Projects. High-performance distributed systems appear as a focus area, alongside the specific synchronization and SQL work. AI engineering is a study area. The Shamu entry describes agent-assisted development workflows.
- Keep the raw private folder external. The implementation receives the approved public strings only. Keep metadata in the existing localized catalog, with the accompanying copy as the approved description. Keep the existing title and name.

## Composition and artwork

- Keep the serif name, current themes, 65ch prose measure and 48rem section breakpoint from the résumé guide and sample. Use the avatar as the only animated element. At phone widths below 36rem stack the image above the left-aligned name, starting at 112 CSS px wide. From 36rem place the avatar alongside the name in the existing header. Scale the image to 160 CSS px at 48rem and above. Use a 410:338 intrinsic ratio, automatic height and no crop. Preserve the full desk, laptop, window and original transparency.
- Vendor the exact public profile GIF in `client/public/images/coding-avatar.gif`. Verified Git blob `08c6b2c022706f7ae8660cc6412fd94102069ab7`, 4,927,518 bytes, 410 × 338, 270 frames, 18 seconds per loop. Use its transparent first frame as the matching PNG poster. A resized 256px trial grew to 5,881,477 bytes. A smaller 192px trial measured 2,674,378 bytes with reduced palette and high-DPI resolution. The proposed asset is the exact original. Record its transfer cost and provenance in the client README.
- Start with the small poster in static HTML. After initialization, load the local GIF once for the introduction when scripting is available and the motion preference allows animation. Use the poster for reduced motion and when JavaScript is unavailable. Honor a live change to reduced motion. Give visitors a localized keyboard-operable button to pause the loop or play it from the start. A visitor's pause remains effective for that page visit. Keep the poster when the GIF fails. Reserve matching dimensions for each state. All three routes reuse one URL, allowing reuse from the browser cache under the host's cache policy.
- Keep the shared `ResumeEntry.astro` structure and render SiDi and Unicamp as localized text headings. Leave both optional logo slots empty for this delivery. Preserve the optional logo renderer for future use.

## AWS certification badges

- Remove `background: #fff` from `.badge-image` in `client/src/styles/global.css`. The existing 48 CSS px images expose the current theme surface through their transparent corners. Both original Credly PNGs are 600 × 600 RGBA, with corner alpha 0 and alpha values spanning 0–255. Preserve their bytes, dimensions, labels and existing Credly issuer link targets. Keep the current badge layout.

## Delivery

One implementation worker owns the client paths and feature records. Apply the client pack's Impeccable, Web Design Guidelines and Webapp Testing passes to the implemented preview. Update the relevant avatar guidance in the feature record and client README. Run existing CI and commission an independent review on the exact PR head. The maintainer decides when to merge. GitHub Project sync remains pending on `read:project`.
