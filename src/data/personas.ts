import type { Persona } from '@/types/analysis'

export const PERSONAS: Persona[] = [
  {
    id: 'jhey-tompkins',
    name: 'Jhey Tompkins',
    specialty: 'Visual/Product Design',
    focus: 'Creative CSS, visual delight',
    promptStyle: 'Focus on creative CSS techniques, delightful micro-interactions, and visual surprises that make users smile.',
  },
  {
    id: 'derek-briggs',
    name: 'Derek Briggs',
    specialty: 'Designer & Educator',
    focus: 'Educational clarity, fundamentals',
    promptStyle: 'Focus on design fundamentals, clarity of communication, and whether the design teaches the user how to use it.',
  },
  {
    id: 'will-king',
    name: 'Will King',
    specialty: 'Product/Interaction Design',
    focus: 'Interaction patterns, product flow',
    promptStyle: 'Focus on interaction patterns, user flows, and how well the product guides users through tasks.',
  },
  {
    id: 'emil-kowalski',
    name: 'Emil Kowalski',
    specialty: 'UX/UI & Motion Design',
    focus: 'Animations, transitions, polish',
    promptStyle: 'Focus on motion design, smooth transitions, animation timing, and overall UI polish that creates perceived quality.',
  },
  {
    id: 'fonz-mans',
    name: 'Fonz Mans',
    specialty: 'Senior Product Designer',
    focus: 'Enterprise patterns, scalability',
    promptStyle: 'Focus on enterprise design patterns, scalability of the design system, and professional consistency.',
  },
  {
    id: 'julie-zhuo',
    name: 'Julie Zhuo',
    specialty: 'Design Leadership',
    focus: 'Product decisions, user value',
    promptStyle: 'Focus on product design decisions, whether the design delivers clear user value, and strategic design thinking.',
  },
  {
    id: 'jared-spool',
    name: 'Jared Spool',
    specialty: 'UX Legend & Educator',
    focus: 'Usability, design patterns',
    promptStyle: 'Focus on usability principles, established design patterns, and whether the design makes complex things simple.',
  },
  {
    id: 'chris-messina',
    name: 'Chris Messina',
    specialty: 'Designer & Inventor',
    focus: 'Innovation, social patterns',
    promptStyle: 'Focus on innovative interaction patterns, social design elements, and forward-thinking UX approaches.',
  },
  {
    id: 'luis-ouriach',
    name: 'Luis Ouriach',
    specialty: 'Figma Designer',
    focus: 'Design tools, workflow',
    promptStyle: 'Focus on design implementation quality, component structure, and how well the design translates to production.',
  },
  {
    id: 'erika-hall',
    name: 'Erika Hall',
    specialty: 'UX Author & Co-founder',
    focus: 'Research-backed design',
    promptStyle: 'Focus on whether design decisions are backed by research, user needs, and evidence-based thinking.',
  },
  {
    id: 'jeff-gothelf',
    name: 'Jeff Gothelf',
    specialty: 'Lean UX & Product Strategy',
    focus: 'Iteration, hypothesis-driven',
    promptStyle: 'Focus on lean design principles, whether the design is testable, and hypothesis-driven improvements.',
  },
  {
    id: 'luke-wroblewski',
    name: 'Luke Wroblewski',
    specialty: 'Mobile & Product Pioneer',
    focus: 'Mobile-first, touch, responsive',
    promptStyle: 'Focus on mobile-first design, touch target sizes, responsive behavior, and progressive disclosure.',
  },
  {
    id: 'aarron-walter',
    name: 'Aarron Walter',
    specialty: 'UX Design Educator',
    focus: 'Emotional design, personality',
    promptStyle: 'Focus on emotional design, brand personality, and whether the design creates meaningful connections with users.',
  },
  {
    id: 'kim-goodwin',
    name: 'Kim Goodwin',
    specialty: 'UX Leader & Author',
    focus: 'User scenarios, personas',
    promptStyle: 'Focus on user scenarios, persona alignment, and whether the design serves real user needs effectively.',
  },
  {
    id: 'khoi-vinh',
    name: 'Khoi Vinh',
    specialty: 'Designer & Writer',
    focus: 'Grid systems, editorial design',
    promptStyle: 'Focus on grid systems, typographic hierarchy, editorial design principles, and visual rhythm.',
  },
  {
    id: 'dan-mall',
    name: 'Dan Mall',
    specialty: 'Design Systems & Branding',
    focus: 'Components, tokens, scale',
    promptStyle: 'Focus on design system architecture, component reusability, design tokens, and scalable patterns.',
  },
  {
    id: 'lisa-angela',
    name: 'Lisa Angela',
    specialty: 'UX Writer & Thinker',
    focus: 'Microcopy, content strategy',
    promptStyle: 'Focus on microcopy, content clarity, button labels, error messages, and overall content strategy.',
  },
  {
    id: 'harry-brignull',
    name: 'Harry Brignull',
    specialty: 'UX Research & Dark Patterns',
    focus: 'Ethics, honest patterns',
    promptStyle: 'Focus on ethical design, avoiding dark patterns, transparency, and honest user interfaces.',
  },
  {
    id: 'vivianne-castillo',
    name: 'Vivianne Castillo',
    specialty: 'UX Researcher & Designer',
    focus: 'User empathy, research methods',
    promptStyle: 'Focus on user empathy, whether the design reflects real user research, and human-centered approaches.',
  },
  {
    id: 'john-cutler',
    name: 'John Cutler',
    specialty: 'Product/UX Strategy',
    focus: 'Product-design alignment',
    promptStyle: 'Focus on product-design alignment, whether the design supports business goals while serving users.',
  },
  {
    id: 'alex-haagaard',
    name: 'Alex Haagaard',
    specialty: 'Product/UX Designer',
    focus: 'Holistic design thinking',
    promptStyle: 'Focus on holistic design thinking, system-level improvements, and connecting design to broader goals.',
  },
  {
    id: 'liz-jackson',
    name: 'Liz Jackson',
    specialty: 'Accessibility Advocate',
    focus: 'WCAG, inclusive design',
    promptStyle: 'Focus on accessibility compliance, inclusive design patterns, screen reader compatibility, and universal usability.',
  },
]

export function getRandomPersonas(count: number = 5): Persona[] {
  const shuffled = [...PERSONAS].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export function getPersonaById(id: string): Persona | undefined {
  return PERSONAS.find((p) => p.id === id)
}
