export type Chapter = [page: number, title: string, description: string]
export type Volume = {
  slug: 'world' | 'motion' | 'human'
  number: string
  system: string
  title: [string, string]
  subtitle: string
  pages: number
  pdf: string
  photo: string
  chapters: Chapter[]
}

export const volumes: Volume[] = [
  {
    slug: 'world', number: '01', system: 'World systems',
    title: ['Universe &', 'World Engine'],
    subtitle: 'From an orbital system to a single blade of grass',
    pages: 45, pdf: 'AETHER-Field-Guide.pdf', photo: 'valley.jpg',
    chapters: [
      [3, 'Mountain Valley', 'Read the scene'],
      [4, 'Architecture', 'Browser, workers and GPU'],
      [6, 'Universe', 'Helion and its eight entries'],
      [13, 'Flight', 'Orbit to eye level'],
      [16, 'Terrain', 'Rings, peaks and streaming'],
      [22, 'Biomes', 'Climate, geology and roads'],
      [28, 'Water and air', 'Reflections, haze and cloud'],
      [31, 'Vegetation', 'Trees, grass and wildlife'],
      [41, 'Frame quality', 'AA, controls and audits'],
      [44, 'Field notes', 'Sources and live routes'],
    ],
  },
  {
    slug: 'motion', number: '02', system: 'Character systems',
    title: ['Motion Control', '& Physics'],
    subtitle: 'From a woodland footstep to a two-handed climb',
    pages: 34, pdf: 'AETHER-Motion-Control-and-Physics.pdf', photo: 'ridge.jpg',
    chapters: [
      [3, 'Mountain Valley', 'Read the woodland scene'],
      [4, 'Motion control', 'Input, collision and time'],
      [6, 'The human stride', 'Motion capture and gait'],
      [9, 'Ground contact', 'Terrain, boots and grass'],
      [12, 'Ridge climb', 'Grade, hand support and pace'],
      [17, 'Jump and camera', 'Flight and a clear view'],
      [20, 'Parkour', 'The course and its planner'],
      [24, 'Ledges and grips', 'Mantles, ladders and bars'],
      [28, 'Gravity and falls', 'Timing and impact'],
      [31, 'Field notes', 'Checks, controls and credits'],
    ],
  },
  {
    slug: 'human', number: '03', system: 'Character systems',
    title: ['Aether Human', '& Performance'],
    subtitle: 'From a neutral portrait to a speaking, gesturing character',
    pages: 36, pdf: 'AETHER-Human-and-Performance.pdf', photo: 'rowan.jpg',
    chapters: [
      [3, 'Portraits', 'What each camera can see'],
      [6, 'Correspondence', 'From pixels to a neutral head'],
      [11, 'The rig', 'Joints, weights and correctives'],
      [15, 'Living surfaces', 'Skin, eyes and hair'],
      [20, 'Expression', 'A pose under constraints'],
      [23, 'Speech', 'From sound to lip contact'],
      [27, 'Direction', 'Voice, words and gesture'],
      [31, 'Playback', 'A portable performance'],
      [34, 'Field notes', 'Camera direction and credits'],
    ],
  },
]

export const two = (n: number) => String(n).padStart(2, '0')
export const pdfPath = (v: Volume) => './guides/' + v.pdf
export const home = (v: Volume) => '#/' + v.slug
export const read = (v: Volume, page: number) => home(v) + '/page/' + page
export const index = (v: Volume) => home(v) + '/index'

export function parseRoute(hash: string) {
  const [, slug, section, value] = hash.split('/')
  const volume = volumes.find(v => v.slug === slug) ?? volumes[0]
  const page = section === 'page' ? Math.min(volume.pages, Math.max(1, parseInt(value, 10) || 1)) : 0
  return { volume, page, showIndex: section === 'index' }
}
