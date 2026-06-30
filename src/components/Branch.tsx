/** Connecteur vertical entre deux nœuds. S'illumine quand le niveau précédent est terminé. */
export default function Branch({ lit }: { lit: boolean }) {
  return (
    <div className="flex h-8 justify-center" aria-hidden="true">
      <div
        className={
          'w-[3px] rounded-full transition-colors duration-700 ' +
          (lit ? 'bg-neon-green' : 'bg-line')
        }
        style={lit ? { boxShadow: '0 0 10px rgba(124,255,79,.7)' } : undefined}
      />
    </div>
  )
}
