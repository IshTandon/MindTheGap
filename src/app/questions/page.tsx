'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { SEED_QUESTIONS } from '@/lib/data/questions'
import { QuestionCard } from '@/components/sections/QuestionCard'
import { QuestionCategory, Difficulty } from '@/types'
import { Lock, Search } from 'lucide-react'
import Link from 'next/link'

const CATEGORIES: { value: QuestionCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'product-sense', label: 'Product Sense' },
  { value: 'strategy', label: 'Strategy' },
  { value: 'metrics', label: 'Metrics' },
  { value: 'estimation', label: 'Estimation' },
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'design', label: 'Design' },
  { value: 'growth', label: 'Growth' },
  { value: 'technical', label: 'Technical' },
  { value: 'ai-ml', label: 'AI/ML' },
]

const DIFFICULTIES: { value: Difficulty | 'all'; label: string }[] = [
  { value: 'all', label: 'All levels' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
]

function QuestionsContent() {
  const searchParams = useSearchParams()
  const initialCategory = (searchParams.get('category') as QuestionCategory) || 'all'
  
  const [category, setCategory] = useState<QuestionCategory | 'all'>(initialCategory)
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return SEED_QUESTIONS.filter(q => {
      if (category !== 'all' && q.category !== category) return false
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false
      if (searchQuery && !q.title.toLowerCase().includes(searchQuery.toLowerCase()) && !q.body.toLowerCase().includes(searchQuery.toLowerCase())) return false
      return true
    })
  }, [category, difficulty, searchQuery])

  const freeQuestions = filtered.filter(q => !q.is_pro)
  const proQuestions = filtered.filter(q => q.is_pro)

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <p className="section-label mb-4">Question Bank</p>
        <h1 className="text-4xl md:text-5xl text-[var(--text-primary)] mb-3 leading-tight">
          {SEED_QUESTIONS.length} questions.{' '}
          <em className="italic-accent">Real prep.</em>
        </h1>
        <p className="text-[var(--text-secondary)] max-w-lg">
          Curated PM questions with model answers and expert tips. Filter by category and difficulty.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6 animate-fade-in" style={{ animationDelay: '50ms' }}>
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
        <input
          type="text"
          placeholder="Search questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-[var(--surface)] border border-[var(--border)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--border-strong)] transition-colors"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setCategory(value)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                category === value
                  ? 'bg-[var(--dark)] text-white border-[var(--dark)]'
                  : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {DIFFICULTIES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setDifficulty(value)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                difficulty === value
                  ? 'bg-[var(--dark)] text-white border-[var(--dark)]'
                  : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-[var(--text-tertiary)] mb-5">
        Showing {filtered.length} question{filtered.length !== 1 ? 's' : ''}
        {category !== 'all' && <span className="text-[var(--accent)]"> in {CATEGORIES.find(c => c.value === category)?.label}</span>}
      </p>

      {/* Questions */}
      <div className="flex flex-col gap-3">
        {freeQuestions.map((q, i) => (
          <div key={q.id} className="animate-fade-in" style={{ animationDelay: `${i * 30}ms` }}>
            <QuestionCard
              question={q}
              isOpen={openId === q.id}
              onToggle={() => setOpenId(openId === q.id ? null : q.id)}
            />
          </div>
        ))}

        {/* Pro questions */}
        {proQuestions.length > 0 && (
          <>
            <div className="mt-6 mb-3">
              <p className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider">Pro Questions</p>
            </div>
            {proQuestions.map((q, i) => (
              <div key={q.id} className="animate-fade-in" style={{ animationDelay: `${(freeQuestions.length + i) * 30}ms` }}>
                <div className="p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl opacity-70 relative overflow-hidden hover:opacity-90 transition-opacity">
                  <div className="absolute top-4 right-4">
                    <Lock size={14} className="text-[var(--accent)]" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] px-2 py-0.5 bg-[var(--pro-bg)] text-[var(--accent)] rounded-full font-medium uppercase tracking-wide">Pro</span>
                    <span className="text-[10px] text-[var(--text-tertiary)]">{q.difficulty}</span>
                  </div>
                  <p className="text-[var(--text-primary)] font-medium pr-6">{q.title}</p>
                  {q.company && (
                    <p className="text-xs text-[var(--text-tertiary)] mt-1.5">{q.company}</p>
                  )}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Upgrade CTA */}
      {proQuestions.length > 0 && (
        <div className="mt-10 p-8 bg-[var(--dark)] rounded-xl text-center">
          <p className="text-lg font-medium text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>Unlock all {SEED_QUESTIONS.length} questions</p>
          <p className="text-sm text-white/60 mb-5">Full access to model answers, expert tips, and new questions added weekly.</p>
          <Link
            href="/pricing"
            className="inline-block text-sm px-5 py-2.5 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium"
          >
            Upgrade to Pro
          </Link>
        </div>
      )}
    </div>
  )
}

export default function QuestionsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-12"><div className="h-8 w-48 bg-[var(--surface)] rounded animate-pulse" /></div>}>
      <QuestionsContent />
    </Suspense>
  )
}
