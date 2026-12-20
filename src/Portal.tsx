import { useState, useEffect, type ReactNode } from 'react'
import { BookOpen, Box, Gamepad2, Menu, Play, X, Map, Compass, Orbit, Activity, RadioTower, Mountain, ScanLine, AudioLines, TreePine, Waypoints, Cpu, Sun, Boxes, PersonStanding, Check, ChevronRight } from 'lucide-react'
import { art, scenes, systems, sceneUrl } from './systems'
import { labs } from './labs'
import { read, two, volumes } from './guides'
import './portal.css'

const navigation = [['overview', 'Overview'], ['engine', 'Engine'], ['studio', 'Studio'], ['world', 'Field guides'], ['roadmap', 'Roadmap']]

export function Navigation({current}: {current: string}) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const hide = () => setOpen(false)
    window.addEventListener('keydown', close)
    window.addEventListener('hashchange', hide)
    return () => { window.removeEventListener('keydown', close); window.removeEventListener('hashchange', hide) }
  }, [])
  return <>
    <button className="icon burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="sections"
      onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <div id="sections" className={'sections' + (open ? ' open' : '')}>
      {navigation.map(([id, title]) => <a key={id} href={'#/' + id} onClick={() => setOpen(false)}
        aria-current={current === id ? 'page' : undefined}>{title}</a>)}
    </div>
    {open && <button className="dismiss-menu" aria-label="Dismiss navigation" tabIndex={-1} onClick={() => setOpen(false)}/>}
  </>
}

export function Launch({ route, children, primary = false }: {route: string, children: ReactNode, primary?: boolean}) {
  return <a className={'action' + (primary ? ' primary' : '')} href={sceneUrl(route)} target="_blank" rel="noopener noreferrer"
    title="Open Unified Planet in a new tab · Project access required">
    <Play fill={primary ? 'currentColor' : 'none'}/>{children}
  </a>
}

export function Eyebrow({children}: {children: ReactNode}) {
  return <div className="eyebrow label"><i className="marks"/>{children}</div>
}

export function SiteFooter() {
  return <footer className="site-end">
    <a className="brand" href="#/overview"><img src="./lockup.png" alt="AETHER home" width="1818" height="450"/></a>
    <div><span className="label">Maxwell Pierce</span><p>Personal engine project · December 2026</p></div>
    <div className="end-links">{navigation.slice(1).map(([id,title]) => <a key={id} href={'#/'+id}>{title}</a>)}</div>
  </footer>
}

