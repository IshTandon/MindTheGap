import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function difficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'easy': return 'text-emerald-600 bg-emerald-50'
    case 'medium': return 'text-amber-600 bg-amber-50'
    case 'hard': return 'text-red-600 bg-red-50'
    default: return 'text-stone-600 bg-stone-50'
  }
}

export function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'product-sense': 'Product Sense',
    'estimation': 'Estimation',
    'technical': 'Technical',
    'strategy': 'Strategy',
    'behavioral': 'Behavioral',
    'design': 'Design',
    'metrics': 'Metrics',
    'growth': 'Growth',
    'ai-ml': 'AI/ML',
    'user-research': 'User Research',
    'roadmapping': 'Roadmapping',
    'stakeholder': 'Stakeholder',
  }
  return labels[category] ?? category
}
