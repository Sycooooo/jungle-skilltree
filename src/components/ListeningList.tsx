import type { Listening } from '../types'
import { youtubeSearchUrl } from '../lib/progress'

export default function ListeningList({
  items,
  listened,
  onToggle,
}: {
  items: Listening[]
  listened: number[]
  onToggle: (index: number) => void
}) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-ink-dim">
        Pas de playlist pour ce nœud — c’est l’endgame, fais tes propres découvertes. 🎧
      </p>
    )
  }
  return (
    <div className="flex flex-col gap-3">
      {items.map((it, i) => {
        const checked = listened.includes(i)
        return (
          <article
            key={i}
            className={
              'rounded-2xl border bg-base/50 p-4 transition ' +
              (checked ? 'border-neon-green/40' : 'border-line hover:border-neon-cyan/50')
            }
          >
            <div className="flex items-start gap-3">
              <div
                className={
                  'flex size-9 shrink-0 items-center justify-center rounded-full border font-display text-sm font-bold ' +
                  (checked
                    ? 'border-neon-green/60 bg-neon-green/15 text-neon-green'
                    : 'border-line text-ink-dim')
                }
                aria-hidden="true"
              >
                {checked ? '✓' : i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-display text-base font-bold text-ink">{it.artist}</span>
                  <span className="text-ink-dim">—</span>
                  <span
                    className={
                      'text-base font-medium ' +
                      (checked ? 'text-ink-dim line-through' : 'text-neon-cyan')
                    }
                  >
                    {it.track}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">{it.focus}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={youtubeSearchUrl(`${it.artist} ${it.track}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-neon-magenta/50 px-3 py-1 text-xs font-semibold text-neon-magenta transition hover:bg-neon-magenta/10"
                  >
                    ▶ Écouter sur YouTube
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggle(i)}
                    aria-pressed={checked}
                    className={
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ' +
                      (checked
                        ? 'bg-neon-green/15 text-neon-green'
                        : 'border border-line text-ink-dim hover:border-neon-green/50 hover:text-ink')
                    }
                  >
                    {checked ? '✓ Écouté' : 'Marquer écouté'}
                  </button>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
