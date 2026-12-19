# AETHER · Technical Field Guides

A React and TypeScript single-page site for Maxwell Pierce’s two illustrated guides. Vite builds a static site with local fonts, engine imagery and the original interactive PDFs.

| Volume | Pages | Section | Original |
| --- | ---: | --- | --- |
| 01 · Universe & World Engine | 45 | `#/world` | [AETHER-Field-Guide.pdf](public/guides/AETHER-Field-Guide.pdf) |
| 02 · Motion Control & Physics | 34 | `#/motion` | [AETHER-Motion-Control-and-Physics.pdf](public/guides/AETHER-Motion-Control-and-Physics.pdf) |

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm run build
npm test -- dist
npm run preview
```

The build type-checks the source and writes the site to `dist/`. The tests verify each PDF’s checksum, render all 79 pages, check internal destinations and chapter starts, and validate the shape of external links. They make no requests to external destinations. Run `npm test` to check the source PDFs before building.

Publish the contents of `dist/` on a static HTTP host. Serve `.mjs` as JavaScript and `.pdf` as PDF. The Vite base is relative and routes use URL fragments, so project paths such as `/aether-site/` work without rewrite rules.

## Explore

- Select a volume, open the field index with **I**, or use the amber marker to jump to Nerea’s catalogue entry or Mira’s climb.
- Search the selected volume by subject. Switch the volume in the index to reuse a search.
- Use **←** and **→** to switch volumes or turn pages. Swipe an unzoomed page, enter a page number, or use the original PDF hotspots. **Esc** closes the index or reader.
- Link directly to a page, for example `#/motion/page/12`. The reader loads PDF.js and the selected PDF on demand. On portrait phones, the page is followed by the guide’s main prose and headings at reading size. The illustration retains the original tables, labels and diagrams.
- Ambient audio is optional and starts muted.

## Update an edition

The chapter starts and cover copy live in `src/guides.ts`. If replacing a PDF, refresh its checksum in `test/guides.mjs`, update the chapter metadata, and run `python scripts/extract.py` with PyMuPDF installed to regenerate `src/pages.json`. Check the extracted headings and prose against the new edition. Python is only needed for this editorial step.
