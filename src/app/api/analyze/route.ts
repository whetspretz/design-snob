import { NextRequest, NextResponse } from 'next/server'
import { analyzeUrl, analyzeCode } from '@/lib/claude'
import type { CodeFile, AnalysisResult } from '@/types/analysis'

interface AnalyzeRequestBody {
  type: 'url' | 'code'
  screenshotBase64?: string
  url?: string
  files?: CodeFile[]
  apiKey: string
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: AnalyzeRequestBody = await request.json()
    const { type, screenshotBase64, url, files, apiKey } = body

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is required. Please add it in Settings.' },
        { status: 400 }
      )
    }

    let critiques

    if (type === 'url') {
      if (!screenshotBase64) {
        return NextResponse.json(
          { error: 'Screenshot is required for URL analysis' },
          { status: 400 }
        )
      }
      critiques = await analyzeUrl(screenshotBase64, apiKey)
    } else if (type === 'code') {
      if (!files || files.length === 0) {
        return NextResponse.json(
          { error: 'Code files are required for code analysis' },
          { status: 400 }
        )
      }
      critiques = await analyzeCode(files, apiKey)
    } else {
      return NextResponse.json(
        { error: 'Invalid analysis type' },
        { status: 400 }
      )
    }

    const result: AnalysisResult = {
      id: `analysis-${Date.now()}`,
      type,
      url: type === 'url' ? url : undefined,
      screenshotBase64: type === 'url' ? screenshotBase64 : undefined,
      timestamp: new Date().toISOString(),
      critiques,
    }

    return NextResponse.json({ result })
  } catch (error) {
    console.error('Analysis error:', error)

    let message = 'Analysis failed'
    let status = 500

    if (error instanceof Error) {
      message = error.message

      // Handle specific API errors
      if (message.includes('401') || message.includes('authentication')) {
        message = 'Invalid API key. Please check your Anthropic API key in Settings.'
        status = 401
      } else if (message.includes('429') || message.includes('rate')) {
        message = 'Rate limit exceeded. Please wait a moment and try again.'
        status = 429
      }
    }

    return NextResponse.json({ error: message }, { status })
  }
}
