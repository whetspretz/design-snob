'use client'

import { useState, useEffect } from 'react'
import { Modal, Input, Button } from '@/components/ui'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  apiKey: string
  onSaveApiKey: (key: string) => void
}

export function SettingsModal({
  isOpen,
  onClose,
  apiKey,
  onSaveApiKey,
}: SettingsModalProps): React.ReactElement {
  const [key, setKey] = useState(apiKey)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setKey(apiKey)
    setSaved(false)
  }, [apiKey, isOpen])

  const handleSave = (): void => {
    onSaveApiKey(key)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings">
      <div className="space-y-5">
        <div>
          <label className="block text-label uppercase text-text-muted mb-2">
            Anthropic API Key
          </label>
          <Input
            type="password"
            placeholder="sk-ant-..."
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
          <p className="mt-2 text-xs text-text-muted">
            Your API key is stored locally in your browser.{' '}
            <a
              href="https://console.anthropic.com/settings/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-hover transition-colors"
            >
              Get an API key
            </a>
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            {saved ? 'Saved' : 'Save'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
