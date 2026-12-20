export const preview = 'https://unified-planet.cube3.chatgpt.site/'
export const sceneUrl = (route: string) => preview + route
export const art = (name: string) => './' + (['valley', 'nerea', 'ridge'].includes(name) ? '' : 'scenes/') + name +
  (['farm', 'canopy', 'veyrak', 'cockpit'].includes(name) ? '.webp' : '.jpg')

export const scenes = [
  { title: 'Orbital flight', image: 'orbit', place: 'Nerea', route: '', system: 'universe',
    description: 'A 3D game engine for the browser. Fly from orbit to the forest floor with C++, WebAssembly and WebGPU.' },
  { title: 'Mountain Valley', image: 'valley', place: 'Nerea', route: '#mira', system: 'terrain',
    description: 'Walk through Mountain Valley. Watch the grass react to each step and the camera move around the trees.' },
  { title: 'Ridge climb', image: 'ridge', place: 'Mira', route: '#mira-climb', system: 'motion',
    description: 'Follow Mira up the ridge. The controller reads the slope, finds handholds and eases back into a walk at the crest.' },
  { title: 'Hydroponics 03', image: 'farm', place: 'Level Studio', route: 'level.html?level=hydroponics', system: 'spaces',
    description: 'Step inside the growing tower. Inspect its circular decks, ride the lift and follow the crop cycle from harvest to regrowth.' },
]

export type System = {
  id: string, label: string, title: string, image: string, intro: string,
  facts: [string, string][], limit: string, lab: string, pages: [number, number, string][]
}

