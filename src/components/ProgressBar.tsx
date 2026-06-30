import type { Level } from '../types'
import { progressCount } from '../lib/progress'

export default function ProgressBar({
  levels,
  completed,
}: {
  levels: Level[]
  completed: string[]
}) {
  const { done, total, xp } = progressCount(levels, completed)
  const pct = total > 0 ? Math.round((done / total) * 100) : 0
  const xpLabel = xp === 0 ? '0 XP — c’est largement suffisant pour commencer' : `${xp} XP`

  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-end justify-between gap-3">
        <span className="font-display text-sm tracking-wide text-ink-dim">
          {done} / {total} niveaux complétés
        </span>
        <span className="font-display text-sm font-bold text-neon-green">{xpLabel}</span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full border border-line bg-surface-2"
        role="progressbar"
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`Progression : ${done} sur ${total} niveaux`}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-neon-cyan via-neon-green to-neon-magenta transition-[width] duration-700 ease-out"
          style={{ width: `${pct}%`, boxShadow: '0 0 14px rgba(124,255,79,.55)' }}
        />
      </div>
    </div>
  )
}
