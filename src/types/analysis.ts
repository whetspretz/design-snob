export interface Persona {
  id: string
  name: string
  specialty: string
  focus: string
  promptStyle: string
}

export interface Critique {
  id: string
  personaId: string
  persona: Persona
  severity: 'high' | 'medium' | 'low'
  issue: string
  suggestion: string
  implementationHint?: string
}

export interface AnalysisResult {
  id: string
  url?: string
  type: 'url' | 'code'
  screenshotBase64?: string
  timestamp: string
  critiques: Critique[]
}

export interface CodeFile {
  path: string
  content: string
  extension: string
}

export interface AnalysisRequest {
  type: 'url' | 'code'
  url?: string
  files?: CodeFile[]
  apiKey: string
}

export interface AnalysisResponse {
  success: boolean
  result?: AnalysisResult
  error?: string
}
