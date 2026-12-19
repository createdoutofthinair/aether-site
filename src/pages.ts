import extracted from './pages.json'
import type { Volume } from './guides'

type Note = { heading: string } | { body: string }
type Page = { title: string, notes: Note[], keywords: string }

export const pages: Record<Volume['slug'], Page[]> = extracted

export function searchPages(volume: Volume, input: string) {
  const tokens = input.toLowerCase().trim().split(/[^\p{L}\p{N}+.]+/u).filter(Boolean)
  return pages[volume.slug].flatMap(({ title, notes, keywords }, i) => {
    const text = [title, ...notes.map(n => 'body' in n ? n.body : n.heading), keywords].join(' ').toLowerCase()
    const words = text.split(/[^\p{L}\p{N}+.]+/u)
    return tokens.every(token => words.some(word => word.startsWith(token))) ? [{ title, number: i + 1 }] : []
  })
}
