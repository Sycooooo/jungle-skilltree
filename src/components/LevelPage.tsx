import { useEffect, useRef, type ReactNode } from 'react'
import type { Level, NodeState } from '../types'
import { renderMarkdown } from '../lib/markdown'
import ListeningList from './ListeningList'
import Inventory from './Inventory'
import NotesEditor from './NotesEditor'

type Accent = 'green' | 'cyan' | 'magenta' | 'amber'

const ACCENT: Record<Accent, { border: string; text: string; chipBg: string }> = {
  green: { border: 'border-l-neon-green', text: 'text-neon-green', chipBg: 'bg-neon-green/10' },
  cyan: { border: 'border-l-neon-cyan', text: 'text-neon-cyan', chipBg: 'bg-neon-cyan/10' },
  magenta: { border: 'border-l-neon-magenta', text: 'text-neon-magenta', chipBg: 'bg-neon-magenta/10' },
  amber: { border: 'border-l-neon-amber', text: 'text-neon-amber', chipBg: 'bg-neon-amber/10' },
}

function SectionCard({
  icon,
  title,
  accent,
  children,
}: {
  icon: string
  title: string
  accent: Accent
  children: ReactNode
}) {
  const a = ACCENT[accent]
  return (
    <section
      className={`rounded-2xl border border-line ${a.border} border-l-4 bg-surface/70 p-5 sm:p-6`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`flex size-9 items-center justify-center rounded-xl ${a.chipBg} text-lg`}
          aria-hidden="true"
        >
          {icon}
        </span>
        <h2 className={`font-display text-sm font-bold uppercase tracking-widest ${a.text}`}>
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}

const BADGE: Record<NodeState, { label: string; icon: string; cls: string }> = {
  locked: { label: 'Verrouillé', icon: '🔒', cls: 'border-line text-ink-dim' },
  current: { label: 'Objectif actuel', icon: '⚔️', cls: 'border-neon-green/60 text-neon-green' },
  completed: { label: 'Boss vaincu', icon: '✅', cls: 'border-neon-green/60 text-neon-green' },
}

export default function LevelPage({
  level,
  state,
  note,
  listened,
  onBack,
  onSetNote,
  onToggleListened,
  onBeatBoss,
}: {
  level: Level
  state: NodeState
  note: string
  listened: number[]
  onBack: () => void
  onSetNote: (text: string) => void
  onToggleListened: (index: number) => void
  onBeatBoss: () => void
}) {
  const topRef = useRef<HTMLDivElement>(null)
  const isLocked = state === 'locked'
  const badge = BADGE[state]

  // Remonte en haut à chaque changement de niveau + Échap = retour.
  useEffect(() => {
    topRef.current?.focus()
    window.scrollTo({ top: 0 })
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onBack()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [level.id, onBack])

  return (
    <div ref={topRef} tabIndex={-1} className="min-h-full animate-[rise_0.3s_ease-out_both] outline-none">
      {/* Barre de navigation */}
      <div className="sticky top-0 z-20 border-b border-line bg-base/85 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-semibold text-ink transition hover:border-neon-cyan hover:text-neon-cyan"
          >
            ← Retour à l’arbre
          </button>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${badge.cls}`}
          >
            <span aria-hidden="true">{badge.icon}</span>
            {badge.label}
          </span>
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 pb-28 pt-8">
        {/* Hero */}
        <header className="mb-8 text-center">
          <div
            className="mx-auto mb-4 flex size-24 items-center justify-center rounded-3xl border border-line bg-surface text-5xl"
            style={{ boxShadow: '0 0 40px rgba(124,255,79,.18)' }}
            aria-hidden="true"
          >
            {level.icon}
          </div>
          <p className="font-display text-xs font-bold tracking-[0.3em] text-neon-cyan">
            {level.isFinalNode ? 'NEW GAME +' : `NIVEAU ${level.number}`}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black text-ink sm:text-4xl">
            {level.title}
          </h1>
          <p className="mt-2 text-base text-ink-dim">{level.subtitle}</p>
          <p className="mx-auto mt-5 max-w-xl border-y border-line py-4 text-lg italic leading-relaxed text-ink/90">
            {level.concept}
          </p>
        </header>

        {isLocked ? (
          <div className="rounded-2xl border border-line bg-surface/70 p-10 text-center">
            <span className="text-5xl" aria-hidden="true">🔒</span>
            <h2 className="mt-4 font-display text-xl font-bold text-ink">Niveau verrouillé</h2>
            <p className="mx-auto mt-2 max-w-sm text-ink-dim">
              Termine le niveau précédent pour débloquer cette récompense. La Jungle se mérite. 🌿
            </p>
            <div className="relative mt-6 overflow-hidden rounded-xl">
              <div
                className="prose-lore pointer-events-none max-h-40 select-none overflow-hidden text-left blur-[6px]"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(level.lore) }}
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent" />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <SectionCard icon="📖" title="Le Lore" accent="cyan">
              <div
                className="prose-lore lore-drop"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(level.lore) }}
              />
            </SectionCard>

            <SectionCard icon="🎧" title="Écoute active" accent="magenta">
              <ListeningList items={level.listening} listened={listened} onToggle={onToggleListened} />
            </SectionCard>

            <SectionCard icon="🗺️" title="La Quête Principale" accent="green">
              <div
                className="prose-lore"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(level.mainQuest) }}
              />
            </SectionCard>

            <SectionCard icon="🎒" title="L’Inventaire" accent="amber">
              <Inventory inventory={level.inventory} />
            </SectionCard>

            {level.pitfalls && level.pitfalls.length > 0 && (
              <SectionCard icon="🆘" title="Tu bloques ?" accent="amber">
                <p className="mb-3 text-sm text-ink-dim">
                  Les galères que tout le monde rencontre sur ce niveau (repérées dans la communauté
                  Jungle/DnB) et comment les débloquer. Un boss coriace, ça se contourne. 💪
                </p>
                <div className="flex flex-col gap-2">
                  {level.pitfalls.map((p, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-line bg-base/50 [&[open]]:border-neon-amber/40"
                    >
                      <summary className="flex cursor-pointer list-none items-start gap-2 p-3 marker:hidden">
                        <span aria-hidden="true" className="pt-0.5">😵</span>
                        <span className="flex-1 text-sm font-semibold text-ink">{p.problem}</span>
                        <span className="chev pt-0.5 text-neon-amber transition-transform group-open:rotate-90">
                          ▶
                        </span>
                      </summary>
                      <div className="flex items-start gap-2 border-t border-line px-3 py-3">
                        <span aria-hidden="true" className="pt-0.5 text-neon-green">✅</span>
                        <p className="flex-1 text-sm leading-relaxed text-ink-dim">{p.fix}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </SectionCard>
            )}

            {level.bossFight && (
              <SectionCard icon="👾" title="Boss Fight" accent="magenta">
                <div
                  className="prose-lore"
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(level.bossFight) }}
                />
              </SectionCard>
            )}

            <SectionCard icon="📝" title="Mes notes" accent="cyan">
              <NotesEditor value={note} onChange={onSetNote} />
            </SectionCard>
          </div>
        )}
      </article>

      {/* Action Boss fixée en bas (niveau courant non-final) */}
      {state === 'current' && !level.isFinalNode && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 backdrop-blur">
          <div className="mx-auto max-w-3xl px-4 py-3">
            <button
              type="button"
              onClick={onBeatBoss}
              className="w-full rounded-xl bg-gradient-to-r from-neon-green to-neon-cyan px-4 py-3.5 font-display text-base font-bold text-base transition hover:brightness-110 active:scale-[0.99]"
            >
              ⚔️ J’ai battu le Boss
            </button>
          </div>
        </div>
      )}
      {state === 'completed' && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 py-4 text-center font-display text-sm font-bold text-neon-green backdrop-blur">
          ✅ Boss vaincu — niveau terminé
        </div>
      )}
    </div>
  )
}
