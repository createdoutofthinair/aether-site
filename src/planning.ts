import { enginePlan, serverPlan, releases, staffing, production, solo } from './plan.ts'

export const presets = [
  {name:'Co-op', players:4, room:4, nearby:12, hz:15, bytes:40},
  {name:'Regional test', players:1000, room:32, nearby:40, hz:15, bytes:36},
  {name:'Fleet test', players:10000, room:64, nearby:75, hz:15, bytes:36},
]

export function capacity({ players, room, nearby, hz, bytes }: typeof presets[number]) {
  const snapshot = 48 + nearby * bytes
  const kbps = snapshot * hz * 8 * 1.25 / 1000
  const mbps = kbps * players / 1000
  const active = Math.ceil(players / room)
  const reserve = Math.ceil(active * 1.25)
  return { snapshot, kbps, mbps, active, reserve, gbHour: mbps * 3600 / 8000 }
}

export const links = [
  ['Client-side prediction and reconciliation', 'https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html'],
  ['Snapshot interpolation', 'https://gafferongames.com/post/snapshot_interpolation/'],
  ['WebTransport', 'https://developer.mozilla.org/en-US/docs/Web/API/WebTransport'],
  ['WebSocket', 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket'],
  ['Agones allocation', 'https://agones.dev/site/docs/reference/gameserverallocation/'],
]

export const next = [
  ['Engine','Record a baseline','Pin a valley build and capture the ridge, river and return routes. Track frame times, memory, camera framing and collisions on both hardware tiers.'],
  ['Gameplay','Build the first mission','Implement a local contract module with a kit, two approaches, a beacon and a delivery trigger. Add restart, checkpoint and results. Log each state change.'],
  ['Content & QA','Play from a clean browser','Place the start and return markers, add non-audio cues and run the route without Studio. Reopen at each checkpoint. Collect completion time and where players got stuck.'],
  ['Simulation','Prove the extraction path','Save one input trace, geometry revision, seed and starting frame. Replay without the renderer. Compare accepted movement and support IDs before choosing a server stack.'],
]
export function exportPlan() {
  const lines = [
    '# AETHER engineering roadmap', 'Build 175 · December 2026 · Proposed work',
    'The preview runs locally. No online concurrency has been certified. All release windows, capacity targets and acceptance criteria below are planning assumptions.',
    '## First two weeks', ...next.map(([owner,title,detail]) => '- [ ] **'+owner+' / '+title+'** — '+detail),
    '## Game releases', staffing,
    ...production.map(([when,goal,detail]) => '**'+when+' · '+goal+'**  '+detail), solo,
    ...releases.flatMap(r => ['### '+r.title+' · '+r.kind+' · '+r.when, r.scope, '**Required**  '+r.needs, '**Deferred**  '+r.defer, '**Release gate**  '+r.gate]),
    ...[enginePlan,serverPlan].flatMap((plan,i) => ['## '+(i?'Game server':'Engine'), ...plan.flatMap(w => [
      '### '+w.code+' · '+w.title,w.owner+' · '+w.depends,w.current,...w.actions.map(a=>'- [ ] '+a),'**Exit test**  '+w.acceptance,
    ])]),
    '## Bandwidth assumptions', 'Per client in kbit/s = (48 + relevant entities × average bytes per delta) × snapshot rate × 8 × 1.25 / 1000. Divide by 1000 and multiply by connected clients for Mbit/s. This excludes voice, assets, internal traffic and durable service traffic. Reserve 25% extra instance slots. Validate all assumptions with captures.',
    '## Design references', ...links.map(([label,url]) => '- ['+label+']('+url+')'),
  ]
  return lines.join('\n\n')+'\n'
}
