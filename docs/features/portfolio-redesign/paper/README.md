# Offline Paper prototype archive (`RPPDev`)

Offline snapshot of the `RPPDev` Paper design file (`https://app.paper.design/file/01M93DE0MYH8ZJCVRJTZMPJRQX/p-1-0`, exported `2026-12-06`, `3,019` nodes across `8` artboards) for [Issue #27](https://github.com/DuduRPP/RPPDev/issues/27).

Use this directory whenever Paper MCP is unavailable, offline, or rate-limited.

## Contents

- [manifest.json](manifest.json): File metadata, canvas coordinates (`worldX`, `worldY`, `width`, `height`), font list, and artboard index.
- [tokens.json](tokens.json) and [tokens.css](tokens.css): Design tokens exported directly from Paper (`tokensHash: 6abd3253`).
- `artboards/*.jpg`: Full-artboard visual renders (`1x` JPG) of all 8 artboards.
- `trees/*.txt`: Compact layer-tree hierarchies (depth `5`) for fast structural orientation.
- `jsx/*.jsx`: Portable inline-style JSX exports for all 8 artboards (`includeNodeIds: false`, local paths normalized).

## Source of truth note

- Treat the **six `rev5` screen artboards** below plus [docs/design-system.md](../../../design-system.md) (rev 6) and [architecture.md](../architecture.md) (rev 4) as authoritative.
- `design-system-board` (`rev3`) and `rev4-options-board` (`rev4`) are preserved as **archival** decision records (font pairing A to D comparisons and Hero/Avatar/GitHub option comparisons).

## Artboards

| Artboard | Revision | Role | Size (px) | Visual | Layer tree | Portable JSX |
| --- | --- | --- | --- | --- | --- | --- |
| `portfolio-redesign / desktop-light` | `rev5` | Authoritative | `1280 x 3945` | [desktop-light.jpg](artboards/desktop-light.jpg) | [desktop-light.txt](trees/desktop-light.txt) | [desktop-light.jsx](jsx/desktop-light.jsx) |
| `portfolio-redesign / desktop-dark` | `rev5` | Authoritative | `1280 x 3784` | [desktop-dark.jpg](artboards/desktop-dark.jpg) | [desktop-dark.txt](trees/desktop-dark.txt) | [desktop-dark.jsx](jsx/desktop-dark.jsx) |
| `portfolio-redesign / mobile-light` | `rev5` | Authoritative | `390 x 5049` | [mobile-light.jpg](artboards/mobile-light.jpg) | [mobile-light.txt](trees/mobile-light.txt) | [mobile-light.jsx](jsx/mobile-light.jsx) |
| `portfolio-redesign / mobile-dark` | `rev5` | Authoritative | `390 x 5051` | [mobile-dark.jpg](artboards/mobile-dark.jpg) | [mobile-dark.txt](trees/mobile-dark.txt) | [mobile-dark.jsx](jsx/mobile-dark.jsx) |
| `portfolio-redesign / resume-print` | `rev5` | Authoritative | `920 x 1256` | [resume-print.jpg](artboards/resume-print.jpg) | [resume-print.txt](trees/resume-print.txt) | [resume-print.jsx](jsx/resume-print.jsx) |
| `portfolio-redesign / states-and-ja` | `rev5` | Authoritative | `1280 x 928` | [states-and-ja.jpg](artboards/states-and-ja.jpg) | [states-and-ja.txt](trees/states-and-ja.txt) | [states-and-ja.jsx](jsx/states-and-ja.jsx) |
| `portfolio-redesign / design-system-board` | `rev3` | Archival | `1920 x 2205` | [design-system-board.jpg](artboards/design-system-board.jpg) | [design-system-board.txt](trees/design-system-board.txt) | [design-system-board.jsx](jsx/design-system-board.jsx) |
| `portfolio-redesign / rev4-options-board` | `rev4` | Archival | `1920 x 1471` | [rev4-options-board.jpg](artboards/rev4-options-board.jpg) | [rev4-options-board.txt](trees/rev4-options-board.txt) | [rev4-options-board.jsx](jsx/rev4-options-board.jsx) |

## How future agents should use this archive

1. Read [docs/design-system.md](../../../design-system.md) for active tokens, accessibility rules, and confirmed decisions (`Option A`, `H1`, `G1`, `M1`).
2. Inspect the `artboards/*.jpg` images directly to verify visual hierarchy, spacing, and dark/light parity.
3. Read `trees/*.txt` for quick layout structure, or `jsx/*.jsx` for exact inline colors, typography, spacing, and SVG markup without calling Paper MCP.
4. When Paper MCP is available again, `manifest.json` lists the live file URL, page ID, and artboard coordinates so changes can be synced back without overlapping existing frames.
