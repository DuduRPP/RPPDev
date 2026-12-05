# Résumé profile architecture

Issue #5 · Requirements revision 1 · Architecture revision 1

```mermaid
flowchart LR
  Routes["Astro locale routes"] --> Page["ResumePage.astro"]
  Catalog["resume.ts: typed locale copy"] --> Page
  Page --> Content["ResumeContent.astro"]
  Catalog --> Content
  Content --> Entry["ResumeEntry.astro"]
  Orgs["Shared organization registry"] --> Entry
  Entry --> HTML["Static entry lists and readable names"]
  Assets["Local approved image assets"] --> HTML
  classDef data fill:#eee6f8,color:#222,stroke:#684d84
  classDef render fill:#e0f3eb,color:#222,stroke:#36725e
  class Catalog,Orgs,Assets data
  class Routes,Page,Content,Entry,HTML render
```

- `client/src/content/resume.ts` owns the shared display name and an exhaustive catalog keyed by `Locale`. Use named experience, education, projects and skills properties. Each entry list item has an organization ID, a localized role or program and a nonempty list of localized details. Approved localized links can carry labels and public targets. Keep metadata localized and derive titles from the shared display name.
- Keep the organization registry beside the catalog. Each organization has a stable ID and optional logo metadata with official provenance, local source paths and intrinsic dimensions. Localized organization names use the same IDs. A new organization needs a registry item and a name in each locale. A new role at an existing organization only needs an entry in each locale.
- `ResumePage.astro` renders locale-specific title and description. `ResumeContent.astro` renders introduction, links, experience, education, projects and skills in that order. Its entry sections each render a list of `ResumeEntry.astro` items. Skills explicitly owns the two AWS badges. Entry headings identify the organization, with the role or program on the next line and evidence in a short detail list.
- `ResumeEntry.astro` owns the list item markup and optional decorative image. The organization name always appears as selectable text. With approved artwork, reserve intrinsic proportions, select official theme variants through the current theme state and hide a failed image without disturbing the text. With no approved source, omit the image and its layout space. Unicamp and SiDi ship with names unless acceptable written authorization is available. [Unicamp logo rules](https://www.unicamp.br/logotipo/) · [SiDi brand manual](https://www.sidi.org.br/manual-da-marca)
- Keep English at `/`, Japanese at `/ja/` and Brazilian Portuguese at `/pt-br/`. Keep the route-selected language, native links, theme default and history restore. The static build reads the reviewed catalog and local public assets.

## Visual direction

Use the [sample résumé](../../../client/assets/resume-sample.png) for the serif name, thin rules and aligned editorial rows. Put work ahead of education. Keep the current colors, 16px body text, 65ch measure and 48rem breakpoint. Wrap the name at spaces. Below the breakpoint, stack section labels above their contents. Entry headers may wrap independently of their artwork. The focused UI/UX Pro Max search supported shrinkable text columns and wrapping long tokens. Apply the entry conventions in the [UI/UX guide](../../design-system.md).

## Avatar

Use the original desk illustration at pinned GitHub profile commit `c9afae7751ace5b7a7e8ecf89e66dafed42cd006`. The current 410 × 338 PNG matches the profile GIF poster. Crop the 1254 × 1254 source to the artwork bounds (90,147 to 1179,1104), fit it within 248 × 248 using Lanczos, then center it on a transparent 256 × 256 PNG. Render it at 64 CSS px with no crop. The preview at 64 and 128 output pixels showed cleaner outlines and full laptop and desk edges. The window and can are separate layers in the poster and are absent from the original desk illustration. Record the recipe and provenance in the client README. [Artwork provenance](https://github.com/DuduRPP/DuduRPP/blob/c9afae7751ace5b7a7e8ecf89e66dafed42cd006/assets/source/README.md) · [Original illustration](https://github.com/DuduRPP/DuduRPP/blob/c9afae7751ace5b7a7e8ecf89e66dafed42cd006/assets/source/coding-cutout.png)

## Delivery

The exact copy and candidate artwork are reviewed in the feature chat. The approved strings become the source for implementation and assertions. One client worker owns the locale catalog, component layout, style and test wiring to keep shared contracts together. The same slice can include the approved avatar and README so provenance ships with the image. An independent reviewer reviews the verified proposed commit. The coordinator checks existing CI and marks the PR ready after approval, verification and review.
