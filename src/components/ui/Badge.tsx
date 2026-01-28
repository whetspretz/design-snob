interface BadgeProps {
  variant: 'high' | 'medium' | 'low'
  children: React.ReactNode
  className?: string
}

export function Badge({
  variant,
  children,
  className = '',
}: BadgeProps): React.ReactElement {
  const variants = {
    high: 'bg-severity-high-bg text-severity-high border-severity-high',
    medium: 'bg-severity-medium-bg text-severity-medium border-severity-medium',
    low: 'bg-severity-low-bg text-severity-low border-severity-low',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-label font-medium rounded-brutal border uppercase tracking-wider ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
