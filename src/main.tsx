import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BookOpen, ChevronLeft, ChevronRight, Download, List, Maximize, Minimize, X,
} from 'lucide-react'
import { home, index, parseRoute, pdfPath, read, two, volumes, type Volume } from './guides'
import { Sound } from './Sound'
import './styles.css'
import { Engine, Studio, Overview, Navigation, SiteFooter } from './Portal'
const Roadmap = lazy(() => import('./Roadmap'))

const FieldIndex = lazy(() => import('./FieldIndex'))
const Reader = lazy(() => import('./Reader').catch(() => ({
  default: ({ volume }: Selection) => <main className="busy" role="alert">
    <p>The reader couldn’t load in this browser.</p>
    <a className="action" download={volume.pdf} href={pdfPath(volume)}><Download/>Download PDF</a>
  </main>,
})))
type Selection = { volume: Volume }

function Fullscreen() {
  const [active, setActive] = useState(!!document.fullscreenElement)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    const changed = () => setActive(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', changed)
    return () => document.removeEventListener('fullscreenchange', changed)
  }, [])
  if (!document.fullscreenEnabled || unavailable) return null
  const label = active ? 'Exit fullscreen' : 'Enter fullscreen'
  return <button className="icon" title={label} aria-label={label} onClick={async () => {
    try {
      if (active) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { setUnavailable(true) }
  }}>{active ? <Minimize/> : <Maximize/>}</button>
}

function Header({ volume, reading, section }: Selection & { reading: boolean, section: string }) {
  return <header className="top">
    <a className="brand" href="#/overview" aria-label="AETHER home">
      <img src="./lockup.png" width="1818" height="450" alt="AETHER — Worlds from imagination"/>
    </a>
    <nav aria-label="Site navigation">
      {!reading && <Navigation current={section}/>}
      {section==='world' &&
      <a className="index-link label" aria-label="Field index" href={index(volume)} aria-haspopup="dialog">
        <List/><span>Field index</span>
      </a>}
      <span className="divider"/>
      <Sound/>
      <Fullscreen/>
      {reading && <a className="icon" href={home(volume)} title="Close reader" aria-label="Close reader"><X/></a>}
    </nav>
  </header>
}

function Scene({ volume }: Selection) {
  const world = volume === volumes[0]
  return <div key={volume.slug} className={'scene ' + volume.slug}>
    {world ? <div className="globe">
      <img className="planet" src="./nerea.jpg" alt="Nerea seen from orbit" width="1570" height="960"/>
      <svg className="orbit" viewBox="0 0 1000 1000" fill="none" aria-hidden="true">
        <g transform="rotate(-24 500 500)" strokeWidth="1.1" stroke="#88cdfa">
          <circle cx="500" cy="500" r="459" opacity=".3" strokeDasharray="2 9" />
          <circle cx="500" cy="500" r="480" opacity=".16" />
          <path opacity=".5" d="M108 454 C-256 497 -311 640 500 640 C1311 640 1256 497 892 454"/>
          <path opacity=".2" d="M108 450 C-306 497 -354 658 500 658 C1354 658 1306 497 892 450"/>
          <circle fill="#aaf3ff" cx="117" cy="623" r="4.3"/>
          <circle fill="#aaf3ff" cx="928" cy="284" r="4.3"/>
          <path d="M500 12v16 M500 972v16 M12 500h16 M972 500h16"/>
        </g>
      </svg>
      <a className="beacon" href={read(volume, 9)} title="Open the home system catalogue">
        <span className="target"/><span className="leader"/>
        <span className="site-label label">Nerea</span>
      </a>
    </div> : volume.slug === 'human' ? <div className="woodland portrait">
      <img src="./rowan.jpg" alt="Rowan in three-quarter view"/>
    </div> : <div className="woodland">
      <img src="./ridge.jpg" alt="Mira climbing a hillside in Mountain Valley"/>
      <a className="beacon" href={read(volume, 12)} title="Open the ridge climb">
        <span className="target"/><span className="leader"/>
        <span className="site-label label">Mira</span>
      </a>
    </div>}
  </div>
}

