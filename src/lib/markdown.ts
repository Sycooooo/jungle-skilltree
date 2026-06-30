import { marked } from 'marked'

// Rendu Markdown léger pour le Lore. GitHub-flavoured, sauts de ligne respectés.
marked.setOptions({ gfm: true, breaks: true })

/** Convertit le markdown du guide en HTML. Synchrone (marked rend une string ici). */
export function renderMarkdown(md: string): string {
  if (!md) return ''
  return marked.parse(md) as string
}
