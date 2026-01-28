'use client'

import { Button } from '@/components/ui'
import { generateMarkdownReport } from '@/lib/markdown'
import type { AnalysisResult } from '@/types/analysis'

interface ExportButtonProps {
  result: AnalysisResult
}

export function ExportButton({ result }: ExportButtonProps): React.ReactElement {
  const handleExport = (): void => {
    const markdown = generateMarkdownReport(result)
    const blob = new Blob([markdown], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = `design-critique-${new Date().toISOString().split('T')[0]}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleCopy = async (): Promise<void> => {
    const markdown = generateMarkdownReport(result)
    await navigator.clipboard.writeText(markdown)
  }

  return (
    <div className="flex gap-3">
      <Button onClick={handleExport} variant="primary" size="sm">
        Download
      </Button>
      <Button onClick={handleCopy} variant="secondary" size="sm">
        Copy
      </Button>
    </div>
  )
}
