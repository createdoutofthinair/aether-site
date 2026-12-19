import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, ZoomIn, ZoomOut, Scan } from 'lucide-react'
import { getDocument, GlobalWorkerOptions, TextLayer, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist'
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { pdfPath, read, two, type Volume } from './guides'
import { pages } from './pages'
import './reader.css'

GlobalWorkerOptions.workerSrc = worker

type Link = { name: string, href: string, rect: number[], external: boolean }

async function pageLinks(doc: PDFDocumentProxy, n: number, volume: Volume) {
  const page = await doc.getPage(n)
  const { width, height } = page.getViewport({ scale: 1 })
  const annotations = await page.getAnnotations()
  const links: Link[] = []
  for (const { rect, url, dest } of annotations) {
    const [x0, y0, x1, y1] = rect
    const box = [x0 / width, 1 - y1 / height, (x1 - x0) / width, (y1 - y0) / height]
    if (url?.startsWith('https://')) {
      links.push({ name: url, href: url, rect: box, external: true })
    } else if (dest) {
      const target = typeof dest === 'string' ? await doc.getDestination(dest) : dest
      if (!target) continue
      const number = 1 + (typeof target[0] === 'number' ? target[0] : await doc.getPageIndex(target[0]))
      const chapter = volume.chapters.find(([p]) => p === number)
      const name = chapter ? chapter[1] + ' · page ' + number : 'Page ' + number
      links.push({ name, href: read(volume, number), rect: box, external: false })
    }
  }
  return links
}

export default function Reader({ volume, page }: { volume: Volume, page: number }) {
  const [doc, setDoc] = useState<PDFDocumentProxy>()
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(0)
  const [links, setLinks] = useState<Link[]>([])
  const [zoom, setZoom] = useState(1)
  const [size, setSize] = useState(0)
  const viewport = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number, y: number } | null>(null)

  useEffect(() => {
    let cancelled = false
    const task = getDocument({ url: pdfPath(volume) })
    task.promise.then(pdf => { if (!cancelled) setDoc(pdf) })
      .catch(() => { if (!cancelled) setFailed(true) })
    return () => { cancelled = true; void task.destroy() }
  }, [volume])
  useEffect(() => {
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize(Math.floor(Math.min(width, height * Math.SQRT2)))
    })
    resize.observe(viewport.current!)
    return () => resize.disconnect()
  }, [])
  useEffect(() => {
    if (!doc || !size) return
    const target = canvas.current!
    const layer = text.current!
    const container = viewport.current!
    let cancelled = false
    let render: RenderTask | undefined
    let words: TextLayer | undefined
    const pdf = doc
    async function draw() {
      const source = await pdf.getPage(page)
      if (cancelled) return
      const scale = size * zoom / source.getViewport({ scale: 1 }).width
      const view = source.getViewport({ scale })
      const dpr = Math.min(Math.max(1.5, window.devicePixelRatio), 4096 / view.width)
      target.width = Math.ceil(view.width * dpr)
      target.height = Math.ceil(view.height * dpr)
      layer.replaceChildren()
      layer.style.setProperty('--total-scale-factor', String(scale))
      render = source.render({ canvas: target, viewport: view, transform: [dpr, 0, 0, dpr, 0, 0] })
      words = new TextLayer({ textContentSource: source.streamTextContent(), container: layer, viewport: view })
      const [hotspots] = await Promise.all([pageLinks(pdf, page, volume), render.promise, words.render()])
      if (cancelled) return
      setLinks(hotspots)
      setReady(page)
      container.scrollTo(0, 0)
    }
    setFailed(false)
    draw().catch(error => {
      if (!cancelled) {
        console.error('Could not render guide', error)
        setFailed(true)
      }
    })
    return () => { cancelled = true; render?.cancel(); words?.cancel() }
  }, [doc, size, zoom, page, volume])

  const copy = pages[volume.slug][page - 1]
  const chapter = volume.chapters.findLast(([start]) => start <= page)?.[1] ?? (page === 1 ? 'Cover' : 'Field index')
  function turn(step: number) {
    if (page + step > 0 && page + step <= volume.pages) location.hash = read(volume, page + step)
  }

  return <main className="reader" aria-label={volume.title.join(' ')}>
    <div className={zoom === 1 ? "viewport fitted" : "viewport"} ref={viewport}
      onTouchStart={e => {
        const t = e.touches[0]
        touch.current = zoom === 1 && e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
      }}
      onTouchEnd={e => {
        if (!touch.current) return
        const dx = e.changedTouches[0].clientX - touch.current.x
        const dy = e.changedTouches[0].clientY - touch.current.y
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) turn(dx < 0 ? 1 : -1)
        touch.current = null
      }}>
      <div className="paper" style={{ width: size * zoom, visibility: failed || ready !== page ? 'hidden' : 'visible' }}>
        <canvas aria-hidden="true" ref={canvas}/>
        <div ref={text} className="page-text"/>
        {links.map(({ name, href, rect: [x, y, w, h], external }, i) =>
          <a key={i} href={href} title={name} aria-label={name} target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            style={{ left: x * 100 + '%', top: y * 100 + '%', width: w * 100 + '%', height: h * 100 + '%' }}/>)}
      </div>
      {ready === page && !failed && zoom === 1 && <article className="prose">
        <div className="label">Vol. {volume.number} <b>/</b> {chapter}</div>
        <h1>{copy.title}</h1>
        {page === 1 && <><p>{volume.subtitle}</p><a className="action primary" href={read(volume, 2)}>Field index</a></>}
        {page === 2 ? volume.chapters.map(([start, title]) =>
          <a className="mobile-chapter" key={start} href={read(volume, start)}>
            <span className="label">{two(start)}</span>{title}
          </a>) : copy.notes.map((note, i) => 'heading' in note
            ? <h2 key={i}>{note.heading}</h2> : <p key={i}>{note.body}</p>)}
      </article>}
    </div>
    {failed ? <div className="busy" role="alert">This page could not be displayed. <a href={pdfPath(volume)}>Open the original PDF</a></div>
      : ready !== page && <div className="busy label" role="status">Opening page {two(page)}…</div>}
    <div className="toolbar">
      <div className="chapter label" aria-live="polite">Vol. {volume.number} <b>/</b> {chapter}</div>
      <div className="turn">
        <button className="step" disabled={page === 1} aria-label="Previous page" onClick={() => turn(-1)}><ChevronLeft/></button>
        <span className="label">
          <input key={page} aria-label="Page number" inputMode="numeric" defaultValue={two(page)} maxLength={2}
            onFocus={e => e.currentTarget.select()}
            onKeyDown={e => {
              if (e.key === 'Escape') e.currentTarget.value = two(page)
              if (e.key === 'Enter' || e.key === 'Escape') e.currentTarget.blur()
            }}
            onBlur={e => {
              const next = Number(e.currentTarget.value)
              e.currentTarget.value = two(page)
              if (Number.isInteger(next) && next >= 1 && next <= volume.pages) location.hash = read(volume, next)
            }}/>
          <b>/</b>{two(volume.pages)}
        </span>
        <button className="step" disabled={page === volume.pages} aria-label="Next page" onClick={() => turn(1)}><ChevronRight/></button>
      </div>
      <div className="tools">
        <button className="icon" disabled={zoom === 1} title="Zoom out" aria-label="Zoom out" onClick={() => setZoom(zoom - .5)}><ZoomOut/></button>
        <button className="icon fit" disabled={zoom === 1} title="Fit page" aria-label="Fit page" onClick={() => setZoom(1)}><Scan/></button>
        <button className="icon" disabled={zoom === 4} title="Zoom in" aria-label="Zoom in" onClick={() => setZoom(zoom + .5)}><ZoomIn/></button>
        <a className="icon" href={pdfPath(volume)} download={volume.pdf} title="Download PDF" aria-label="Download PDF"><Download/></a>
      </div>
    </div>
  </main>
}
