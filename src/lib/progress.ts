import type { Level, NodeState, ProgressState } from '../types'

export const STORAGE_KEY = 'jungle-skilltree:progress'
export const XP_PER_LEVEL = 100

export function defaultState(): ProgressState {
  return { version: 1, completed: [], notes: {}, listened: {}, soundEnabled: false }
}

/**
 * Charge la progression depuis localStorage.
 * Tolérant aux pannes (mode privé, quota) et aux anciens formats : retourne
 * toujours un état valide, jamais d'exception.
 */
export function loadProgress(): { state: ProgressState; storageOk: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { state: defaultState(), storageOk: true }
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    // Migration douce : on repart du défaut et on greffe ce qui est présent/valide.
    const state: ProgressState = {
      ...defaultState(),
      ...parsed,
      version: 1,
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      listened: parsed.listened && typeof parsed.listened === 'object' ? parsed.listened : {},
      soundEnabled: Boolean(parsed.soundEnabled),
    }
    return { state, storageOk: true }
  } catch {
    return { state: defaultState(), storageOk: false }
  }
}

/** Sauvegarde la progression. Retourne false si le stockage est indisponible. */
export function saveProgress(state: ProgressState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

/** Vide proprement la clé de progression du site. */
export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* stockage indispo : l'état mémoire est déjà réinitialisé par le reducer */
  }
}

/** Les niveaux « complétables » (tous sauf le nœud final New Game+). */
export function completableLevels(levels: Level[]): Level[] {
  return levels.filter((l) => !l.isFinalNode)
}

export function finalNode(levels: Level[]): Level | undefined {
  return levels.find((l) => l.isFinalNode)
}

/**
 * Id du niveau « courant » = premier niveau complétable non terminé.
 * Si tous les complétables sont terminés, le nœud final (New Game+) devient courant.
 */
export function currentLevelId(levels: Level[], completed: string[]): string | undefined {
  const done = new Set(completed)
  const next = completableLevels(levels).find((l) => !done.has(l.id))
  if (next) return next.id
  return finalNode(levels)?.id
}

/** État dérivé d'un niveau. La règle linéaire stricte est garantie par completeBoss. */
export function getNodeState(level: Level, levels: Level[], completed: string[]): NodeState {
  if (completed.includes(level.id)) return 'completed'
  if (level.id === currentLevelId(levels, completed)) return 'current'
  return 'locked'
}

/**
 * Marque un boss comme battu. N'autorise QUE le niveau courant (progression
 * strictement linéaire : impossible de sauter un niveau). Idempotent.
 */
export function completeBoss(level: Level, levels: Level[], completed: string[]): string[] {
  if (level.isFinalNode) return completed // New Game+ n'a pas de boss
  if (level.id !== currentLevelId(levels, completed)) return completed
  if (completed.includes(level.id)) return completed
  return [...completed, level.id]
}

/** Compteur pour la barre : X / N niveaux complétables (New Game+ exclu). */
export function progressCount(levels: Level[], completed: string[]) {
  const completables = completableLevels(levels)
  const done = completables.filter((l) => completed.includes(l.id)).length
  return { done, total: completables.length, xp: done * XP_PER_LEVEL }
}

/** URL de recherche YouTube préremplie (bonus inventaire / écoute). */
export function youtubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}
