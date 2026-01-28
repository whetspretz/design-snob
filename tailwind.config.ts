import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        background: 'var(--background)',
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',

        // Borders
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',

        // Text
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',

        // Accent
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        'accent-muted': 'var(--accent-muted)',

        // Severity
        'severity-high': 'var(--severity-high)',
        'severity-high-bg': 'var(--severity-high-bg)',
        'severity-medium': 'var(--severity-medium)',
        'severity-medium-bg': 'var(--severity-medium-bg)',
        'severity-low': 'var(--severity-low)',
        'severity-low-bg': 'var(--severity-low-bg)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'display': ['64px', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'heading-1': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading-2': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'heading-3': ['24px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-4': ['20px', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        'label': ['11px', { lineHeight: '1.4', letterSpacing: '0.1em' }],
      },
      borderRadius: {
        'brutal': '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
      },
    },
  },
  plugins: [],
}
export default config
