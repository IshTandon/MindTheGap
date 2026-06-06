'use client'

import { PracticeScore, ScoreDimension } from '@/types'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Lightbulb, Quote } from 'lucide-react'

interface Props {
  score: PracticeScore
}

const GRADE_CONFIG: Record<string, { label: string; color: string; bg: string; border: string }> = {
  S: { label: 'Exceptional', color: 'text-violet-700', bg: 'bg-violet-50', border: 'border-violet-200' },
  A: { label: 'Strong',      color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  B: { label: 'Developing',  color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
  C: { label: 'Weak',        color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  D: { label: 'Not ready',   color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
}

const DIM_ICONS: Record<string, string> = {
  'Structure & Clarity': '🧱',
  'Use of Frameworks': '🗺️',
  'Data & Metrics': '📊',
  'Communication Style': '🎙️',
  'First Principles Thinking': '🔭',
}

function ScoreBar({ score }: { score: number }) {
  const pct = (score / 10) * 100
  const color =
    score >= 8 ? 'bg-emerald-500' :
    score >= 6 ? 'bg-blue-500' :
    score >= 4 ? 'bg-amber-500' : 'bg-red-500'

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-700', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={cn(
        'text-sm font-medium w-8 text-right tabular-nums',
        score >= 8 ? 'text-emerald-600' : score >= 6 ? 'text-blue-600' : score >= 4 ? 'text-amber-600' : 'text-red-600'
      )}>
        {score.toFixed(1)}
      </span>
    </div>
  )
}

function DimensionCard({ dim }: { dim: ScoreDimension }) {
  return (
    <div className="p-4 bg-[var(--bg)] border border-[var(--border)] rounded-xl">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{DIM_ICONS[dim.name] ?? '•'}</span>
          <span className="text-sm font-medium text-[var(--text-primary)]">{dim.name}</span>
        </div>
        <span className={cn(
          'text-xs px-2 py-0.5 rounded-full border font-medium shrink-0',
          dim.score >= 8 ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
          dim.score >= 6 ? 'text-blue-700 bg-blue-50 border-blue-200' :
          dim.score >= 4 ? 'text-amber-700 bg-amber-50 border-amber-200' :
          'text-red-700 bg-red-50 border-red-200'
        )}>
          {dim.label}
        </span>
      </div>

      <ScoreBar score={dim.score} />

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-3">{dim.feedback}</p>

      <div className="mt-3 flex items-start gap-2 p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg">
        <Lightbulb size={13} className="text-[var(--pro)] shrink-0 mt-0.5" />
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{dim.tip}</p>
      </div>
    </div>
  )
}

export function ScoreCard({ score }: Props) {
  const grade = GRADE_CONFIG[score.grade] ?? GRADE_CONFIG.B

  return (
    <div className="flex flex-col gap-5">
      {/* Overall score hero */}
      <div className={cn('p-6 border rounded-2xl', grade.bg, grade.border)}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest opacity-60 mb-1">{grade.color.replace('text-', '').replace('-700','').toUpperCase()} GRADE</p>
            <div className="flex items-baseline gap-3">
              <span className={cn('text-6xl font-light', grade.color)} style={{ fontFamily: 'DM Serif Display, serif' }}>
                {score.grade}
              </span>
              <span className={cn('text-2xl font-light opacity-60', grade.color)}>
                {score.overall.toFixed(1)}<span className="text-base">/10</span>
              </span>
            </div>
            <p className={cn('text-sm font-medium mt-1', grade.color)}>{grade.label}</p>
          </div>

          {/* Mini dimension bars */}
          <div className="flex flex-col gap-1.5 min-w-[120px]">
            {score.dimensions.map(d => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="text-[10px] opacity-50 w-4">{DIM_ICONS[d.name]}</span>
                <div className="flex-1 h-1 bg-black/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-current rounded-full opacity-40"
                    style={{ width: `${(d.score / 10) * 100}%`, color: 'inherit' }}
                  />
                </div>
                <span className="text-[10px] opacity-50 tabular-nums w-6">{d.score}</span>
              </div>
            ))}
          </div>
        </div>

        <p className={cn('text-sm leading-relaxed', grade.color, 'opacity-80')}>{score.summary}</p>
      </div>

      {/* Strengths + Improvements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={14} className="text-emerald-600" />
            <p className="text-xs font-medium text-[var(--text-primary)] uppercase tracking-wide">What worked</p>
          </div>
          <ul className="flex flex-col gap-2">
            {score.strengths.map((s, i) => (
              <li key={i} className="text-sm text-[var(--text-secondary)] flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-emerald-500 mt-2 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <TrendingDown size={14} className="text-amber-600" />
            <p className="text-xs font-medium text-[var(--text-primary)] uppercase tracking-wide">What to fix</p>
          </div>
          <ul className="flex flex-col gap-2">
            {score.improvements.map((s, i) => (
              <li key={i} className="text-sm text-[var(--text-secondary)] flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-amber-500 mt-2 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dimension breakdown */}
      <div>
        <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-3">Dimension breakdown</p>
        <div className="flex flex-col gap-3">
          {score.dimensions.map(dim => (
            <DimensionCard key={dim.name} dim={dim} />
          ))}
        </div>
      </div>

      {/* Better phrasing example */}
      {score.example_phrase && (
        <div className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
          <div className="flex items-center gap-2 mb-3">
            <Quote size={14} className="text-[var(--text-tertiary)]" />
            <p className="text-xs font-medium text-[var(--text-primary)] uppercase tracking-wide">Phrase it better</p>
          </div>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed italic">"{score.example_phrase}"</p>
        </div>
      )}
    </div>
  )
}
