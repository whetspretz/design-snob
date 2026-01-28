'use client'

import { useState } from 'react'

interface ScreenshotPreviewProps {
  screenshotBase64?: string
  url?: string
  isLoading?: boolean
}

export function ScreenshotPreview({
  screenshotBase64,
  url,
  isLoading = false,
}: ScreenshotPreviewProps): React.ReactElement {
  const [isExpanded, setIsExpanded] = useState(false)

  if (isLoading) {
    return (
      <div className="bg-surface border border-border rounded-brutal animate-pulse-soft aspect-video flex items-center justify-center">
        <div className="text-center">
          <div className="flex gap-1 justify-center mb-3">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="text-label uppercase text-text-muted">Capturing</p>
        </div>
      </div>
    )
  }

  if (!screenshotBase64) {
    return (
      <div className="bg-surface border-2 border-dashed border-border rounded-brutal aspect-video flex items-center justify-center">
        <div className="text-center text-text-muted">
          <div className="w-12 h-12 mx-auto mb-3 border-2 border-dashed border-border-strong rounded-brutal flex items-center justify-center">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <p className="text-label uppercase">Preview</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {url && (
        <p className="text-label uppercase text-text-muted truncate" title={url}>
          {url}
        </p>
      )}
      <div className="rounded-brutal overflow-hidden border border-border">
        <img
          src={`data:image/png;base64,${screenshotBase64}`}
          alt="Website screenshot"
          className="w-full h-auto"
        />
      </div>
    </div>
  )
}