export const systems: System[] = [
  {
    id: 'runtime', label: 'C++ & WebAssembly', title: 'What happens in a frame', image: 'valley-air',
    intro: 'The browser handles the controls and schedules work. WebAssembly advances the simulation. WebGPU turns the visible part of the world into a frame.',
    facts: [
      ['Input and simulation', 'The flight controller reads the pilot’s input and advances the pose. C++ kernels compiled to WebAssembly handle work such as stellar calculations, terrain generation and character skinning. JavaScript also owns parts of the simulation, including the walking clock.'],
      ['Workers', 'Terrain preparation runs ahead of the camera. The renderer keeps drawing a compatible mesh while a worker prepares the next one. A stale result can be recycled. Only matching topology permits a partial upload.'],
      ['GPU passes', 'Compute work prepares visible plants and terrain. Raster passes draw geometry and shadows. Atmosphere, clouds and frame reconstruction finish the view. A software path supports a subset of the experience.'],
    ],
    limit: 'The scene still supplies local ground and collision queries. Running the same movement rules on a server requires an independent world query interface.',
    lab: 'terrain', pages: [[0, 4, 'Frame ownership'], [0, 5, 'Terrain requests']],
  },
  {
    id: 'universe', label: 'Universe & flight', title: 'From Helion to Nerea', image: 'orbit',
    intro: 'Helion is system zero. The chart accepts a million system seeds and builds one catalogue at a time. Nerea is the most detailed world, with Selene orbiting it.',
    facts: [
      ['Stellar catalogue', 'The stellar kernel derives luminosity, orbital periods, gravity and estimated temperatures. Each system has eight catalogue entries. A moon inherits its parent’s motion. The asteroid belt uses one traversable target.'],
      ['Approach', 'Flight switches between a body-centred view and a local surface frame. Near the ground the controller limits descent speed. The cockpit, chart and horizon follow the pilot through the transition.'],
      ['Try a transfer', 'Press K in the flight view to open the system chart. J starts the Nerea–Selene transfer. L lands on solid terrain. Orvantis has a minimum approach altitude and no walkable surface.'],
    ],
    limit: 'Transfers use a compressed transition. Remote destinations use generated surface profiles and simplified atmospheres. The seed count describes possible catalogues. Only one system is materialised at a time.',
    lab: 'planetary', pages: [[0, 6, 'The Helion system'], [0, 9, 'Eight destinations'], [0, 13, 'Flight frames']],
  },
  {
    id: 'terrain', label: 'Terrain & streaming', title: 'A landscape at two speeds', image: 'summit',
    intro: 'From altitude a mountain needs a stable silhouette. At walking speed the same surface must support a boot, a wheel and the base of a tree.',
    facts: [
      ['Local geometry', 'Terrain rings concentrate triangles close to the camera. Coarser samples carry distant ridges. Morphing at transitions and anchored features help prevent the crest from changing shape during a descent.'],
      ['Prediction', 'Position, altitude and recent travel tell the worker where detail will be needed. It checks existing coverage first. Camera movement, chart changes and material settings all affect which results can be reused.'],
      ['Surface materials', 'Slope, erosion, moisture and wear influence exposed stone, soil, verges and wheel tracks. On generated rocky worlds a C++ worker bakes height, hardness, drainage and sediment into regional maps.'],
    ],
    limit: 'Rendering detail can vary by device. A shared world needs a versioned collision surface and obstacle set that stay fixed across graphics presets.',
    lab: 'terrain', pages: [[0, 16, 'Contour map'], [0, 18, 'Ridge stability'], [0, 20, 'Worker demand']],
  },
  {
    id: 'ecology', label: 'Biomes & wildlife', title: 'From a canopy to a blade', image: 'meadow',
    intro: 'The biome catalogue spans fourteen climates. Ground cover, trees, water and wildlife have different detail budgets at altitude and at eye level.',
    facts: [
      ['Trees', 'Near trees use branch geometry. Distant crowns use a set of pre-rendered views selected by viewing direction. Stable root positions keep density changes from moving the forest.'],
      ['Grass', 'Close patches resolve into curved blades with wind response. The walker leaves a continuous local displacement trail. Follow-camera framing and vegetation visibility have to agree even when the actor has already passed a flower.'],
      ['Wildlife', 'Ten species profiles include deer, trout, wolves and the Veyrak. Skin weights deform a single mesh. Population, movement and rig adjustments are saved locally and can be inspected in a habitat.'],
    ],
    limit: 'A shared simulation needs rules for which animals can block a player or change a resource. Decorative motion can stay local and use distance-based updates.',
    lab: 'wildlife', pages: [[0, 24, 'Biome distribution'], [0, 34, 'Tree atlas'], [0, 40, 'Species']],
  },
  {
    id: 'render', label: 'Light, water & image', title: 'Rendering the horizon', image: 'water',
    intro: 'Water reflects the sky, haze separates distant ridges and volumetric clouds give the pilot a sense of altitude. Each effect has to hold up during a turn.',
    facts: [
      ['Atmosphere', 'Sun direction affects terrain, cloud light and the visible moon. The main cloud layer on Nerea sits between 2,350 and 5,000 metres. Temporal reuse reduces the amount of cloud work per frame.'],
      ['Filtering', 'Thin foliage, shorelines, specular water and cockpit edges need different treatment. The renderer combines material filtering, temporal history and resolution controls. Rapid camera motion is a useful stress test for history rejection.'],
      ['Stereo preview', 'The VR settings include seated WebXR, a headset tracking check and desktop stereo preview. The two eyes share a simulation update and use distinct tracked views. Compatibility and direct GPU presentation require separate hardware checks.'],
    ],
    limit: 'The recorded flight audit measures one route. It cannot certify every GPU, refresh rate or headset. Check frame-time tails and visible artifacts together.',
    lab: 'flight', pages: [[0, 28, 'Water'], [0, 30, 'Cloud history'], [0, 41, 'Image quality']],
  },
  {
    id: 'motion', label: 'Motion & physics', title: 'A step starts with contact', image: 'climb',
    intro: 'Mira’s controller advances at 120 Hz. The distance she actually travels after collision drives her stride. The follow camera has its own motion.',
    facts: [
      ['Walking and climbing', 'Retargeted walk, run and uphill captures share a gait phase. A terrain sweep and trunk sliding determine travel. Steep ground adds hand support. A slower release of the grade used for pace prevents a sudden sprint at the crest.'],
      ['Hands, feet and camera', 'Terrain samples guide planted boots. Reach tests decide whether a grip is possible before a mantle. A separate camera target and obstruction checks keep the lens clear as the character turns. The animation interpolates between ticks.'],
      ['Local body solver', 'The physics region handles spheres and axis-aligned boxes, translation, impulses, sleeping and wake-up. A footprint-centre height sample and static boxes provide support. Walking, riding, wildlife and flight still have separate controllers.'],
    ],
    limit: 'The local solver has no rotational dynamics. Its capped substeps cannot guarantee fast projectiles hit thin surfaces. A server needs swept queries, moving platforms and reproducible contacts before shared physics can be trusted.',
    lab: 'characters', pages: [[1, 5, 'Simulation clock'], [1, 16, 'Recovery pace'], [1, 18, 'Follow camera'], [1, 28, 'Gravity']],
  },
  {
    id: 'spaces', label: 'Buildings & interaction', title: 'Walkable spaces in Meridian', image: 'farm',
    intro: 'A building has to work from a distant flyby down to a door, a lift and a terminal that a player can use.',
    facts: [
      ['Architecture', 'Building Studio exposes tower proportions, structural detail and lighting. Level Studio connects rooms, bridges and quays. Headquarters, Crescent Tower and Kestrel link exterior scale to walkable interiors.'],
      ['Interaction', 'Hydroponics 03 pairs its lift with growing decks and a harvest cycle. UI Terminal 01 tests a readable interactive surface inside a 3D level. These make compact tests for movement, input focus and shared state.'],
      ['Local economy', 'A player on foot can gather resources from the system chart. The hold has a 40-tonne limit. Depleted cells recover after an hour. Sales on Nerea, visits and balances are saved in the current browser profile.'],
    ],
    limit: 'A browser save cannot settle a shared sale. Each resource, lift and terminal needs an identity, an owner and a rule for simultaneous actions.',
    lab: 'levels', pages: [[0, 9, 'Resource catalogue'], [1, 24, 'Traversal constraints']],
  },
  {
    id: 'tools', label: 'Characters & audio', title: 'A crew with a voice', image: 'mira',
    intro: 'Rowan and Mira share a character pipeline for facial expression, skeletal motion and dialogue. Their studio combines manual direction with optional local models.',
    facts: [
      ['Character authoring', 'Inspect a rig from eyes to hands, fit a portrait, adjust expression strength and export a GLB. The traversal playground can replay a single checkpoint while a designer inspects hand and foot placement.'],
      ['Dialogue', 'Write exchanges by hand or ask Qwen for a draft and emotion suggestions. Chatterbox produces speech. Lip-sync processing maps audio to mouth cues. The generated exchange can be played at the Meridian terrace.'],
      ['Playback and capture', 'The mixer separates ambience, effects, voice and music. Studio recordings and flight capture help compare a movement or lighting change against a previous run. Model downloads and audio processing have their own memory cost.'],
    ],
    limit: 'Generation is optional and device-dependent. A shared session needs a common line identifier, start time, approved audio and a fallback for clients without the model.',
    lab: 'dialogue', pages: [[1, 6, 'Character motion'], [1, 33, 'Capture and rig credits']],
  },
]
