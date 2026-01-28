'use client'

import { useState, useCallback } from 'react'
import type { AnalysisResult, CodeFile } from '@/types/analysis'

interface UseAnalysisResult {
  result: AnalysisResult | null
  isLoading: boolean
  error: string | null
  screenshotLoading: boolean
  screenshot: string | null
  analyzeUrl: (url: string, apiKey: string) => Promise<void>
  analyzeCode: (files: CodeFile[], apiKey: string) => Promise<void>
  reset: () => void
}

export function useAnalysis(): UseAnalysisResult {
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [screenshotLoading, setScreenshotLoading] = useState(false)
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const reset = useCallback(() => {
    setResult(null)
    setScreenshot(null)
    setError(null)
    setIsLoading(false)
    setScreenshotLoading(false)
  }, [])

  const analyzeUrl = useCallback(
    async (url: string, apiKey: string): Promise<void> => {
      setError(null)
      setResult(null)
      setScreenshotLoading(true)
      setIsLoading(true)

      try {
        // Step 1: Capture screenshot
        const screenshotResponse = await fetch('/api/screenshot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
        })

        if (!screenshotResponse.ok) {
          const data = await screenshotResponse.json()
          throw new Error(data.error || 'Failed to capture screenshot')
        }

        const { screenshot: screenshotBase64 } = await screenshotResponse.json()
        setScreenshot(screenshotBase64)
        setScreenshotLoading(false)

        // Step 2: Analyze with Claude
        const analyzeResponse = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'url',
            url,
            screenshotBase64,
            apiKey,
          }),
        })

        if (!analyzeResponse.ok) {
          const data = await analyzeResponse.json()
          throw new Error(data.error || 'Analysis failed')
        }

        const { result: analysisResult } = await analyzeResponse.json()
        setResult(analysisResult)
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'An unexpected error occurred'
        setError(message)
      } finally {
        setIsLoading(false)
        setScreenshotLoading(false)
      }
    },
    []
  )

  const analyzeCode = useCallback(
    async (files: CodeFile[], apiKey: string): Promise<void> => {
      setError(null)
      setResult(null)
      setScreenshot(null)
      setIsLoading(true)

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'code',
            files,
            apiKey,
          }),
        })

        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || 'Analysis failed')
        }

        const { result: analysisResult } = await response.json()
        setResult(analysisResult)
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'An unexpected error occurred'
        setError(message)
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  return {
    result,
    isLoading,
    error,
    screenshotLoading,
    screenshot,
    analyzeUrl,
    analyzeCode,
    reset,
  }
}
