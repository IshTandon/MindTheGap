'use client'

import { Question } from '@/types'
import { difficultyColor, categoryLabel } from '@/lib/utils'
import { ChevronDown, ChevronUp, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  question: Question
  isOpen: boolean
  onToggle: () => void
}

export function QuestionCard({ question, isOpen, onToggle }: Props) {
  return (
    <div
      className={cn(
        'bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden card-hover transition-all',
        isOpen && 'shadow-sm'
      )}
    >
      {/* Header — always visible */}
      <button
        onClick={onToggle}
        className="w-full text-left p-5 flex items-start justify-between gap-4"
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', difficultyColor(question.difficulty))}>
              {question.difficulty}
            </span>
            <span className="text-xs text-[var(--text-tertiary)] bg-[var(--bg)] px-2 py-0.5 rounded-full border border-[var(--border)]">
              {categoryLabel(question.category)}
            </span>
            {question.company && (
              <span className="text-xs text-[var(--text-tertiary)] flex items-center gap-1">
                <Building2 size={11} /> {question.company}
              </span>
            )}
          </div>
          <p className="text-[var(--text-primary)] font-medium leading-snug">
            {question.title}
          </p>
        </div>
        <div className="shrink-0 mt-1 text-[var(--text-tertiary)]">
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {/* Expanded content */}
      {isOpen && (
        <div className="px-5 pb-5 border-t border-[var(--border)] pt-4 animate-fade-in">
          {/* Full question */}
          <div className="mb-5">
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-2">The Question</p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{question.body}</p>
          </div>

          {/* Answer */}
          {question.answer && (
            <div className="mb-5 p-4 bg-[var(--bg)] rounded-lg border border-[var(--border)]">
              <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Model Answer</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{question.answer}</p>
            </div>
          )}

          {/* Tips */}
          {question.tips && question.tips.length > 0 && (
            <div>
              <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Tips</p>
              <ul className="flex flex-col gap-1.5">
                {question.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-[var(--text-secondary)] flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--text-tertiary)] shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
