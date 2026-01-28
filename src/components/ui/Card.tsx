interface CardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

export function Card({ children, className = '', style }: CardProps): React.ReactElement {
  return (
    <div
      className={`bg-surface border border-border rounded-brutal ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

export function CardHeader({
  children,
  className = '',
}: CardHeaderProps): React.ReactElement {
  return (
    <div className={`px-6 py-5 border-b border-border ${className}`}>
      {children}
    </div>
  )
}

interface CardContentProps {
  children: React.ReactNode
  className?: string
}

export function CardContent({
  children,
  className = '',
}: CardContentProps): React.ReactElement {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>
}