function SelectionScreen({ volume }: Selection) {
  function cycle(step: number) {
    const next = (volumes.indexOf(volume) + volumes.length + step) % volumes.length
    location.hash = home(volumes[next])
  }
  return <main className="menu">
    <section className="hero" aria-label="Selected volume" aria-live="polite">
      <div key={volume.slug} className="hero-copy">
        <div className="eyebrow label">
          <i className="marks" aria-hidden="true"/> Vol. {volume.number} <span>/</span> {volume.system}
        </div>
        <h1>{volume.title[0]}<br/>{volume.title[1]}</h1>
        <p>{volume.subtitle}</p>
        <div className="actions">
          <a className="action primary" href={read(volume, 1)}><BookOpen/>Read volume</a>
          <a className="action" download={volume.pdf} href={pdfPath(volume)}><Download/>Download PDF</a>
        </div>
      </div>
    </section>
    <section className="library" aria-label="Select a volume">
      <div className="shelf">
        <h2 className="label">Technical field guides</h2>
        <div className="rule"/>
        <div className="switch">
          <button className="step" title="Previous volume (←)" aria-label="Previous volume" onClick={() => cycle(-1)}><ChevronLeft/></button>
          <span className="label">{volume.number} <b>/</b> {two(volumes.length)}</span>
          <button className="step" title="Next volume (→)" aria-label="Next volume" onClick={() => cycle(1)}><ChevronRight/></button>
        </div>
      </div>
      <div className="cards">
        {volumes.map(v => <a className="card" key={v.slug} href={home(v)}
          aria-current={volume === v ? 'true' : undefined}>
          <img src={'./' + v.photo} alt=""/>
          <div className="card-info">
            <div className="label"><strong>Volume {v.number}</strong> <b>/</b> {v.pages} pages</div>
            <h3>{v.title.join(' ')}</h3>
          </div>
        </a>)}
      </div>
    </section>
    <footer className="end label">
      <span>Maxwell Pierce <b>/</b> Engine tech preview</span>
      <span>WebGPU <b>/</b> C++ <b>/</b> WebAssembly</span>
    </footer>
  </main>
}

function readRoute() {
  const [, id, selected = '', detail = ''] = location.hash.split('/')
  const section = volumes.some(v => v.slug === id) ? 'world' :
    ['engine','studio','roadmap'].includes(id) ? id : 'overview'
  return { ...parseRoute(section === 'world' ? location.hash : ''), section, selected, detail }
}

function App() {
  const [route, setRoute] = useState(readRoute)
  const previous = useRef(route.showIndex ? { ...route, showIndex: false } : route)
  const { volume, page, showIndex } = route
  const visible = showIndex ? previous.current : route

  useEffect(() => {
    function changed() {
      const next = readRoute()
      if (!next.showIndex) previous.current = next
      const detailChange = next.section === route.section &&
        (['studio','engine'].includes(next.section) && next.selected || next.section==='roadmap' && next.detail)
      if (detailChange) {
        requestAnimationFrame(() => {
          const area = document.querySelector<HTMLElement>('.workbench')
          if (!area) return
          if (window.innerWidth < 851) area.querySelector('.detail')?.scrollIntoView()
          else if (area.getBoundingClientRect().top < 0) area.scrollIntoView()
        })
      } else if (!next.showIndex) window.scrollTo(0, 0)
      setRoute(next)
    }
    window.addEventListener('hashchange', changed)
    return () => window.removeEventListener('hashchange', changed)
  }, [route.section])
  useEffect(() => {
    if (route.section !== 'world') {
      document.title = 'AETHER — ' + (route.section === 'overview' ? '3D game engine' : route.section[0].toUpperCase()+route.section.slice(1))
      return
    }
    document.title = 'AETHER — ' + (showIndex ? 'Field index' : volume.title.join(' ')) + (page ? ' · ' + page : '')
    function keydown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.target instanceof HTMLInputElement || showIndex) return
      const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
      if (step) {
        event.preventDefault()
        if (page) {
          if (page + step > 0 && page + step <= volume.pages) location.hash = read(volume, page + step)
        } else location.hash = home(volumes[(volumes.indexOf(volume) + step + volumes.length) % volumes.length])
      }
      if (event.key === 'Escape' && page && !document.fullscreenElement) location.hash = home(volume)
      if (event.key.toLowerCase() === 'i') location.hash = index(volume)
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [volume, page, showIndex, route.section])

  if (route.section !== 'world') return <div className={'app portal '+route.section+'-page'}>
    <Header reading={false} volume={volume} section={route.section}/>
    {route.section==='engine' ? <Engine selected={route.selected}/> :
      route.section==='studio' ? <Studio selected={route.selected}/> :
      route.section==='roadmap' ? <Suspense fallback={<div className="busy">Opening roadmap…</div>}>
        <Roadmap tab={route.selected} selected={route.detail}/></Suspense> : <Overview/>}
    <SiteFooter/>
  </div>
  return <div className={visible.page ? 'app reading' : 'app'}>
    {!visible.page && <Scene volume={visible.volume}/>}
    <Header section="world" reading={!!visible.page} volume={visible.volume}/>
    {visible.page ?
      <Suspense fallback={<div className="busy label">Opening guide…</div>}>
        <Reader volume={visible.volume} key={visible.volume.slug} page={visible.page}/>
      </Suspense> : <SelectionScreen volume={visible.volume}/>}
    {showIndex && <Suspense fallback={null}><FieldIndex volume={volume} close={() => {
      location.hash = visible.page ? read(visible.volume, visible.page) : home(volume)
    }}/></Suspense>}
  </div>
}

createRoot(document.getElementById('root')!).render(<App/>)
