'use client'

import { CaseStudy } from '@/types'
import { difficultyColor } from '@/lib/utils'
import { ChevronDown, ChevronUp, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

const TYPE_LABELS: Record<string, string> = {
  'product-case': 'Product Case',
  'behavioral': 'Behavioral',
  'estimation': 'Estimation',
  'strategy': 'Strategy',
}

interface Props {
  caseStudy: CaseStudy
  isOpen: boolean
  onToggle: () => void
}

export function CaseCard({ caseStudy, isOpen, onToggle }: Props) {
  const locked = caseStudy.is_pro

  return (
    <div className={cn(
      'bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden card-hover',
      locked && 'opacity-70'
    )}>
      <button onClick={onToggle} className="w-full text-left p-5 flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', difficultyColor(caseStudy.difficulty))}>
              {caseStudy.difficulty}
            </span>
            <span className="text-xs text-[var(--text-tertiary)] bg-[var(--bg)] px-2 py-0.5 rounded-full border border-[var(--border)]">
              {TYPE_LABELS[caseStudy.type] ?? caseStudy.type}
            </span>
            {locked && (
              <span className="text-xs text-[var(--pro)] flex items-center gap-1 font-medium">
                <Lock size={11} /> Pro
              </span>
            )}
          </div>
          <h3 className="text-[var(--text-primary)] font-medium leading-snug">{caseStudy.title}</h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{caseStudy.description}</p>
        </div>
        <div className="shrink-0 mt-1 text-[var(--text-tertiary)]">
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {isOpen && !locked && (
        <div className="border-t border-[var(--border)] px-5 pb-5 pt-4 animate-fade-in">
          {/* Framework */}
          {caseStudy.framework && (
            <div className="mb-5 p-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg">
              <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-1.5">Suggested Framework</p>
              <p className="text-sm text-[var(--text-secondary)]">{caseStudy.framework}</p>
            </div>
          )}

          {/* Prompt */}
          <div className="mb-5">
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-2">The Prompt</p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{caseStudy.prompt}</p>
          </div>

          {/* Sample answer */}
          {caseStudy.sample_answer && (
            <div className="p-4 bg-[var(--bg)] rounded-lg border border-[var(--border)]">
              <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-2">Sample Answer</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{caseStudy.sample_answer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
