import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Design Snob',
  description: 'Get visual design critiques from 22 expert designers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): React.ReactElement {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
