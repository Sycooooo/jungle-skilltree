import { useEffect, useRef } from 'react'

export default function ResetDialog({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void
  onCancel: () => void
}) {
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    cancelRef.current?.focus()
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70" onClick={onCancel} aria-hidden="true" />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="reset-title"
        aria-describedby="reset-desc"
        className="relative w-full max-w-sm rounded-2xl border border-line bg-surface p-6 shadow-2xl"
      >
        <h2 id="reset-title" className="font-display text-lg font-bold text-ink">
          Réinitialiser ta progression ?
        </h2>
        <p id="reset-desc" className="mt-2 text-sm text-ink-dim">
          Tous tes niveaux validés, tes notes et tes morceaux cochés seront effacés. Cette action est
          irréversible.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-neon-cyan"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-neon-magenta px-4 py-2 text-sm font-bold text-base transition hover:brightness-110"
          >
            Tout effacer
          </button>
        </div>
      </div>
    </div>
  )
}
