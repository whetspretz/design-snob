import Anthropic from '@anthropic-ai/sdk'
import { buildUrlAnalysisPrompt, buildCodeAnalysisPrompt } from '@/data/prompts'
import { getRandomPersonas, getPersonaById } from '@/data/personas'
import type { Critique, CodeFile, Persona } from '@/types/analysis'

interface RawCritique {
  personaId: string
  severity: 'high' | 'medium' | 'low'
  issue: string
  suggestion: string
  implementationHint?: string
}

function parseResponse(response: string, personas: Persona[]): Critique[] {
  try {
    // Extract JSON from response (in case there's extra text)
    const jsonMatch = response.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      throw new Error('No JSON array found in response')
    }

    const raw: RawCritique[] = JSON.parse(jsonMatch[0])

    return raw.map((item, index) => {
      const persona =
        getPersonaById(item.personaId) || personas[index % personas.length]

      return {
        id: `critique-${index}-${Date.now()}`,
        personaId: item.personaId,
        persona,
        severity: item.severity,
        issue: item.issue,
        suggestion: item.suggestion,
        implementationHint: item.implementationHint,
      }
    })
  } catch (error) {
    console.error('Failed to parse Claude response:', error)
    throw new Error('Failed to parse design critiques from AI response')
  }
}

export async function analyzeUrl(
  screenshotBase64: string,
  apiKey: string
): Promise<Critique[]> {
  const client = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true, // Allow client-side usage
  })

  const personas = getRandomPersonas(5)
  const prompt = buildUrlAnalysisPrompt(personas)

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: 'image/jpeg',
              data: screenshotBase64,
            },
          },
          {
            type: 'text',
            text: prompt,
          },
        ],
      },
    ],
  })

  const textContent = response.content.find((block) => block.type === 'text')
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response from Claude')
  }

  return parseResponse(textContent.text, personas)
}

export async function analyzeCode(
  files: CodeFile[],
  apiKey: string
): Promise<Critique[]> {
  const client = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true,
  })

  const personas = getRandomPersonas(5)
  const prompt = buildCodeAnalysisPrompt(personas)

  // Format files for the prompt
  const filesContent = files
    .map((f) => `--- ${f.path} ---\n${f.content}`)
    .join('\n\n')

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: `${prompt}\n\n## Code Files\n\n${filesContent}`,
      },
    ],
  })

  const textContent = response.content.find((block) => block.type === 'text')
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text response from Claude')
  }

  return parseResponse(textContent.text, personas)
}
