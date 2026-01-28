'use client'

import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-label font-medium text-text-muted uppercase mb-2"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-3.5 text-sm text-text-primary
            bg-background border border-border rounded-brutal
            placeholder:text-text-muted
            focus:outline-none focus:border-accent
            disabled:bg-surface disabled:text-text-muted
            transition-colors duration-150
            ${error ? 'border-severity-high focus:border-severity-high' : ''}
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-2 text-sm text-severity-high">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'

export { Input }
export type { InputProps }