export function Overview() {
  const [active, select] = useState(0)
  const scene = scenes[active]
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || window.scrollY > window.innerHeight * .85) return
      const step = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
      if (step) select(i => (i + step + scenes.length) % scenes.length)
    }
    window.addEventListener('keydown',key)
    return () => window.removeEventListener('keydown',key)
  }, [])
  return <main className="overview">
    <section className="launchpad">
      <div className={'panorama shot-' + active} key={active}>
        {active === 0 ? <div className="orbital">
          <img src="./nerea.jpg" className="planet" alt="Nerea above the Helion starfield" fetchPriority="high"/>
          <svg className="orbits" viewBox="0 0 1000 1000" fill="none" stroke="#abdafa" aria-hidden="true">
            <g transform="rotate(-27 500 500)">
              <circle cx="500" cy="500" r="458" strokeDasharray="2 8" opacity=".34"/>
              <circle cx="500" cy="500" r="480" opacity=".22"/>
              <path d="M111 445C-286 482 -257 647 500 647S1286 482 889 445" opacity=".57"/>
              <path d="M111 445C-322 490 -295 663 500 663S1322 490 889 445" opacity=".24"/>
              <path d="M500 12v17M500 972v16M11 500h17M972 500h16"/>
              <g fill="#ccfaff"><circle cx="234" cy="640" r="3.1"/><circle cx="210" cy="117" r="3.6"/><circle cx="969" cy="600" r="3.1"/></g>
            </g>
          </svg>
        </div> : <img className="environment" src={art(scene.image)} alt={scene.title}/>}
        <a className="beacon" href={'#/engine/'+scene.system} title="Explore the related engine system">
          <span className="target"/><span className="leader"/><span className="site-label label">{scene.place}</span>
        </a>
      </div>
      <div className="identity">
        <Eyebrow>Engine tech preview <span>/</span> Build 175</Eyebrow>
        <h1>AETHER</h1>
        <p aria-live="polite" key={active}>{scene.description}</p>
        <div className="actions">
          <Launch primary route={scene.route}>{active === 0 ? 'Launch engine' : 'Launch scene'}</Launch>
          <a className="action" href="#/studio"><Box/>Explore Studio</a>
        </div>
        <div className="requirement">Engine preview requires project access and a WebGPU browser.</div>
      </div>
      <div className="locations">
        <div className="shelf"><h2 className="label">Select scene</h2><i className="rule"/><span className="label">{two(active+1)} <b>/</b> {two(scenes.length)}</span></div>
        <div className="filmstrip">
          {scenes.map((item, i) => <button key={item.title} onClick={() => select(i)} aria-pressed={i===active}>
            <img src={art(item.image)} alt=""/><span className="frame-id label">{two(i+1)}</span>
            <strong>{item.title}</strong>
          </button>)}
        </div>
      </div>
    </section>
    <section className="chapter-block pitch">
      <div><Eyebrow>Inside the engine</Eyebrow><h2>One world at every scale</h2></div>
      <p>Pick a star system, descend through the cloud layer and step out under the trees. The same ground that shapes the horizon decides where Mira’s next footstep lands.</p>
    </section>
    <div className="paths">
      {([
        ['runtime','C++ & WebAssembly','The browser, terrain workers and GPU share each frame.', Cpu],
        ['universe','Universe & flight','Follow Helion’s eight entries from the chart to the surface.', Orbit],
        ['motion','Motion & physics','See how collision, slope and gravity shape each step.', PersonStanding],
        ['spaces','Interactive spaces','Walk the decks of Meridian and operate a growing tower.', Boxes],
      ] as const).map(([id,title,copy,Icon]) => <a key={String(id)} href={'#/engine/'+id}><Icon/><h3>{String(title)}</h3><p>{String(copy)}</p></a>)}
    </div>
    <section className="spotlight">
      <img src={art('mira')} loading="lazy" alt="Mira in the Mountain Valley woodland"/>
      <div><Eyebrow>Studio</Eyebrow><h2>Test the world in motion</h2>
      <p>Change gravity, replay a grip frame by frame or compare two terrain passes over the same route. Choose a test and see what to watch for.</p>
      <a href="#/studio" className="action"><Gamepad2/>Browse test scenes</a></div>
    </section>
    <section className="chapter-block more">
      <div><Eyebrow>Field guides</Eyebrow><h2>Read the engine notes</h2><p>Two illustrated volumes, 20 chapters and 79 pages. Read online, search inside a volume or save the original PDF.</p>
        <div className="inline-links"><a href="#/world"><BookOpen/>Universe &amp; World Engine</a><a href="#/motion"><BookOpen/>Motion Control &amp; Physics</a></div>
      </div>
      <div><Eyebrow>Engineering roadmap</Eyebrow><h2>From one pilot to many</h2><p>The preview runs locally. Explore the proposed path to authoritative physics, persistent worlds and multiplayer at scale.</p>
        <div className="inline-links"><a href="#/roadmap"><Map/>Server roadmap</a><a href="#/roadmap/capacity"><Activity/>Capacity planner</a></div>
      </div>
    </section>
  </main>
}

export function Intro({tag, title, children, image}: {tag: string, title: string, children: ReactNode, image: string}) {
  return <section className="page-intro"><img src={art(image)} alt=""/>
    <div><Eyebrow>{tag}</Eyebrow><h1>{title}</h1><p>{children}</p></div>
  </section>
}

const symbols = [Cpu, Orbit, Mountain, TreePine, Sun, PersonStanding, Boxes, AudioLines]

