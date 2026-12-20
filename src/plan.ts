// Proposed work, separate from the verified client baseline.
export type Work = {
  code: string, title: string, owner: string, depends: string, current: string,
  actions: string[], acceptance: string
}
export const enginePlan: Work[] = [
  {
    code:'E01', title:'Set a repeatable performance baseline', owner:'Runtime & QA', depends:'Start here',
    current:'The flight audit measures frame times and terrain waits. Motion tests already run headlessly. A route, its content revision and the device profile still need to travel together.',
    actions:[
      'Freeze three replay fixtures. Fly from orbit to the valley, walk through the trees and climb the ridge, then enter the Hydroponics lift. Record inputs, seeds, clock, camera, graphics and content hashes.',
      'Start with a laptop RTX 3050 at 1080p High and one integrated GPU at 720p Low. Record the exact GPU, driver, browser, power mode and device limits. Run cold entry and five warm passes separately.',
      'Capture CPU critical path, worker queues, GPU passes, transfer bytes, shader compilation, long frames, JS heap and estimated GPU residency. Attach screenshots and a trace to regressions.',
    ],
    acceptance:'Proposed budgets at 60 fps are 16.7 ms per frame, p95 ≤ 16.7 ms and p99 ≤ 25 ms on the reference route. For the 30 fps tier use 33.3 and 50 ms. Publish misses as well as passes. Block promotion on a reproducible regression above 5%.',
  },
  {
    code:'E02', title:'Separate the game from the runtime', owner:'Engine architecture', depends:'E01 fixtures',
    current:'Flight, animation, terrain, interactions and Studio share parts of the runtime. Scene callbacks still decide support surfaces and movement.',
    actions:[
      'Define stable entity IDs with generation counters, explicit component ownership, units, coordinate frames and a fixed update order. Keep presentation and authoring data out of saved simulation state.',
      'Expose narrow interfaces for input, world queries, contacts, actions and events. Package C++ kernels behind a versioned WASM boundary. Batch memory transfers and verify data layout from both languages.',
      'Use a small game module to load a level manifest, spawn actors, run objectives and unload cleanly. Record deterministic seeds and time. Keep hardware access behind browser adapters.',
    ],
    acceptance:'Run the same mission in play mode and in a headless replay. Match checkpoint IDs, reward events and quantised positions. Switch between two mission manifests 50 times with no leaked workers or stale entity references.',
  },
  {
    code:'E03', title:'Make a complete game loop', owner:'Game systems & design', depends:'E02 minimum interfaces',
    current:'Harvesting, traversal and terminals demonstrate interactions. A player still needs a reason to start, decisions along the way and a clear end.',
    actions:[
      'Author one contract as a finite set of states. Include briefing, pickup, route choice, scan, delivery, failure, retry and completion. Make every trigger safe to revisit.',
      'Provide interaction prompts, objective tracking, inventory limits, a pause screen, checkpoints and a results summary. Make the game playable without Studio or debug tools.',
      'Store a versioned local save with a previous-good copy. Handle a full or unavailable store, a browser refresh during delivery and a schema upgrade. Offer explicit export and import for the single-player build.',
    ],
    acceptance:'A new player completes the contract, fails it, retries and resumes after closing the tab. Inject an interruption at every transition. No duplicate reward, irreversible soft lock or lost completed contract.',
  },
  {
    code:'E04', title:'Unify contact and traversal physics', owner:'Physics & animation', depends:'E01 + E02',
    current:'The 120 Hz walker handles slopes and obstacles. The local body solver supports translating spheres and axis-aligned boxes. Building support and vehicle movement follow separate paths.',
    actions:[
      'Define collision layers, materials, triggers and a common sweep API for terrain, static meshes, doors and moving lifts. Start with a player capsule, step height, ground snapping, jump buffering and a consistent definition of up.',
      'Test high-speed motion against thin walls with swept collision. Add local broad-phase queries, sleeping islands and a debt limit. Evaluate a proven rigid-body library for rotation, friction, joints and stacking before building those features.',
      'Transform velocity and contact anchors across tangent charts and rotating supports. Define safe mount, dismount, take-off and landing transitions. Keep decorative foliage outside the collision contract.',
    ],
    acceptance:'For the first game, pass the ridge, tree, ledge and any required lift cases at 30, 60 and 120 fps with no tunnelling or loss of support. For the sandbox, add stacked cargo, fast projectiles and joint stress tests at three gravity settings.',
  },
  {
    code:'E05', title:'Control streaming and memory', owner:'World & platform', depends:'E01 + E02',
    current:'Predictive workers and terrain rings already handle fast travel. The archived audit still shows four terrain waits in each matched run.',
    actions:[
      'Give visible terrain, contact data, textures, animation and sound separate residency budgets. Pin the player and camera neighbourhood. Cancel stale generation by revision and prioritise collision before detail.',
      'Build a versioned package manifest. Load the playable route first, then stream higher mips and optional regions. Warm common pipelines and keep voice models out of the mandatory download.',
      'Support a missed request, a cold cache, a 180° turn, teleport and device loss. Restore from a known state without displaying an empty floor or letting the player fall through it.',
    ],
    acceptance:'Require zero missing collision patches, zero blocking terrain waits on the warm reference flight, and stable memory after ten return trips. On a shaped 25 Mbit/s connection target first control within 20 s for the small game package. Record the actual bytes and cache state.',
  },
  {
    code:'E06', title:'Stabilise light, materials and motion', owner:'Rendering & technical art', depends:'E01 + E05 budgets',
    current:'WebGPU already draws atmosphere, water, vegetation and cockpit views. Detail transitions and temporal effects need inspection during motion as well as in stills.',
    actions:[
      'Build neutral light and material reference scenes. Calibrate roughness, normal detail, shadow bias, exposure, skin and glass under day, night and mixed interior light.',
      'Give moving objects, wind, skin and camera shifts correct previous transforms. Reject stale history at occlusion edges. Test specular flicker on water and metal, thin leaves, cockpit transparency and shadow cascades.',
      'Audit tree impostors, terrain seams, cloud reprojection, moon depth and atmosphere order on approach. Set quality-tier fallbacks and add dynamic resolution with hysteresis only after profiling.',
    ],
    acceptance:'Render a fixed camera path and a sudden cut on every supported tier. Require no missing near-field plants, one-frame holes or persistent double images on the approved clips. Review side-by-side captures and meet E01 timing budgets.',
  },
  {
    code:'E07', title:'Ship a responsive character and camera', owner:'Character & controls', depends:'E04 contact queries',
    current:'Captured walking, running and uphill steps blend with procedural hands and ground contact. Existing sweeps measure framing and contact error.',
    actions:[
      'Capture or source starts, stops, turns, downhill braking, uneven strides and short ledge transitions. Record provenance. Evaluate clips against foot slip and transition quality before increasing the library.',
      'Use distance-driven gait, contact locks and phase-aware blending. Separate camera spring state from the rig. Resolve obstacles between the target and lens and preserve camera-side foliage while passing a trunk.',
      'Exercise mouse, keyboard and gamepad at varying display rates. Include inverted look, sensitivity, camera distance and reduced motion. Check low ceilings and transitions out of a climb.',
    ],
    acceptance:'Preserve the guide’s hold limits of 8 mm at the wrist and 1 mm at the planted boot. Repeat the 42 camera paths with visibility checks in addition to framing. Reject any post-climb run without sprint input or camera loss on the mission route.',
  },
  {
    code:'E08', title:'Turn Studio into a production pipeline', owner:'Tools & content', depends:'E02 schemas',
    current:'Dedicated studios edit profiles, rigs, buildings and levels. Several changes live in one browser. A team needs repeatable imports and reviewable scene revisions.',
    actions:[
      'Add stable asset IDs, units, prefab overrides, undo and redo, source references and diffable scene files. Track authoring rights, scale, texture colour space, mesh bounds and naming rules at import.',
      'Cook meshes, texture variants, light data, collision, navigation and animation into deterministic, content-addressed bundles. Reject missing dependencies, invalid joints and geometric overlap in CI.',
      'Make play-in-editor launch the same scene package as the game. Add playtest bookmarks, profiler markers, dependency inspection, schema migrations and a way to restore an earlier published bundle.',
    ],
    acceptance:'A second author checks out a clean workspace, changes a room, rebuilds twice and sees identical package hashes. A missing collider fails the build with an asset path. The previous package can be restored without rebuilding.',
  },
  {
    code:'E09', title:'Build living-world AI and gameplay', owner:'AI & gameplay', depends:'E02 + E04 + E08',
    current:'Wildlife profiles, encounters and authored dialogue provide local behaviour. A population simulation needs persistent goals, traversal rules and a cost model.',
    actions:[
      'Bake navigation tiles and traversal links for doors, ledges and lifts. Invalidate affected tiles when geometry changes. Add perception, steering, avoidance and bounded replanning.',
      'Start with one crew task and one animal behaviour. Define needs, schedules, interruption, recovery and interactions with the player. Simulate distant groups at a lower rate.',
      'Give consequential actions stable event IDs and explicit rules. Use authored or cached dialogue for mandatory instructions. Keep optional language generation outside the simulation loop.',
    ],
    acceptance:'Replay blocked doors, interrupted tasks and region reloads. No unreachable mandatory objective. Run a dense settlement for 30 minutes and publish active agents, path latency, stuck-agent rate and tick cost.',
  },
  {
    code:'E10', title:'Finish sound, interface and accessibility', owner:'UX, audio & narrative', depends:'E03 first contract',
    current:'The mixer, voice tools and terminals exist. A released game needs consistent input, readable prompts and a complete soundscape beyond the editor.',
    actions:[
      'Map foot contact, equipment, water, atmosphere and room transitions to sound events. Budget simultaneous voices, distance attenuation, obstruction and reverb zones. Test muted, suspended and resumed audio.',
      'Implement configurable bindings, dead zones, focus order, text scaling, high contrast, captions with speaker names, independent volume controls and camera comfort options.',
      'Externalise strings, units and glyphs. Test long translations, controller-only navigation and keyboard-only completion. Give every critical audio cue a visible equivalent.',
    ],
    acceptance:'Complete a mission without sound and again without a mouse. Persist bindings and comfort preferences across reloads. No clipped objectives or missing controls at the smallest supported viewport and enlarged text.',
  },
  {
    code:'E11', title:'Qualify every release', owner:'QA, platform & operations', depends:'E01 + E03 and the selected game scope',
    current:'Individual subsystem checks exist. A shipping build needs repeatable end-to-end testing, patch management and recovery.',
    actions:[
      'Publish a supported browser, OS, GPU and input matrix. Probe limits before loading large assets. Provide a clear compatibility screen, recovery after tab suspension and a safe graphics reset.',
      'Run route replays, save migrations, malformed content checks and visual comparisons for every candidate. Test lost GPU devices, throttled networks, low storage and interrupted updates.',
      'Prepare versioned assets, staged rollout and rollback, consent-aware crash reports, build IDs, credits, privacy review and support instructions. Track crash-free sessions and mission completion without collecting raw chat or voice.',
    ],
    acceptance:'Ship only after five outside testers can finish unaided, all blocking defects are closed, the device matrix passes and rollback plus save recovery have been rehearsed. Expand the test cohort before claiming a crash-free percentage.',
  },
  {
    code:'E12', title:'Extend flight, vehicles and XR', owner:'Simulation & platform', depends:'E04 + E05 + E06',
    current:'Assisted flight, cycling and a seated WebXR path exist. They need separate handling, scale and device qualification.',
    actions:[
      'Define handling envelopes for assisted and physical flight. Add ground clearance, braking and landing contacts. Preserve pose, velocity, gravity and camera continuity across reference frames.',
      'Test wheel contact, leaning, mounting and terrain response. Package reusable vehicle definitions. Keep distant traffic on cheaper approximations until interaction is possible.',
      'Profile stereo views on real hardware. Validate recenter, input, UI readability, tracking loss, comfort and thermal behaviour. Keep XR an optional release track.',
    ],
    acceptance:'Repeat orbit, landing, ride and dismount routes without penetration or velocity discontinuity. Validate each advertised headset on-device for 30 minutes at its selected refresh target with recorded missed frames.',
  },
]

