export default function NotesEditor({
  value,
  onChange,
}: {
  value: string
  onChange: (text: string) => void
}) {
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Colle ici le lien SoundCloud de ta boucle, tes réglages, tes idées…"
        className="w-full resize-y rounded-xl border border-line bg-base p-3 text-sm text-ink placeholder:text-ink-dim/60 focus:border-neon-cyan focus:outline-none"
        aria-label="Notes personnelles pour ce niveau"
      />
      <p className="mt-1 text-xs text-ink-dim">Sauvegardé automatiquement sur cet appareil.</p>
    </div>
  )
}
