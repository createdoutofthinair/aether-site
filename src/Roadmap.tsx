import { useState } from 'react'
import { Download, ChevronRight, Target, Check, Timer, RadioTower } from 'lucide-react'
import { art } from './systems'
import { enginePlan, serverPlan, releases, staffing, production, solo, type Work } from './plan'
import { capacity, links, presets, next, exportPlan } from './planning'
import { Eyebrow } from './Portal'
import { two } from './guides'
import './roadmap.css'

const tabs = [['start','Priorities'],['games','Game releases'],['engine','Engine work'],['server','Game server'],['capacity','Capacity lab']]
const base = '#/roadmap/'

function save() {
  const url = URL.createObjectURL(new Blob([exportPlan()],{type:'text/markdown;charset=utf-8'}))
  const a = document.createElement('a')
  a.href = url
  a.download = 'AETHER-Engineering-Roadmap.md'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

function Start() {
  return <>
    <div className="first-release">
      <div><Eyebrow>First game / proposed</Eyebrow><h2>Nerea Field Survey</h2>
        <p>Ship three short expeditions on a bounded patch of Nerea. Give players a survey kit, two ways up the ridge and a reason to come back. Keep the first release single-player.</p>
        <p className="estimate"><Timer/>Target with a team of three · Demo in weeks 4–6 · Public candidate in weeks 12–18</p>
        <a className="action primary" href={base+'games'}>See scope &amp; assumptions</a>
      </div>
      <img src={art('mira')} alt="Mira surveying the woodland"/>
    </div>
    <div className="baseline">
      <div><Eyebrow>Current evidence</Eyebrow><h2>Where the engine stands</h2>
        <p>Unified Planet build 175 is a local, single-player technology preview. Its tests exercise the simulation and controller. Production content, full game progression, authoritative sessions and capacity tests are still ahead.</p>
        <a href="#/engine" className="textlink">Inspect engine systems</a>
      </div>
      <div className="scores">
        {[
          ['204','System samples','Orbits, climate, terrain, cargo and sales'],
          ['10,000','Flight cases','Local motion checks'],
          ['60','Ledge climbs','10,337 sampled frames across two rigs'],
          ['42','Camera paths','36,240 frames, maximum edge coordinate 0.913'],
        ].map(([n,t,d]) => <div key={n}><strong>{n}</strong><h3>{t}</h3><p>{d}</p></div>)}
      </div>
    </div>
    <div className="kickoff"><Eyebrow>Next two weeks</Eyebrow><h2>Build the first playable route</h2>
      <p>Prioritise the first three tasks. Time-box the headless replay study. The single-player build can ship independently of the server.</p>
      {next.map(([role,t,p],i)=><section key={role}><span className="label">{two(i+1)} / {role}</span><div><h3>{t}</h3><p>{p}</p></div></section>)}
    </div>
    <div className="next-links">
      <a href={base+'engine'}><span className="label">12 workstreams</span><strong>Engine delivery</strong><ChevronRight/></a>
      <a href={base+'server'}><span className="label">9 milestones</span><strong>Authoritative game server</strong><ChevronRight/></a>
    </div>
  </>
}

function Games() {
  return <>
    <div className="road-summary"><h2>What can ship, and when?</h2><p>{staffing}</p>
      <details className="calendar"><summary>First release schedule and solo scope</summary>
        {production.map(([when,goal,detail]) => <section key={when}><span className="label">{when}</span><h3>{goal}</h3><p>{detail}</p></section>)}
        <aside className="constraint"><span className="label">Working solo</span><p>{solo}</p></aside>
      </details>
      <p>Each name below is a working concept. Prove the loop with one short game, then reuse the systems for larger projects. The gates decide when to release.</p>
    </div>
    <div className="release-list">{releases.map((r,i) =>
      <article key={r.title}>
        <div><img src={art(r.image)} alt="" loading="lazy"/><span className="label">{two(i+1)} / {r.when}</span></div>
        <div><span className="label">{r.kind}</span><h2>{r.title}</h2><p>{r.scope}</p>
          <dl><dt>Build first</dt><dd>{r.needs}</dd><dt>Can wait</dt><dd>{r.defer}</dd><dt>Ship when</dt><dd>{r.gate}</dd></dl>
        </div>
      </article>)}</div>
    <div className="next-links"><a href={base+'engine'}><strong>Engine dependencies</strong><ChevronRight/></a><a href={base+'server'}><strong>Online dependencies</strong><ChevronRight/></a></div>
  </>
}

function Architecture() {
  return <section className="architecture"><h2>One authoritative region first</h2>
    <p>Start with a four-player expedition in one process. Keep prediction and presentation in the browser. The server decides movement, ownership, rewards and time. Split the world only after a measured bottleneck.</p>
    <div className="flow">
      <div><span className="label">Browser</span><strong>Predict &amp; render</strong><p>Send input sequences. Draw an interpolated view.</p></div>
      <div><span className="label">Session gateway</span><strong>Admit &amp; route</strong><p>Check ticket, protocol and ownership epoch.</p></div>
      <div><span className="label">Region worker</span><strong>Simulate &amp; resolve</strong><p>Run contact queries and send relevant deltas.</p></div>
      <div><span className="label">Durable services</span><strong>Commit &amp; recover</strong><p>Record transactions, checkpoints and ownership.</p></div>
    </div>
    <p className="profile">First experiment · 30 server ticks/s · 4 movement substeps/tick · 15 snapshots/s · 25 ms p99 worker target</p>
  </section>
}

function WorkList({items,selected,track}:{items:Work[],selected:string,track:string}) {
  const item = items.find(w=>w.code===selected) ?? items[0]
  const current = items.indexOf(item)
  const following = items[current+1]
  return <>
    {track==='server'? <Architecture/> :
      <div className="road-summary"><h2>Engine production plan</h2>
        <p>Begin with measurement and a small game module. Implement only the physics, content and rendering work needed by the first expedition. Expand vehicle, simulation and XR support as a game requires it.</p>
        <p>Codes identify dependencies. The owner is a discipline, and the exit test is a proposed threshold. These items remain open until backed by release evidence.</p>
      </div>}
    <div className="workbench schedule">
      <div className="pick-list"><h2 className="label">{track==='server'?'Server milestones':'Engine workstreams'}</h2>
        {items.map(w=><a key={w.code} aria-current={item===w?'page':undefined} href={base+track+'/'+w.code}>
          <span className="label">{w.code}</span>{w.title}</a>)}
      </div>
      <article className="detail" key={item.code}>
        <div className="phase-label label">{item.code} <b>/</b> {item.owner}</div>
        <h2>{item.title}</h2><p className="prereq">Prerequisite <strong>{item.depends}</strong></p><p>{item.current}</p>
        <h3 className="label"><Target/>Implementation</h3>
        <ol className="steps">{item.actions.map((a,i)=><li key={i}><span className="label">{two(i+1)}</span>{a}</li>)}</ol>
        <aside className="constraint"><span className="label"><Check/>Proposed exit test</span><p>{item.acceptance}</p></aside>
        {following ? <a href={base+track+'/'+following.code} className="textlink">Next · {following.code} / {following.title}</a> :
          <a className="textlink" href={base+(track==='server'?'capacity':'games')}>{track==='server'?'Model capacity':'Compare game scopes'}</a>}
      </article>
    </div>
    {track==='server' && <aside className="references"><h3>Network design references</h3>
      <div className="inline-links">{links.map(([name,url])=><a target="_blank" rel="noopener noreferrer" key={url} href={url}>{name}</a>)}</div></aside>}
  </>
}

const controls = [
  ['players','Concurrent players',1,20000],['room','Players per instance',1,128],
  ['nearby','Entities per snapshot',1,250],['hz','Snapshots per second',1,60],
  ['bytes','Average bytes per entity',8,160],
] as const
const fmt = (n: number) => n.toLocaleString('en-US',{maximumFractionDigits:2})

function Capacity() {
  const [values,set] = useState(presets[1])
  const result = capacity(values)
  return <>
    <div className="road-summary"><h2>How much state crosses the wire?</h2>
      <p>Test an assumed population and local density before scheduling a load run. These figures model outbound snapshot traffic. Only a profiler can tell us how many players a worker can simulate.</p></div>
    <div className="planner">
      <section>
        <div className="presets">{presets.map(p=><button key={p.name} aria-pressed={p.name===values.name} onClick={()=>set(p)}>{p.name}</button>)}</div>
        {controls.map(([id,text,min,max])=><label key={id}>{text}<strong>{fmt(values[id])}</strong>
          <input type="range" min={min} max={max} value={values[id]} aria-label={text} onChange={event=>set({...values,[id]:Number(event.target.value),name:''})}/>
        </label>)}
      </section>
      <section className="results" aria-live="polite">
        <h3 className="label"><RadioTower/>Estimated fleet egress</h3>
        <div className="headline">{fmt(result.mbps)} <span>Mbit/s</span></div>
        <dl>{[
          ['Per client',fmt(result.kbps)+' kbit/s'],['Payload per snapshot',fmt(result.snapshot)+' B'],
          ['Outbound data per hour',fmt(result.gbHour)+' GB'],['Minimum active instances',fmt(result.active)],
          ['Instances with 25% spare',fmt(result.reserve)],
        ].map(([label,v])=><div key={label}><dt>{label}</dt><dd>{v}</dd></div>)}</dl>
        <p>{result.snapshot>1200?'Above the 1,200-byte planning threshold. Split the update into independently useful groups and verify the actual datagram limit.':'Within the illustrative 1,200-byte payload budget. Measure actual wire sizes and loss before rollout.'}</p>
      </section>
    </div>
    <article className="methods"><h3>How to read the estimate</h3>
      <p>Start with 48 bytes of framing per snapshot. Add the changed entities multiplied by their average encoded size. Multiply by snapshot rate and eight bits per byte. Add 25% traffic allowance for headers, recovery and variation. Multiply by concurrent players for aggregate bandwidth. Network units are decimal.</p>
      <p>Instance count rounds players divided by room capacity up to whole rooms, then adds a separate 25% warm reserve. One instance is a game session. Measure CPU, memory, physics contacts and tick time to decide how many fit on a host.</p>
      <p>The estimate excludes voice, assets, player uplink, service traffic, cross-region replication and uneven room fill. Use real traces to replace the constants before costing a deployment.</p>
      <a className="textlink" href="#/roadmap/server/S06">Open the crowded-port test</a>
    </article>
  </>
}

export default function Roadmap({tab, selected}: {tab: string, selected: string}) {
  const section = tabs.some(([id])=>id===tab) ? tab : 'start'
  return <main className="roadmap interior">
    <div className="road-header"><div><Eyebrow>Engineering plan / December 2026</Eyebrow><h1>Roadmap</h1></div>
      <button className="action" onClick={save}><Download/>Download plan</button></div>
    <nav className="road-tabs" aria-label="Roadmap sections">{tabs.map(([id,label])=><a key={id} href={base+id} aria-current={id===section?'page':undefined}>{label}</a>)}</nav>
    <div key={section} className="road-view">
      {section==='start' ? <Start/> : section==='games' ? <Games/> : section==='capacity' ? <Capacity/> :
      <WorkList items={section==='engine'?enginePlan:serverPlan} selected={selected} track={section}/>}
    </div>
  </main>
}
