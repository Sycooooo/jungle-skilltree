import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import type { Level, ProgressState } from '../types'
import { completeBoss, clearProgress, defaultState, loadProgress, saveProgress } from '../lib/progress'

type Action =
  | { type: 'COMPLETE_BOSS'; level: Level; levels: Level[] }
  | { type: 'TOGGLE_SOUND' }
  | { type: 'SET_NOTE'; id: string; text: string }
  | { type: 'TOGGLE_LISTENED'; id: string; index: number }
  | { type: 'RESET' }

function reducer(state: ProgressState, action: Action): ProgressState {
  switch (action.type) {
    case 'COMPLETE_BOSS':
      return { ...state, completed: completeBoss(action.level, action.levels, state.completed) }
    case 'TOGGLE_SOUND':
      return { ...state, soundEnabled: !state.soundEnabled }
    case 'SET_NOTE':
      return { ...state, notes: { ...state.notes, [action.id]: action.text } }
    case 'TOGGLE_LISTENED': {
      const cur = state.listened[action.id] ?? []
      const next = cur.includes(action.index)
        ? cur.filter((i) => i !== action.index)
        : [...cur, action.index]
      return { ...state, listened: { ...state.listened, [action.id]: next } }
    }
    case 'RESET':
      clearProgress()
      return defaultState()
    default:
      return state
  }
}

type Ctx = {
  state: ProgressState
  storageOk: boolean
  beatBoss: (level: Level, levels: Level[]) => void
  toggleSound: () => void
  setNote: (id: string, text: string) => void
  toggleListened: (id: string, index: number) => void
  reset: () => void
}

const ProgressContext = createContext<Ctx | null>(null)

// Init paresseuse : on lit localStorage une seule fois au montage.
const initialLoad = loadProgress()

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialLoad.state)

  // Persistance à chaque changement d'état.
  useEffect(() => {
    saveProgress(state)
  }, [state])

  const value: Ctx = {
    state,
    storageOk: initialLoad.storageOk,
    beatBoss: (level, levels) => dispatch({ type: 'COMPLETE_BOSS', level, levels }),
    toggleSound: () => dispatch({ type: 'TOGGLE_SOUND' }),
    setNote: (id, text) => dispatch({ type: 'SET_NOTE', id, text }),
    toggleListened: (id, index) => dispatch({ type: 'TOGGLE_LISTENED', id, index }),
    reset: () => dispatch({ type: 'RESET' }),
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress doit être utilisé dans <ProgressProvider>')
  return ctx
}
