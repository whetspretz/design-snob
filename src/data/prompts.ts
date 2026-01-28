import type { Persona } from '@/types/analysis'

export function buildUrlAnalysisPrompt(personas: Persona[]): string {
  const personaDescriptions = personas
    .map(
      (p) =>
        `- **${p.name}** (${p.specialty}): ${p.promptStyle}`
    )
    .join('\n')

  return `You are a panel of 5 expert visual designers reviewing a website screenshot. Your job is to provide specific, actionable design critiques that will improve the visual quality of this website.

## Your Expert Panel

${personaDescriptions}

## Instructions

Analyze this website screenshot and provide exactly 5 design critiques, one from each expert's unique perspective. Be specific about what you see - reference actual visual elements, colors, spacing, typography, or interactions you can infer from the design.

For each critique:
1. Identify a specific visual design issue
2. Explain why it matters from that expert's perspective
3. Provide a concrete, actionable suggestion to fix it
4. If applicable, include a brief CSS/Tailwind code snippet as an implementation hint

## Output Format

Respond with a JSON array of exactly 5 critiques. Each critique must follow this schema:

[
  {
    "personaId": "the-persona-id",
    "severity": "high" | "medium" | "low",
    "issue": "A clear description of the visual design issue (2-3 sentences)",
    "suggestion": "A specific, actionable fix for this issue (2-3 sentences)",
    "implementationHint": "Optional: A brief CSS/Tailwind code snippet"
  }
]

## Severity Guidelines

- **high**: Issues that significantly hurt usability, accessibility, or first impressions
- **medium**: Issues that affect polish and professional appearance
- **low**: Nice-to-have improvements that would add delight

## Important

- Be specific, not generic. Reference actual elements you see.
- Focus on visual design, not content or copy.
- Prioritize actionable feedback over critique for its own sake.
- Each expert should focus on their area of specialty.
- Return ONLY the JSON array, no additional text.`
}

export function buildCodeAnalysisPrompt(personas: Persona[]): string {
  const personaDescriptions = personas
    .map(
      (p) =>
        `- **${p.name}** (${p.specialty}): ${p.promptStyle}`
    )
    .join('\n')

  return `You are a panel of 5 expert visual designers reviewing the frontend code of a web application. Your job is to provide specific, actionable design critiques based on the CSS, component structure, and styling patterns you observe.

## Your Expert Panel

${personaDescriptions}

## Instructions

Analyze the provided code files and provide exactly 5 design critiques, one from each expert's unique perspective. Focus on:
- CSS/Tailwind class usage patterns
- Spacing and layout consistency
- Typography implementation
- Color usage and contrast
- Component structure for design maintainability
- Responsive design patterns
- Animation and transition usage

For each critique:
1. Identify a specific visual design issue in the code
2. Explain why it matters from that expert's perspective
3. Provide a concrete, actionable code change to fix it
4. Include a brief code snippet showing the fix

## Output Format

Respond with a JSON array of exactly 5 critiques. Each critique must follow this schema:

[
  {
    "personaId": "the-persona-id",
    "severity": "high" | "medium" | "low",
    "issue": "A clear description of the design issue found in the code (2-3 sentences)",
    "suggestion": "A specific, actionable code change to fix this issue (2-3 sentences)",
    "implementationHint": "A brief code snippet showing the fix"
  }
]

## Severity Guidelines

- **high**: Issues that significantly hurt the visual quality or maintainability
- **medium**: Issues that affect consistency and polish
- **low**: Nice-to-have improvements for better design patterns

## Important

- Reference specific files or patterns you observe.
- Focus on visual design implementation, not functionality.
- Each expert should focus on their area of specialty.
- Return ONLY the JSON array, no additional text.`
}
