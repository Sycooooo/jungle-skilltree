import { useEffect, useRef, useState } from 'react'

export default function SettingsMenu({
  soundEnabled,
  onToggleSound,
  onRequestReset,
}: {
  soundEnabled: boolean
  onToggleSound: () => void
  onRequestReset: () => void
}) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Réglages"
        className="rounded-lg border border-line bg-surface px-3 py-2 text-ink-dim transition hover:border-neon-cyan hover:text-ink"
      >
        ⚙️
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-30 mt-2 w-60 rounded-xl border border-line bg-surface p-3 shadow-2xl"
        >
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 hover:bg-surface-2">
            <span className="text-sm text-ink">🔊 Son de victoire</span>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={onToggleSound}
              className="size-4 accent-[var(--color-neon-green)]"
            />
          </label>
          <p className="px-2 pb-2 text-xs text-ink-dim">
            {soundEnabled ? 'Activé' : 'Désactivé par défaut.'}
          </p>
          <div className="my-1 border-t border-line" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              onRequestReset()
            }}
            className="w-full rounded-lg px-2 py-2 text-left text-sm text-ink-dim transition hover:bg-surface-2 hover:text-neon-magenta"
          >
            ♻️ Réinitialiser ma progression
          </button>
        </div>
      )}
    </div>
  )
}
