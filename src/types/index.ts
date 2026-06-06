// ─── User & Auth ────────────────────────────────────────────────────────────
export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  is_pro: boolean
  created_at: string
}

// ─── Interview Questions ─────────────────────────────────────────────────────
export type QuestionCategory =
  | 'product-sense'
  | 'estimation'
  | 'technical'
  | 'strategy'
  | 'behavioral'
  | 'design'
  | 'metrics'
  | 'growth'
  | 'ai-ml'
  | 'user-research'
  | 'roadmapping'
  | 'stakeholder'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Question {
  id: string
  title: string
  body: string
  category: QuestionCategory
  difficulty: Difficulty
  company?: string
  answer?: string
  tips?: string[]
  is_pro: boolean
  created_at: string
}

// ─── Learning Categories ─────────────────────────────────────────────────────
export interface LearningCategory {
  slug: string
  title: string
  description: string
  icon: string
  questionCount: number
  topics: string[]
}

// ─── Case Studies ────────────────────────────────────────────────────────────
export type CaseType = 'product-case' | 'behavioral' | 'estimation' | 'strategy'

export interface CaseStudy {
  id: string
  title: string
  description: string
  prompt: string
  framework?: string
  sample_answer?: string
  type: CaseType
  difficulty: Difficulty
  is_pro: boolean
  created_at: string
}

// ─── Blogs ───────────────────────────────────────────────────────────────────
export type BlogSource = 'lenny' | 'ibm' | 'internal'

export interface BlogPost {
  id: string
  title: string
  summary: string
  url: string
  source: BlogSource
  source_label: string
  published_at: string
  image_url?: string
  tags?: string[]
}

// ─── Videos ─────────────────────────────────────────────────────────────────
export interface Video {
  id: string
  youtube_id: string
  title: string
  description: string
  thumbnail_url: string
  channel_title: string
  published_at: string
  playlist_id?: string
  tags?: string[]
}

// ─── Bookmarks ───────────────────────────────────────────────────────────────
export type BookmarkType = 'question' | 'case' | 'blog' | 'video'

export interface Bookmark {
  id: string
  user_id: string
  item_id: string
  item_type: BookmarkType
  created_at: string
}

// ─── Freemium ────────────────────────────────────────────────────────────────
export const FREE_LIMITS = {
  questions: 15,
  cases: 5,
  bookmarks: 10,
  practice_attempts: 5,
} as const

// ─── AI Practice ─────────────────────────────────────────────────────────────
export interface ScoreDimension {
  name: string
  score: number
  label: string
  feedback: string
  tip: string
}

export interface PracticeScore {
  overall: number
  grade: string
  summary: string
  dimensions: ScoreDimension[]
  strengths: string[]
  improvements: string[]
  example_phrase: string
}

export interface PracticeAttempt {
  id: string
  question_id: string
  question_title: string
  user_answer: string
  score: PracticeScore
  created_at: string
}
