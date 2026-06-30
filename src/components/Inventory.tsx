import type { Inventory as InventoryType } from '../types'
import { youtubeSearchUrl } from '../lib/progress'

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((it, i) => (
        <span
          key={i}
          className="rounded-full border border-line bg-base px-2.5 py-1 text-xs text-ink"
        >
          {it}
        </span>
      ))}
    </div>
  )
}

export default function Inventory({ inventory }: { inventory: InventoryType }) {
  const { youtube, plugins, resources } = inventory
  return (
    <div className="flex flex-col gap-4">
      {youtube.length > 0 && (
        <div>
          <h4 className="mb-1.5 font-display text-xs font-bold uppercase tracking-widest text-neon-cyan">
            🔎 Mots-clés YouTube
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {youtube.map((q, i) => (
              <a
                key={i}
                href={youtubeSearchUrl(q)}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-neon-magenta/50 bg-base px-2.5 py-1 text-xs text-ink transition hover:border-neon-magenta hover:text-neon-magenta"
              >
                ▶ {q}
              </a>
            ))}
          </div>
        </div>
      )}

      {plugins.length > 0 && (
        <div>
          <h4 className="mb-1.5 font-display text-xs font-bold uppercase tracking-widest text-neon-green">
            🎛️ Plugins natifs FL
          </h4>
          <Chips items={plugins} />
        </div>
      )}

      {resources.length > 0 && (
        <div>
          <h4 className="mb-1.5 font-display text-xs font-bold uppercase tracking-widest text-neon-amber">
            📚 Ressources
          </h4>
          <Chips items={resources} />
        </div>
      )}
    </div>
  )
}