export const serverPlan: Work[] = [
  {
    code:'S01', title:'Run one world without a renderer', owner:'Simulation', depends:'E02 + E04 minimum collision set',
    current:'Players currently simulate their own local world. Start with one authoritative region covering the valley and a single building.',
    actions:[
      'Extract the movement and contact rules into a shared kernel. Compare native C++ on the server with the WASM client against the same recorded inputs. Keep JavaScript orchestration behind a headless adapter until parity is proven.',
      'Give each location a system seed, body ID, chart anchor, local coordinates and world revision. Use double precision for large-frame transforms, small local coordinates for physics and stable IDs for colliders.',
      'Try a 30 Hz server update with four fixed 120 Hz movement substeps. Bound queued work and shed nonessential AI before physics. Record tick debt and alert on overruns. Never let a slow client drive server time.',
    ],
    acceptance:'Replay 30 minutes of walking, falls, changing gravity, lift motion and chart changes with no GPU or DOM. Match all contact decisions and inventory events. Investigate any cross-runtime checkpoint error above 2 cm.',
  },
  {
    code:'S02', title:'Connect two authenticated clients', owner:'Network & identity', depends:'S01 replay runner',
    current:'The first useful multiplayer test is two players sharing a ridge with one clock and one decision about movement.',
    actions:[
      'Create a session directory, region assignment, short-lived join ticket and reconnect flow. Bind the ticket to the player, region and protocol version. Check content compatibility before spawning.',
      'Start with secure WebSockets for a small test. Compare WebTransport streams for reliable events and datagrams for time-sensitive state. Negotiate support, bound every queue and coalesce obsolete snapshots before enqueueing.',
      'Version the binary protocol. Send sequenced input intent and buttons. The server validates rate, time window, permissions, speed, reach and cooldowns. Return tick, acknowledged input, baseline revision and authoritative state.',
    ],
    acceptance:'Two separate browsers can join, walk, disconnect and resume as the same actors. Duplicated input has one effect. Invalid versions, forged positions and expired tickets cannot change authoritative state. Queues stay bounded when a receiver stalls.',
  },
  {
    code:'S03', title:'Hide latency without losing authority', owner:'Netcode & character', depends:'S02 + E07',
    current:'Keeping the camera smooth through a correction matters most on the ridge, where a few centimetres can change the support state.',
    actions:[
      'Predict the local actor immediately. Save an input and state ring keyed by sequence. On acknowledgement restore the authoritative tick, replay unacknowledged input and correct the visual root separately from collision.',
      'Start remote snapshots at 15 Hz. Interpolate other actors against a delayed server timeline. Size the buffer from measured jitter, cap extrapolation and request a full baseline when the acknowledged delta base is missing.',
      'Replicate action, phase, support object and grip anchors instead of a joint stream. Rebuild the pose locally. Snap on teleports and invalid supports, and smooth only small visual errors. Keep the camera out of the correction loop.',
    ],
    acceptance:'Under 100 ms round trip, ±20 ms jitter and 2% simulated packet loss, target p95 local correction below 10 cm on foot. Run 100 ridge transitions with no duplicated jump, false grip or lost actor. Repeat with burst loss and reconnect.',
  },
  {
    code:'S04', title:'Resolve shared physics and interaction', owner:'Physics & gameplay', depends:'S03 + E04',
    current:'Two players reaching for the same object, riding the same lift or hitting a contact boundary must see one outcome.',
    actions:[
      'Assign one server owner to each dynamic body and connected contact island. Use kinematic targets for lifts. Carry grounded players by the change in platform transform before applying their own movement.',
      'Replicate position, orientation, linear and angular velocity, support ID and sleep changes where applicable. Give held objects explicit attach and release ticks. Resolve competing grabs in a stable order.',
      'For time-sensitive interactions keep a bounded history of relevant shapes. Validate reach against the permitted historical tick and confirm present ownership before committing. Never rewind credits or replay world-wide physics for a single action.',
    ],
    acceptance:'Four players share a lift, pass a crate, contest a harvest and leave mid-grip. Repeat across 1,000 orderings. Require one grant per item, no permanent penetration, no stranded ownership and no unbounded correction loop.',
  },
  {
    code:'S05', title:'Persist players, cargo and world changes', owner:'Services & data', depends:'S02 identities + S04 actions',
    current:'Local cargo, credits, visits and farm state are useful single-player saves. Start online progression in a separate trusted namespace.',
    actions:[
      'Store player and world records in a transactional database. Give each purchase, harvest and transfer an idempotency key. Commit stock, balance, ownership and an outbox event together. Consumers must tolerate redelivery.',
      'Checkpoint small world deltas against a versioned seed. Replay ordered changes after the checkpoint. Reconstruct crop timers from server time. Do not write every physics tick to the database.',
      'Fence stale session owners with increasing epochs. Support schema migration, backup, restore, reconnect and explicit policy for offline saves. Fail closed for economic writes when durable storage is unavailable.',
    ],
    acceptance:'Stop the process before commit, after commit and before acknowledgement. Retry each transaction. Require zero lost acknowledged trades and zero duplicate payouts. Restore a region to a known checkpoint and reconcile its ledger in under five minutes.',
  },
  {
    code:'S06', title:'Bound replication in a crowded port', owner:'Network & performance', depends:'S03 + S04',
    current:'Crowd cost depends on visible, audible and interacting entities. Global player count alone cannot describe a busy quay.',
    actions:[
      'Index positions by system, body, region and local cells. Use room and portal visibility indoors. Include support bodies, dependencies and fast approaching objects even outside the camera frustum.',
      'Prioritise nearby actors and high relative velocity. Try 15 Hz nearby, 5 Hz mid-range and 1 Hz for distant summaries. Use hysteresis, quantised local deltas, per-client byte budgets and periodic full recovery snapshots.',
      'Separate reliable lifecycle messages from replaceable motion samples. Cap packet size and pending bytes. Track starvation, late spawns, bandwidth and client decode time as players converge.',
    ],
    acceptance:'Test 32 then 64 players in one port and repeat with everyone entering the same room. Target p99 region work below 25 ms at 30 Hz. Publish downstream bytes per client, overdue entities and maximum stable density before advertising a room size.',
  },
  {
    code:'S07', title:'Transfer authority across regions', owner:'Distributed simulation', depends:'S05 + S06',
    current:'A continuous planet needs an explicit rule for who can change each actor while a player crosses a boundary.',
    actions:[
      'Begin with independent instances and explicit transfers. Add adjacent cells only where continuous movement needs them. Preload collision and read-only neighbour ghosts along the predicted route.',
      'Prepare an inbound actor, reserve capacity and copy inventory references, inputs, support state and a cutover tick. Atomically advance the ownership epoch. The source stops writing and forwards late input for a bounded window.',
      'Move a vehicle, occupants and attached cargo together. Keep an overlapping physics island on one worker until it can move safely. Abort before commit on timeout. After commit recover from the new epoch only.',
    ],
    acceptance:'Run 10,000 crossings on foot and in vehicles, including reversals, reordered acknowledgements and crashes on either side. Require one writer at every committed tick, conserved cargo and no repeated entry reward. Target p95 visible interruption below 150 ms.',
  },
  {
    code:'S08', title:'Operate regional fleets and sessions', owner:'Platform & reliability', depends:'S05 + S06, then S07 for seamless travel',
    current:'Provision independent game processes before introducing cross-region simulation. A region can host multiple instances of the same location.',
    actions:[
      'Build a control plane for parties, matchmaking, admission, region choice and allocation. Keep it outside the simulation tick. Start with a simple allocator and evaluate managed fleets or Agones against measured complexity.',
      'Reserve warm capacity by region. Scale on join queue, tick headroom, memory and bandwidth. Drain before rollout and pin sessions to compatible builds. Define a safe busy response when a hot room cannot split.',
      'Correlate a join with tick traces, late inputs, corrections, persistence latency and disconnect reasons. Add on-call alerts, bounded replay capture, regional restore drills and cost per connected player-hour.',
    ],
    acceptance:'Double the measured arrival rate for 15 minutes. Target p95 join under five seconds for warm capacity, excluding asset downloads. Drain a host, roll back a build and remove a database replica without losing an acknowledged transaction.',
  },
  {
    code:'S09', title:'Prove scale and protect players', owner:'Online operations & trust', depends:'S08 + E11',
    current:'A public service needs evidence for the busiest local encounter, overall concurrency, recovery, cost and player support.',
    actions:[
      'Run protocol bots plus real browsers. Ramp to 100, 500 and 1,000 concurrent sessions across regions. Test both a distributed population and a single arrival hotspot. Run a 24-hour soak with loss, disconnections and rolling updates.',
      'Exercise permission boundaries, invalid input handling, rate limits, report and block flows, moderation tools, retention limits, support access and an incident response rehearsal. Keep voice and chat optional.',
      'Measure p50, p95 and p99 ticks, join failure, egress, storage lag, crash rate and cost. Define alert thresholds and approve a monthly spend ceiling. Repeat for 10,000 only after the smaller run passes.',
    ],
    acceptance:'Publish the tested hardware, geographic layout, player mix, maximum room density and failure rates. Proposed beta targets are ≥99.5% successful valid joins, no lost acknowledged items, no sustained tick backlog and stable memory across the soak. Cap admission at demonstrated capacity.',
  },
]

