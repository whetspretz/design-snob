'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui'
import type { CodeFile } from '@/types/analysis'

// Local type definitions for File System Access API
interface FSFileHandle {
  kind: 'file'
  name: string
  getFile(): Promise<File>
}

interface FSDirectoryHandle {
  kind: 'directory'
  name: string
  values(): AsyncIterableIterator<FSFileHandle | FSDirectoryHandle>
}

interface CodeInputProps {
  onAnalyze: (files: CodeFile[]) => void
  isLoading: boolean
}

const ALLOWED_EXTENSIONS = [
  '.tsx',
  '.jsx',
  '.ts',
  '.js',
  '.css',
  '.scss',
  '.sass',
  '.html',
  '.vue',
  '.svelte',
]

export function CodeInput({
  onAnalyze,
  isLoading,
}: CodeInputProps): React.ReactElement {
  const [selectedFiles, setSelectedFiles] = useState<CodeFile[]>([])
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const readDirectory = async (
    dirHandle: FSDirectoryHandle,
    path = ''
  ): Promise<CodeFile[]> => {
    const files: CodeFile[] = []

    for await (const entry of dirHandle.values()) {
      const entryPath = path ? `${path}/${entry.name}` : entry.name

      // Skip node_modules and hidden folders
      if (
        entry.name.startsWith('.') ||
        entry.name === 'node_modules' ||
        entry.name === 'dist' ||
        entry.name === 'build'
      ) {
        continue
      }

      if (entry.kind === 'file') {
        const ext = '.' + entry.name.split('.').pop()?.toLowerCase()
        if (ALLOWED_EXTENSIONS.includes(ext)) {
          const file = await entry.getFile()
          const content = await file.text()
          files.push({
            path: entryPath,
            content: content.slice(0, 5000), // Limit content size
            extension: ext,
          })
        }
      } else if (entry.kind === 'directory') {
        const subFiles = await readDirectory(entry, entryPath)
        files.push(...subFiles)
      }

      // Limit total files
      if (files.length >= 20) break
    }

    return files
  }

  const handleFolderSelect = async (): Promise<void> => {
    setError('')

    // Check for File System Access API support
    if ('showDirectoryPicker' in window) {
      try {
        const picker = window as unknown as { showDirectoryPicker: () => Promise<FSDirectoryHandle> }
        const dirHandle = await picker.showDirectoryPicker()
        const files = await readDirectory(dirHandle)
        if (files.length === 0) {
          setError('No design-relevant files found in this folder')
          return
        }
        setSelectedFiles(files)
      } catch (err) {
        // User cancelled or error
        if ((err as Error).name !== 'AbortError') {
          setError('Failed to read folder')
        }
      }
    } else {
      // Fallback to file input
      fileInputRef.current?.click()
    }
  }

  const handleFileInputChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    const fileList = e.target.files
    if (!fileList) return

    const files: CodeFile[] = []
    for (let i = 0; i < Math.min(fileList.length, 20); i++) {
      const file = fileList[i]
      const ext = '.' + file.name.split('.').pop()?.toLowerCase()
      if (ALLOWED_EXTENSIONS.includes(ext)) {
        const content = await file.text()
        files.push({
          path: file.webkitRelativePath || file.name,
          content: content.slice(0, 5000),
          extension: ext,
        })
      }
    }

    if (files.length === 0) {
      setError('No design-relevant files found')
      return
    }
    setSelectedFiles(files)
  }

  const handleAnalyze = (): void => {
    if (selectedFiles.length === 0) {
      setError('Please select a folder first')
      return
    }
    onAnalyze(selectedFiles)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={handleFolderSelect}
          disabled={isLoading}
        >
          Choose Folder
        </Button>

        {selectedFiles.length > 0 && (
          <Button type="button" onClick={handleAnalyze} isLoading={isLoading}>
            Analyze
          </Button>
        )}
      </div>

      {/* Hidden file input for fallback */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileInputChange}
        // @ts-expect-error webkitdirectory is not in the types
        webkitdirectory=""
        directory=""
        multiple
      />

      {selectedFiles.length > 0 && (
        <div className="text-sm text-text-secondary">
          <span className="text-accent">{selectedFiles.length}</span> file{selectedFiles.length !== 1 ? 's' : ''}{' '}
          selected
          <ul className="mt-2 max-h-32 overflow-auto text-xs text-text-muted font-mono">
            {selectedFiles.slice(0, 5).map((file) => (
              <li key={file.path} className="truncate">
                {file.path}
              </li>
            ))}
            {selectedFiles.length > 5 && (
              <li className="text-text-muted">...and {selectedFiles.length - 5} more</li>
            )}
          </ul>
        </div>
      )}

      {error && <p className="text-sm text-severity-high">{error}</p>}
    </div>
  )
}
