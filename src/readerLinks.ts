import type { PDFDocumentProxy } from 'pdfjs-dist'
import { read, type Volume } from './guides.ts'

export type Link = { name: string, href: string, rect: number[] }

// Only expose internal page destinations. The downloadable files stay intact.
export async function pageLinks(doc: PDFDocumentProxy, n: number, volume: Volume) {
  const page = await doc.getPage(n)
  const { width, height } = page.getViewport({ scale: 1 })
  const annotations = await page.getAnnotations()
  const links: Link[] = []
  for (const { rect, dest } of annotations) {
    if (!dest) continue
    const target = typeof dest === 'string' ? await doc.getDestination(dest) : dest
    if (!target) continue
    const number = 1 + (typeof target[0] === 'number' ? target[0] : await doc.getPageIndex(target[0]))
    const chapter = volume.chapters.find(([p]) => p === number)
    const name = chapter ? chapter[1] + ' · page ' + number : 'Page ' + number
    const [x0, y0, x1, y1] = rect
    const box = [x0 / width, 1 - y1 / height, (x1 - x0) / width, (y1 - y0) / height]
    links.push({ name, href: read(volume, number), rect: box })
  }
  return links
}
