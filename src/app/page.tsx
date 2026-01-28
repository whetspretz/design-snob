'use client'

import { useState } from 'react'
import { Card, CardContent, ColorBends } from '@/components/ui'
import {
  UrlInput,
  CodeInput,
  CritiqueList,
  ExportButton,
  SettingsModal,
  ScreenshotPreview,
} from '@/components/features'
import { useAnalysis, useLocalStorage } from '@/hooks'
import type { CodeFile } from '@/types/analysis'

export default function Home(): React.ReactElement {
  const [apiKey, setApiKey] = useLocalStorage('design-snob-api-key', '')
  const [showSettings, setShowSettings] = useState(false)
  const [activeTab, setActiveTab] = useState<'url' | 'code'>('url')

  const {
    result,
    isLoading,
    error,
    screenshotLoading,
    screenshot,
    analyzeUrl,
    analyzeCode,
  } = useAnalysis()

  const handleUrlAnalyze = async (url: string): Promise<void> => {
    if (!apiKey) {
      setShowSettings(true)
      return
    }
    await analyzeUrl(url, apiKey)
  }

  const handleCodeAnalyze = async (files: CodeFile[]): Promise<void> => {
    if (!apiKey) {
      setShowSettings(true)
      return
    }
    await analyzeCode(files, apiKey)
  }

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background Effect */}
      <div className="fixed inset-0 z-0">
        <ColorBends
          rotation={-7}
          autoRotate={5}
          scale={1.2}
          speed={0.52}
          frequency={0.9}
          warpStrength={1}
          mouseInfluence={1}
          parallax={0.5}
          noise={0.5}
          transparent={false}
        />
      </div>

      {/* Settings Icon */}
      <button
        onClick={() => setShowSettings(true)}
        className="fixed top-4 right-4 z-20 p-2 text-text-muted hover:text-text-primary transition-colors"
        aria-label="Settings"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="10" cy="10" r="3" />
          <path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.5 3.5l1.4 1.4M15.1 15.1l1.4 1.4M3.5 16.5l1.4-1.4M15.1 4.9l1.4-1.4" />
        </svg>
        {!apiKey && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-severity-medium rounded-full" />
        )}
      </button>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10 relative z-10">
        {/* API Key Warning */}
        {!apiKey && (
          <div className="mb-8 p-5 bg-severity-medium-bg border border-severity-medium rounded-brutal">
            <div className="flex items-start gap-4">
              <span className="text-severity-medium text-lg">!</span>
              <div>
                <p className="font-medium text-text-primary">API Key Required</p>
                <p className="text-sm text-text-secondary mt-1">
                  Add your Anthropic API key in{' '}
                  <button
                    onClick={() => setShowSettings(true)}
                    className="text-accent hover:text-accent-hover transition-colors underline underline-offset-2"
                  >
                    Settings
                  </button>{' '}
                  to analyze designs.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Centered Header */}
        <div className="text-center mb-12 mt-8">
          <h1 className="font-serif text-heading-1 text-text-primary">
            Design Snob
          </h1>
          <p className="text-label uppercase text-text-muted tracking-widest mt-2">
            AI Design Critiques
          </p>
        </div>

        {/* Input Section */}
        <Card className="mb-10 max-w-3xl mx-auto !rounded-xl">
          <CardContent className="p-6">
            {/* Tabs - Underline style */}
            <div className="flex gap-8 mb-6 border-b border-border">
              <button
                onClick={() => setActiveTab('url')}
                className={`pb-3 text-sm font-medium transition-colors relative ${
                  activeTab === 'url'
                    ? 'text-text-primary'
                    : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                URL
                {activeTab === 'url' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`pb-3 text-sm font-medium transition-colors relative ${
                  activeTab === 'code'
                    ? 'text-text-primary'
                    : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                Code
                {activeTab === 'code' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                )}
              </button>
            </div>

            {/* Input Forms */}
            {activeTab === 'url' ? (
              <UrlInput onAnalyze={handleUrlAnalyze} isLoading={isLoading} />
            ) : (
              <CodeInput onAnalyze={handleCodeAnalyze} isLoading={isLoading} />
            )}
          </CardContent>
        </Card>

        {/* Error Display */}
        {error && (
          <div className="mb-8 p-5 bg-severity-high-bg border border-severity-high rounded-brutal">
            <div className="flex items-start gap-4">
              <span className="text-severity-high text-lg">×</span>
              <div>
                <p className="font-medium text-text-primary">Error</p>
                <p className="text-sm text-text-secondary mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Screenshot Preview (URL analysis only) */}
          {activeTab === 'url' && (screenshot || screenshotLoading) && (
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <h3 className="text-label uppercase text-text-muted mb-3">
                  Preview
                </h3>
                <ScreenshotPreview
                  screenshotBase64={screenshot ?? undefined}
                  url={result?.url}
                  isLoading={screenshotLoading}
                />
              </div>
            </div>
          )}

          {/* Critiques */}
          <div
            className={
              activeTab === 'url' && (screenshot || screenshotLoading)
                ? 'lg:col-span-2'
                : 'lg:col-span-3'
            }
          >
            {isLoading && !screenshotLoading ? (
              <div className="flex flex-col items-center justify-center min-h-[400px]">
                <div className="flex gap-1 mb-4">
                  <span className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
                </div>
                <p className="text-text-secondary">
                  Analyzing with expert panel...
                </p>
                <p className="text-label uppercase text-text-muted mt-2">
                  This may take 10-20 seconds
                </p>
              </div>
            ) : (
              <CritiqueList critiques={result?.critiques ?? []} />
            )}

            {/* Export Button */}
            {result && result.critiques.length > 0 && (
              <div className="mt-8 flex justify-end">
                <ExportButton result={result} />
              </div>
            )}
          </div>
        </div>
      </main>

      
      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        apiKey={apiKey}
        onSaveApiKey={setApiKey}
      />
    </div>
  )
}
