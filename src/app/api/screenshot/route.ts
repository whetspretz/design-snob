import { NextRequest, NextResponse } from 'next/server'
import { captureScreenshot } from '@/lib/screenshot'

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const { url } = await request.json()

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      )
    }

    // Validate URL
    try {
      const urlObj = new URL(url)
      if (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:') {
        throw new Error('Invalid protocol')
      }
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      )
    }

    const screenshot = await captureScreenshot(url)
    const base64 = screenshot.toString('base64')

    return NextResponse.json({ screenshot: base64 })
  } catch (error) {
    console.error('Screenshot error:', error)

    const message =
      error instanceof Error ? error.message : 'Failed to capture screenshot'

    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