export const releases = [
  {
    title:'Ridge Relay', kind:'Private playable demo', when:'Weeks 4–6', image:'ridge',
    scope:'One 10–15 minute solo expedition. Collect a survey kit, climb the ridge, scan a beacon and return to the trailhead. Choose a short climb or a longer walking route.',
    needs:'E01 route recording, a thin E02 game module, one E03 contract, E04 ground contact and E07 camera fixes. Use one preloaded valley and a checkpoint at the beacon.',
    defer:'No accounts, server, dynamic crates, space travel, generated speech or editor access.',
    gate:'Five new testers can start from a clean browser, learn the controls, recover from a fall and reach the results screen without developer help.',
  },
  {
    title:'Nerea Field Survey', kind:'First public single-player game', when:'Weeks 12–18', image:'track',
    scope:'A compact 30–60 minute game with three contracts. Survey the ridge, trace a river route and recover a sample for a field station. Add route medals and a timed replay after the first completion.',
    needs:'Complete the mission subset of E01–E08, E10 and E11. Add a menu, local progress, checkpoint recovery, a guided first route, sound, settings, credits and a tested browser build.',
    defer:'Keep the play area bounded. Use a simple station interaction. Defer continuous planetary travel, procedural quests, full rigid bodies, online rankings and multiplayer.',
    gate:'All three contracts survive reload and interrupted delivery. Test 20 external players, target 80% unaided first-contract completion, resolve blocking bugs and pass the published device and timing budgets.',
  },
  {
    title:'Meridian Courier', kind:'Solo exploration & logistics', when:'Months 5–9', image:'farm',
    scope:'Move cargo between the port, a growing tower and an expedition centre. Use assisted flight or cycling for longer routes. Supply, cargo limits and weather change route choices.',
    needs:'E05 full streaming, E08 reproducible content packages, moving supports from E04, an authored subset of E09 and vehicle handling from E12. Reuse the local save pipeline.',
    defer:'Keep the market and routes local. Shared economies, cross-region handoff and headset support can wait.',
    gate:'A player completes a harvest, lift ride, transport and sale after a save migration. Twenty repeated deliveries leave no duplicated goods, broken route or growing memory footprint.',
  },
  {
    title:'Survey Crew', kind:'2–4 player session co-op', when:'Months 9–15', image:'mira',
    scope:'A private party restores a beacon together. One player supplies equipment while another navigates and operates a lift. One instance owns the entire mission.',
    needs:'S01–S04 plus basic party allocation, reconnect, diagnostics and the release checks in E11. Use S05 before offering persistent rewards.',
    defer:'Use session-only results. No public matchmaking, permanent trading, seamless region handoff or large crowds.',
    gate:'Complete four-player missions under the S03 network profile. Leave and rejoin during a lift ride and a contested pickup. No lost actor or duplicated kit.',
  },
  {
    title:'Port Meridian', kind:'Persistent regional pilot', when:'Months 15–24+', image:'valley-air',
    scope:'Test a shared settlement with contracts, crews and durable stock. Start with a capped 16-player instance, then qualify 32 and 64 under concentrated load.',
    needs:'S05 persistence, S06 interest management, S08 fleet operations and S09 trust and load gates. Require S07 only for continuous border crossings. Budget dedicated service and support coverage.',
    defer:'Use explicit transfers between instances. Keep a single seamless universe out of scope until region ownership and crowd handling are proven.',
    gate:'Invite only the population already reproduced in a soak test. Publish room density and total concurrency separately. Increase either limit only with recovery evidence and affordable operating cost.',
  },
]
export const staffing = 'Planning ranges start at kickoff. Assume three full-time contributors covering engine, gameplay and content, with part-time art, audio and QA. The online track adds dedicated networking and operations capacity after the first release. These estimates depend on scope and team availability. Reforecast after the first two weeks using measured delivery and test results.'

export const production = [
  ['Weeks 1–2','Decide whether the route is viable','Freeze controls, hardware tiers and collision. Capture the route. Drop any scene transition that cannot reload cleanly.'],
  ['Weeks 3–6','Test the short expedition','Build the beacon contract, retry and first-run instructions. If players cannot finish unaided, revise the route before making more content.'],
  ['Weeks 7–10','Make the game repeatable','Reuse the mission module for the river and recovery contracts. Add local saves, replay medals, audio cues and accessible options. Freeze new features.'],
  ['Weeks 11–12','Qualify a candidate','Run the external playtest, migration and GPU matrix. Publish only if the release criteria pass.'],
  ['Weeks 13–18','Reserve for fixes','Allow time for streaming, camera, compatibility and feedback fixes. If necessary release one polished contract as a free demo while the full game remains in test.'],
]
export const solo = 'For one full-time developer, start with Ridge Relay alone. At three contributors the demo represents roughly 12–18 person-weeks, and the public game 36–54 person-weeks in total. Actual solo delivery depends on how much of that work can be cut. Re-estimate from the first finished contract. Without additional online engineering support, leave the co-op dates open.'