export function Engine({selected}: {selected: string}) {
  const item = systems.find(s => s.id === selected) ?? systems[0]
  return <main className="interior">
    <Intro tag="Unified Planet / Build 175" title="Inside AETHER" image="orbit">Explore the systems behind a single-player 3D world running in the browser.</Intro>
    <div className="workbench">
      <div className="pick-list"><h2 className="label">Engine systems</h2>
        {systems.map(({label,id},i) => { const Icon=symbols[i]; return <a key={id} href={'#/engine/'+id} aria-current={item.id===id?'page':undefined}><Icon/>{label}</a> })}
      </div>
      <article className="detail" key={item.id}>
        <div className="plate"><img src={art(item.image)} alt=""/></div>
        <h2>{item.title}</h2><p className="lede">{item.intro}</p>
        {item.facts.map(([title,text]) => <section key={title}><h3>{title}</h3><p>{text}</p></section>)}
        <aside className="constraint"><span className="label">Current boundary</span><p>{item.limit}</p></aside>
        <div className="inline-links"><a href={'#/studio/'+item.lab}><Box/>Test in Studio</a>
          {item.pages.map(([v,p,t]) => <a key={p} href={read(volumes[v],p)}><BookOpen/>{t}</a>)}
        </div>
      </article>
    </div>
    <section className="chapter-block more">
      <div><Eyebrow>Client checks</Eyebrow><h2>What the tests cover</h2>
        <p>Build 175’s walking, gravity, mantle, bars and transition checks run without a display. The flight core also passes 10,000 motion cases. These checks cover local behaviour. There is no multiplayer capacity result yet.</p>
        <div className="inline-links"><a href="#/motion/page/31"><ScanLine/>Motion results</a><a href="#/roadmap"><RadioTower/>Server requirements</a></div>
      </div>
      <div><Eyebrow>Archived flight audit</Eyebrow><h2>Where frames still wait</h2>
        <p>In one matched 1080p run on 18 December, High averaged 59.824 fps and Cinematic 59.888 fps. Both recorded four terrain waits. Repeat after vegetation changes and check p99, upload time and worker queues on each target GPU.</p>
        <div className="inline-links"><a href="#/world/page/43"><Activity/>Recorded timings</a><a href="#/studio/flight"><Compass/>Repeat the route</a></div>
      </div>
    </section>
  </main>
}

export function Studio({selected}: {selected: string}) {
  const lab = labs.find(l => l.id === selected) ?? labs[0]
  return <main className="interior">
    <Intro tag="Authoring & testing" title="AETHER Studio" image="canopy">Choose a workspace, follow a test and open the scene in Unified Planet. Live scenes require project access and a WebGPU browser.</Intro>
    <div className="workbench labs">
      <div className="pick-list">{labs.map(({title,id,group},i) => <div key={id}>
        {labs[i-1]?.group !== group && <h2 className="label">{group}</h2>}
        <a href={'#/studio/'+id} aria-current={lab.id===id?'page':undefined}>{title}<ChevronRight/></a>
      </div>)}</div>
      <article className="detail" key={lab.id}>
        <div className={'plate labplate '+lab.id}>
          <img src={art(lab.image)} alt=""/>
          {lab.id==='flight' && <img className="cockpit" src={art('cockpit')} alt="Aurora cockpit"/>}
        </div>
        <h2>{lab.title}</h2><p className="lede">{lab.purpose}</p>
        <div className="scene-launches">{lab.links.map(([text,target],i) =>
          <Launch key={target} route={target} primary={!i}>{text}</Launch>)}</div>
        <h3 className="label"><Waypoints/>Test sequence</h3>
        <ol className="steps">{lab.test.map((step,i) => <li key={step}><span className="label">{two(i+1)}</span>{step}</li>)}</ol>
        <aside className="constraint"><span className="label"><Check/>What to look for</span><p>{lab.observe}</p></aside>
      </article>
    </div>
  </main>
}
