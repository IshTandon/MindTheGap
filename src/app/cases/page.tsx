'use client'

import { useState, useMemo } from 'react'
import { ALL_CASES } from '@/lib/data/cases'
import { CaseCard } from '@/components/sections/CaseCard'
import { CaseType, Difficulty } from '@/types'
import Link from 'next/link'

const TYPES: { value: CaseType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'product-case', label: 'Product Case' },
  { value: 'behavioral', label: 'Behavioral' },
  { value: 'estimation', label: 'Estimation' },
  { value: 'strategy', label: 'Strategy' },
]

const DIFFICULTIES: { value: Difficulty | 'all'; label: string }[] = [
  { value: 'all', label: 'All levels' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
]

export default function CasesPage() {
  const [type, setType] = useState<CaseType | 'all'>('all')
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const [openId, setOpenId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return ALL_CASES.filter(c => {
      if (type !== 'all' && c.type !== type) return false
      if (difficulty !== 'all' && c.difficulty !== difficulty) return false
      return true
    })
  }, [type, difficulty])

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <div className="mb-10 animate-fade-in">
        <p className="section-label mb-4">Case Studies</p>
        <h1 className="text-4xl md:text-5xl text-[var(--text-primary)] mb-3 leading-tight">
          Think through <em className="italic-accent">real problems.</em>
        </h1>
        <p className="text-[var(--text-secondary)] max-w-lg">
          Structured cases with frameworks, prompts, and sample answers. Work through them like a real interview.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8 animate-fade-in" style={{ animationDelay: '80ms' }}>
        <div className="flex flex-wrap gap-1.5">
          {TYPES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setType(value)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${
                type === value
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

      <p className="text-sm text-[var(--text-tertiary)] mb-5">{filtered.length} case{filtered.length !== 1 ? 's' : ''}</p>

      <div className="flex flex-col gap-4">
        {filtered.map((c, i) => (
          <div key={c.id} className="animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
            <CaseCard
              caseStudy={c}
              isOpen={openId === c.id}
              onToggle={() => setOpenId(openId === c.id ? null : c.id)}
            />
          </div>
        ))}
      </div>

      <div className="mt-12 p-8 bg-[var(--dark)] rounded-xl text-center">
        <p className="text-lg font-medium text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>More cases coming weekly</p>
        <p className="text-sm text-white/60 mb-5">Pro members get new cases every week, plus AI-powered answer feedback.</p>
        <Link href="/pricing" className="inline-block text-sm px-5 py-2.5 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors font-medium">
          Upgrade to Pro
        </Link>
      </div>
    </div>
  )
}
