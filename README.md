# AETHER · 3D game engine

The React, TypeScript and Vite site for AETHER, a browser 3D engine using C++, WebAssembly and WebGPU. The site presents Unified Planet build 175. Engine and Studio are under development. All navigation stays within the site. No engine services or account are required to read the site.

## Sections

| Route | Contents |
| --- | --- |
| `#/overview` | Select a scene and explore its engine systems |
| `#/engine` | Eight engine systems with current boundaries, tests and guide links |
| `#/studio` | Ten workspaces and test scenarios with instructions and expected observations |
| `#/roadmap` | Current evidence and a two-week starting plan |
| `#/roadmap/games` | Five release concepts, staffing assumptions and scope decisions |
| `#/roadmap/engine/E04` | Physics and traversal in the twelve-part engine plan |
| `#/roadmap/server/S03` | Prediction and reconciliation in the nine-part server plan |
| `#/roadmap/capacity` | Editable snapshot bandwidth and instance model |

[Read the complete engineering roadmap](ROADMAP.md). The plan proposes work and acceptance criteria. The server milestones and game concepts are prospective. Edit `src/plan.ts` or `src/planning.ts` and run `npm run roadmap` to update the Markdown copy. The same content powers the site download.

## Field guides

| Volume | Pages | Section | Original |
| --- | ---: | --- | --- |
| 01 · Universe & World Engine | 45 | `#/world` | [AETHER-Field-Guide.pdf](public/guides/AETHER-Field-Guide.pdf) |
| 02 · Motion Control & Physics | 34 | `#/motion` | [AETHER-Motion-Control-and-Physics.pdf](public/guides/AETHER-Motion-Control-and-Physics.pdf) |
| 03 · Aether Human & Performance | 36 | `#/human` | [AETHER-Human-and-Performance.pdf](public/guides/AETHER-Human-and-Performance.pdf) |

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm run verify
npm run preview
```

Verification checks routes, plan coverage, capacity estimates and the roadmap export. The build type-checks the source and writes the site to `dist/`. The tests verify each PDF’s checksum, render all 115 pages, check internal destinations and chapter starts, and confirm the reader exposes only internal page links. Downloads retain the original PDF annotations. Run `npm test` to check the source PDFs before building.

Publish the contents of `dist/` on a static HTTP host. Serve `.mjs` as JavaScript and `.pdf` as PDF. The Vite base is relative and routes use URL fragments, so project paths such as `/aether-site/` work without rewrite rules.

## Explore

- Select a volume, open the field index with **I**, or use the amber marker to jump to Nerea’s catalogue entry or Mira’s climb.
- Search the selected volume by subject. Switch the volume in the index to reuse a search.
- Use **←** and **→** to switch volumes or turn pages. Swipe an unzoomed page, enter a page number, or follow internal PDF page links. **Esc** closes the index or reader.
- Link directly to a page, for example `#/motion/page/12`. The reader loads PDF.js and the selected PDF on demand. On portrait phones, the page is followed by the guide’s main prose and headings at reading size. The illustration retains the original tables, labels and diagrams.
- Ambient audio is optional and starts muted.

## Update an edition

The chapter starts and cover copy live in `src/guides.ts`. If replacing a PDF, refresh its checksum in `test/guides.mjs`, update the chapter metadata, and run `python scripts/extract.py` with PyMuPDF installed to regenerate `src/pages.json`. Check the extracted headings and prose against the new edition. Python is only needed for this editorial step.
