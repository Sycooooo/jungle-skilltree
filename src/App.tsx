import { useEffect, useState } from 'react'
import type { GuideData, Level } from './types'
import rawData from './data/levels.json'
import { getNodeState } from './lib/progress'
import { fireConfetti, playVictorySound } from './lib/victory'
import { useProgress } from './hooks/useProgress'
import SkillTree from './components/SkillTree'
import LevelPage from './components/LevelPage'
import ProgressBar from './components/ProgressBar'
import SettingsMenu from './components/SettingsMenu'
import ResetDialog from './components/ResetDialog'

const data = rawData as unknown as GuideData
const levels = data.levels

/** Routing minimaliste par hash : #/ = arbre, #/level-1 = page du niveau. */
function useHashRoute(): [string, (hash: string) => void] {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return [hash, (h: string) => (window.location.hash = h)]
}

export default function App() {
  const { state, storageOk, beatBoss, toggleSound, setNote, toggleListened, reset } = useProgress()
  const [hash, setHash] = useHashRoute()
  const [resetOpen, setResetOpen] = useState(false)

  const routeId = hash.replace(/^#\/?/, '')
  const openLevel = routeId ? levels.find((l) => l.id === routeId) ?? null : null

  function goHome() {
    setHash('#/')
  }

  function handleBeatBoss(level: Level) {
    beatBoss(level, levels)
    fireConfetti()
    if (state.soundEnabled) playVictorySound()
  }

  // ----- Page de niveau plein écran -----
  if (openLevel) {
    return (
      <>
        <LevelPage
          level={openLevel}
          state={getNodeState(openLevel, levels, state.completed)}
          note={state.notes[openLevel.id] ?? ''}
          listened={state.listened[openLevel.id] ?? []}
          onBack={goHome}
          onSetNote={(text) => setNote(openLevel.id, text)}
          onToggleListened={(index) => toggleListened(openLevel.id, index)}
          onBeatBoss={() => handleBeatBoss(openLevel)}
        />
        {resetOpen && (
          <ResetDialog
            onConfirm={() => {
              reset()
              setResetOpen(false)
              goHome()
            }}
            onCancel={() => setResetOpen(false)}
          />
        )}
      </>
    )
  }

  // ----- Accueil : l'arbre -----
  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-20 border-b border-line bg-base/85 backdrop-blur">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-lg font-black tracking-wide text-ink sm:text-xl">
                🌳 {data.meta.title}
              </h1>
              <p className="truncate text-xs text-ink-dim">{data.meta.subtitle}</p>
            </div>
            <SettingsMenu
              soundEnabled={state.soundEnabled}
              onToggleSound={toggleSound}
              onRequestReset={() => setResetOpen(true)}
            />
          </div>
          <ProgressBar levels={levels} completed={state.completed} />
        </div>
      </header>

      {!storageOk && (
        <div className="mx-auto max-w-3xl px-4 pt-3">
          <p className="rounded-lg border border-neon-amber/50 bg-base p-2 text-center text-xs text-neon-amber">
            ⚠️ Le stockage local est indisponible : ta progression ne sera pas conservée après
            fermeture.
          </p>
        </div>
      )}

      <main className="mx-auto max-w-3xl px-4 py-6">
        <details className="mb-6 rounded-xl border border-line bg-surface/60 p-4 [&[open]>summary>span.chev]:rotate-90">
          <summary className="flex cursor-pointer list-none items-center gap-2 font-display text-sm font-bold text-ink marker:hidden">
            <span className="chev inline-block text-neon-green transition-transform">▶</span>
            📜 {data.meta.prologue.title}
          </summary>
          <div className="prose-lore pt-3 text-sm">
            <p>{data.meta.prologue.intro}</p>
            <ul>
              {data.meta.prologue.laws.map((law, i) => (
                <li key={i}>{law}</li>
              ))}
            </ul>
            <p className="font-semibold text-neon-amber">{data.meta.prologue.tip}</p>
          </div>
        </details>

        <SkillTree levels={levels} completed={state.completed} onOpen={(l) => setHash(`#/${l.id}`)} />

        <p className="mx-auto mt-8 max-w-xl text-center text-xs text-ink-dim">{data.meta.note}</p>
      </main>

      {resetOpen && (
        <ResetDialog
          onConfirm={() => {
            reset()
            setResetOpen(false)
          }}
          onCancel={() => setResetOpen(false)}
        />
      )}
    </div>
  )
}
