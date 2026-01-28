'use client'

import { useState } from 'react'
import { Button, Input } from '@/components/ui'

interface UrlInputProps {
  onAnalyze: (url: string) => void
  isLoading: boolean
}

export function UrlInput({
  onAnalyze,
  isLoading,
}: UrlInputProps): React.ReactElement {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const validateUrl = (value: string): boolean => {
    try {
      const urlObj = new URL(value)
      return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
    } catch {
      return false
    }
  }

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    setError('')

    if (!url.trim()) {
      setError('Please enter a URL')
      return
    }

    // Add https:// if no protocol
    let finalUrl = url.trim()
    if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
      finalUrl = 'https://' + finalUrl
    }

    if (!validateUrl(finalUrl)) {
      setError('Please enter a valid URL')
      return
    }

    onAnalyze(finalUrl)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-3 items-start">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Paste a URL to begin"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value)
              setError('')
            }}
            error={error}
            disabled={isLoading}
          />
        </div>
        <Button type="submit" isLoading={isLoading} className="whitespace-nowrap">
          Snob It
        </Button>
      </div>
    </form>
  )
}
