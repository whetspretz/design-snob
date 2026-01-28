import { CritiqueCard } from './CritiqueCard'
import type { Critique } from '@/types/analysis'

interface CritiqueListProps {
  critiques: Critique[]
}

export function CritiqueList({
  critiques,
}: CritiqueListProps): React.ReactElement {
  if (critiques.length === 0) {
    return <></>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h3 className="font-serif text-heading-3 text-text-primary">
          Critiques
        </h3>
        <span className="text-label uppercase text-text-muted">
          {critiques.length} {critiques.length === 1 ? 'issue' : 'issues'} found
        </span>
      </div>
      <div className="space-y-4">
        {critiques.map((critique, index) => (
          <CritiqueCard key={critique.id} critique={critique} index={index} />
        ))}
      </div>
    </div>
  )
}
