import type { Level, NodeState } from '../types'

const STATE_META: Record<NodeState, { label: string; badge: string }> = {
  locked: { label: 'Verrouillé', badge: '🔒' },
  current: { label: 'Objectif actuel', badge: '⚔️' },
  completed: { label: 'Boss vaincu', badge: '✅' },
}

export default function SkillNode({
  level,
  state,
  onOpen,
}: {
  level: Level
  state: NodeState
  onOpen: () => void
}) {
  const meta = STATE_META[state]
  const isFinal = level.isFinalNode

  const ring =
    state === 'completed'
      ? 'border-neon-green/70 bg-surface-2'
      : state === 'current'
        ? 'border-neon-green bg-surface-2'
        : 'border-line bg-surface'

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Niveau ${level.number} — ${level.title} — ${meta.label}`}
      className={
        'group relative flex w-full max-w-xl items-center gap-4 rounded-2xl border px-4 py-4 text-left transition ' +
        'hover:-translate-y-0.5 hover:border-neon-cyan focus-visible:border-neon-cyan ' +
        ring +
        (state === 'current' ? ' animate-[pulse-glow_2.2s_ease-in-out_infinite]' : '') +
        (state === 'locked' ? ' opacity-70' : '')
      }
    >
      {/* Pastille icône + numéro */}
      <div
        className={
          'flex size-14 shrink-0 items-center justify-center rounded-xl border text-2xl ' +
          (state === 'locked' ? 'border-line bg-base blur-[1.5px]' : 'border-line bg-base')
        }
      >
        <span aria-hidden="true">{state === 'locked' && !isFinal ? '🔒' : level.icon}</span>
      </div>

      <div className={'min-w-0 flex-1 ' + (state === 'locked' ? 'select-none' : '')}>
        <div className="flex items-center gap-2">
          <span className="font-display text-xs font-bold tracking-widest text-neon-cyan">
            {isFinal ? 'NEW GAME +' : `NIVEAU ${level.number}`}
          </span>
          <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-dim">
            <span aria-hidden="true">{meta.badge} </span>
            {meta.label}
          </span>
        </div>
        <h3
          className={
            'truncate font-display text-lg font-bold ' +
            (state === 'locked' ? 'text-ink-dim blur-[2px]' : 'text-ink')
          }
        >
          {level.title}
        </h3>
        <p
          className={
            'truncate text-sm text-ink-dim ' + (state === 'locked' ? 'blur-[2px]' : '')
          }
        >
          {state === 'locked' ? '🔒 Récompense à débloquer' : level.subtitle}
        </p>
      </div>
    </button>
  )
}
