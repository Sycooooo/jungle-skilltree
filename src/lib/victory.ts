import confetti from 'canvas-confetti'

const NEON = ['#7cff4f', '#ff3cac', '#39e5ff', '#ffd166']

/** Confettis discrets façon « boss vaincu » — respecte prefers-reduced-motion. */
export function fireConfetti(): void {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduce) return
  const burst = (originX: number) =>
    confetti({
      particleCount: 55,
      spread: 70,
      startVelocity: 38,
      gravity: 0.9,
      ticks: 160,
      scalar: 0.9,
      origin: { x: originX, y: 0.6 },
      colors: NEON,
    })
  burst(0.3)
  burst(0.7)
}

/** Petit arpège de victoire synthétisé (off par défaut, déclenché seulement si activé). */
export function playVictorySound(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AudioCtx()
    const notes = [523.25, 659.25, 783.99, 1046.5] // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      const t0 = ctx.currentTime + i * 0.09
      gain.gain.setValueAtTime(0.0001, t0)
      gain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.35)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t0)
      osc.stop(t0 + 0.4)
    })
    setTimeout(() => ctx.close(), 1200)
  } catch {
    /* audio indisponible : on ignore silencieusement */
  }
}
