import type { Level } from '../types'
import { getNodeState } from '../lib/progress'
import SkillNode from './SkillNode'
import Branch from './Branch'

export default function SkillTree({
  levels,
  completed,
  onOpen,
}: {
  levels: Level[]
  completed: string[]
  onOpen: (level: Level) => void
}) {
  return (
    <ol className="flex flex-col items-center" aria-label="Arbre de compétences">
      {levels.map((level, i) => {
        const state = getNodeState(level, levels, completed)
        // La branche au-dessus du nœud i s'allume si le niveau précédent est terminé.
        const prevCompleted = i > 0 && completed.includes(levels[i - 1].id)
        return (
          <li key={level.id} className="flex w-full flex-col items-center">
            {i > 0 && <Branch lit={prevCompleted} />}
            <SkillNode level={level} state={state} onOpen={() => onOpen(level)} />
          </li>
        )
      })}
    </ol>
  )
}
