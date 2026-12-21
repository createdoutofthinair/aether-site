import { strict as assert } from 'node:assert'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { home, index, parseRoute, pdfPath, read, volumes } from '../src/guides.ts'
import { pageLinks } from '../src/readerLinks.ts'

const checksums = {
  'AETHER-Human-and-Performance.pdf': 'b8c55d1f10507fe026edbe43fd7d0e78471c2100057c25a2eff1c5e8af9f53d2',
  'AETHER-Field-Guide.pdf': '6f5a4d2d5d8233a53bbb7e39649d8c10c0fa43ab1c98af1074407f50ddbb0a96',
  'AETHER-Motion-Control-and-Physics.pdf': '0d2a1164c7bc58e23328891b0651ff8bdeb8f6d258cf9d888fd399a94610f6d4',
}
const root = new URL(process.argv[2] === 'dist' ? '../dist/' : '../public/', import.meta.url)
const pages = JSON.parse(await readFile(new URL('../src/pages.json', import.meta.url), 'utf8'))
assert.equal(parseRoute('').volume, volumes[0])

for (const volume of volumes) {
  assert.equal(parseRoute(home(volume)).volume, volume)
  assert.ok(parseRoute(index(volume)).showIndex)
  assert.equal(parseRoute(read(volume, 1000)).page, volume.pages)
  assert.equal(parseRoute(read(volume, -1)).page, 1)
  const data = await readFile(new URL(pdfPath(volume), root))
  assert.equal(createHash('sha256').update(data).digest('hex'), checksums[volume.pdf])
  const task = getDocument({ data: new Uint8Array(data),
    standardFontDataUrl: new URL('../node_modules/pdfjs-dist/standard_fonts/', import.meta.url).pathname,
  })
  try {
    const pdf = await task.promise
    assert.equal(pdf.numPages, volume.pages)
    assert.equal(pages[volume.slug].length, pdf.numPages)
    assert.ok(pages[volume.slug].every(entry => entry.title))
    let internal = 0, external = 0
    const indexPages = new Set()
    for (let n = 1; n <= pdf.numPages; n++) {
      const current = parseRoute(read(volume, n))
      assert.equal(current.page, n)
      assert.equal(current.volume, volume)
      const page = await pdf.getPage(n)
      const viewport = page.getViewport({ scale: 0.6 })
      assert.ok(Math.abs(viewport.width / viewport.height - Math.SQRT2) < 0.001)
      const image = pdf.canvasFactory.create(Math.ceil(viewport.width), Math.ceil(viewport.height))
      await page.render({ canvas: image.canvas, canvasContext: image.context, viewport }).promise
      pdf.canvasFactory.destroy(image)
      assert.ok((await page.getTextContent()).items.length > 0)
      const expectedLinks = []
      for (const { dest, url } of await page.getAnnotations()) {
        if (url) {
          assert.equal(new URL(url).protocol, 'https:')
          external++
        } else {
          const target = typeof dest === 'string' ? await pdf.getDestination(dest) : dest
          assert.ok(target)
          const pageNumber = 1 + (typeof target[0] === 'number' ? target[0] : await pdf.getPageIndex(target[0]))
          assert.ok(pageNumber > 0 && pageNumber <= volume.pages)
          if (n === 2) indexPages.add(pageNumber)
          expectedLinks.push(read(volume, pageNumber))
          internal++
        }
      }
      const links = await pageLinks(pdf, n, volume)
      assert.deepEqual(links.map(link => link.href), expectedLinks, volume.pdf+' p. '+n)
      for (const { href } of links) assert.ok(href.startsWith('#/'+volume.slug+'/page/'))
      page.cleanup()
    }
    for (const [page, chapter] of volume.chapters) assert.ok(indexPages.has(page), chapter)
    console.log(volume.pdf, { pages: pdf.numPages, chapters: volume.chapters.length, internal, external })
  } finally { await task.destroy() }
}
