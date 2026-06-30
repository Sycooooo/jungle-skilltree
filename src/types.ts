export type Listening = {
  artist: string
  track: string
  focus: string
}

export type Inventory = {
  youtube: string[]
  plugins: string[]
  resources: string[]
}

/** Galère récurrente (issue des forums/communauté) + sa parade. */
export type Pitfall = {
  problem: string
  fix: string
}

export type Level = {
  id: string
  number: number | '∞'
  icon: string
  title: string
  subtitle: string
  concept: string
  lore: string
  listening: Listening[]
  mainQuest: string
  inventory: Inventory
  pitfalls?: Pitfall[]
  bossFight?: string
  isFinalNode: boolean
}

export type PluginRef = { name: string; use: string }

export type Prologue = {
  title: string
  intro: string
  laws: string[]
  tip: string
}

export type Meta = {
  title: string
  subtitle: string
  prologue: Prologue
  plugins: PluginRef[]
  note: string
}

export type GuideData = {
  meta: Meta
  levels: Level[]
}

/** État de progression persisté dans localStorage. `version` permet les migrations futures. */
export type ProgressState = {
  version: 1
  completed: string[] // ex. ["level-0", "level-1"]
  notes: Record<string, string> // id du niveau -> note perso (bonus)
  listened: Record<string, number[]> // id du niveau -> index des morceaux cochés (bonus)
  soundEnabled: boolean // feedback sonore de victoire (off par défaut)
}

export type NodeState = 'locked' | 'current' | 'completed'
