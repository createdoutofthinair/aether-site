import { useEffect, useRef, useState } from 'react'
import { BookOpen, Download, Search, X } from 'lucide-react'
import { index, pdfPath, read, two, volumes, type Volume } from './guides'
import { searchPages } from './pages'

export default function FieldIndex({ volume, close }: { volume: Volume, close: () => void }) {
  const [query, setQuery] = useState('')
  const results = query.trim() ? searchPages(volume, query) : null
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  return <dialog ref={dialog} onCancel={e => { e.preventDefault(); close() }}
    onClick={e => { if (e.currentTarget === e.target) close() }} aria-labelledby="index-title">
    <div className="sheet">
      <div className="sheet-head"><h2 id="index-title">Field index</h2>
        <button className="icon" onClick={close} aria-label="Close index"><X/></button>
      </div>
      <nav className="index-tabs" aria-label="Index volumes">
        {volumes.map(v => <a href={index(v)} key={v.slug} aria-current={v === volume ? 'true' : undefined}>
          <span className="label">Vol. {v.number}</span>{v.title.join(' ')}
        </a>)}
      </nav>
      <label className="search"><Search/>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder="Search this volume" aria-label="Search this volume" />
      </label>
      {results ? <div className="matches">
        <p role="status">{results.length ? results.length + (results.length === 1 ? ' page' : ' pages') : 'No matching pages in this volume.'}</p>
        <ol className="chapters">
          {results.map(({ number, title }) => <li key={number}><a href={read(volume, number)}>
            <span className="label">{two(number)}</span><strong>{title}</strong>
          </a></li>)}
        </ol>
      </div> : <ol className="chapters">
        {volume.chapters.map(([page, title, description]) =>
          <li key={page}><a href={read(volume, page)}>
            <span className="label" aria-label={'Page ' + page}>{two(page)}</span>
            <strong>{title}</strong><span>{description}</span>
          </a></li>)}
      </ol>}
      <div className="index-foot">
        <a href={read(volume, 1)}><BookOpen/> Cover</a>
        <a href={pdfPath(volume)} download={volume.pdf}><Download/>Download PDF</a>
      </div>
    </div>
  </dialog>
}
