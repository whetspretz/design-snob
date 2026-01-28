import { Card, CardContent, Badge } from '@/components/ui'
import type { Critique } from '@/types/analysis'

interface CritiqueCardProps {
  critique: Critique
  index: number
}

export function CritiqueCard({
  critique,
  index,
}: CritiqueCardProps): React.ReactElement {
  const severityLabels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  }

  const severityColors = {
    high: 'border-l-severity-high',
    medium: 'border-l-severity-medium',
    low: 'border-l-severity-low',
  }

  return (
    <Card className={`overflow-hidden border-l-[3px] ${severityColors[critique.severity]} animate-slide-up`} style={{ animationDelay: `${index * 50}ms` }}>
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-border">
          <div className="flex items-start gap-4">
            {/* Large serif number */}
            <span className="font-serif text-heading-2 text-accent leading-none">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="font-serif text-heading-4 text-text-primary">
                {critique.persona.name}
              </p>
              <p className="text-label uppercase text-text-muted mt-1">
                {critique.persona.specialty}
              </p>
            </div>
          </div>
          <Badge variant={critique.severity}>
            {severityLabels[critique.severity]}
          </Badge>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5">
          <div>
            <h4 className="text-label uppercase text-text-muted mb-2">
              Issue
            </h4>
            <p className="text-sm text-text-secondary leading-relaxed">{critique.issue}</p>
          </div>

          <div>
            <h4 className="text-label uppercase text-text-muted mb-2">
              Suggestion
            </h4>
            <p className="text-sm text-text-secondary leading-relaxed">{critique.suggestion}</p>
          </div>

          {critique.implementationHint && (
            <div>
              <h4 className="text-label uppercase text-text-muted mb-2">
                Code Hint
              </h4>
              <pre className="text-xs font-mono bg-background text-text-secondary p-4 rounded-brutal border border-border overflow-x-auto">
                <code>{critique.implementationHint}</code>
              </pre>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
