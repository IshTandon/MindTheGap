'use client'

import { useState, useEffect } from 'react'
import { SEED_QUESTIONS } from '@/lib/data/questions'
import { Question, PracticeScore, PracticeAttempt, FREE_LIMITS } from '@/types'
import { ScoreCard } from '@/components/sections/ScoreCard'
import { cn, categoryLabel, difficultyColor } from '@/lib/utils'
import { Brain, ChevronDown, Loader2, RotateCcw, History, Lock } from 'lucide-react'
import Link from 'next/link'

// Simulate: not pro, 1 attempt used already (change to test)
const MOCK_IS_PRO = false
const MOCK_ATTEMPTS_USED = 1
const ADMIN_EMAIL = 'your@email.com' // replace with your actual email

const FREE_ATTEMPT_LIMIT = FREE_LIMITS.practice_attempts

type Stage = 'pick' | 'write' | 'scoring' | 'result'

export default function PracticePage() {
  const [stage, setStage] = useState<Stage>('pick')
  const [selected, setSelected] = useState<Question | null>(null)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState<PracticeScore | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [attemptsUsed, setAttemptsUsed] = useState(MOCK_ATTEMPTS_USED)
  const [history, setHistory] = useState<PracticeAttempt[]>([])
  const [showHistory, setShowHistory] = useState(false)

  const isPro = MOCK_IS_PRO
  const attemptsLeft = FREE_ATTEMPT_LIMIT - attemptsUsed
  const canPractice = isPro || attemptsLeft > 0

  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length

  const handleSubmit = async () => {
    if (!selected || !answer.trim()) return
    setStage('scoring')
    setError(null)

    try {
      const res = await fetch('/api/practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: selected.body,
          answer,
          category: selected.category,
          difficulty: selected.difficulty,
        }),
      })

      const data = await res.json()
      if (data.error) { setError(data.error); setStage('write'); return }

      setScore(data.score)
      setAttemptsUsed(prev => prev + 1)

      // Save to history
      const attempt: PracticeAttempt = {
        id: Date.now().toString(),
        question_id: selected.id,
        question_title: selected.title,
        user_answer: answer,
        score: data.score,
        created_at: new Date().toISOString(),
      }
      setHistory(prev => [attempt, ...prev])
      setStage('result')
    } catch {
      setError('Something went wrong. Please try again.')
      setStage('write')
    }
  }

  const reset = () => {
    setStage('pick')
    setSelected(null)
    setAnswer('')
    setScore(null)
    setError(null)
  }

  const practiceAgain = () => {
    setAnswer('')
    setScore(null)
    setStage('write')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-10 animate-fade-in">
        <p className="section-label mb-4">AI Practice</p>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-4xl md:text-5xl text-[var(--text-primary)] mb-2 leading-tight">
              Practice Mode
            </h1>
            <p className="text-[var(--text-secondary)]">
              Answer a question, get scored across 5 dimensions by an AI PM coach.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Attempts badge */}
            {!isPro && (
              <div className={cn(
                'text-xs px-3 py-1.5 rounded-full border font-medium',
                attemptsLeft > 0
                  ? 'text-[var(--text-secondary)] border-[var(--border)] bg-[var(--surface)]'
                  : 'text-red-600 border-red-200 bg-red-50'
              )}>
                {attemptsLeft > 0 ? `${attemptsLeft} free attempt${attemptsLeft !== 1 ? 's' : ''} left` : 'No attempts left'}
              </div>
            )}
            {isPro && (
              <div className="text-xs px-3 py-1.5 rounded-full border border-[var(--pro)]/30 text-[var(--pro)] bg-[var(--pro-bg)] font-medium">
                Pro · Unlimited
              </div>
            )}
            {/* History button */}
            {history.length > 0 && (
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-[var(--border)] rounded-full text-[var(--text-secondary)] hover:bg-[var(--surface)] transition-colors"
              >
                <History size={12} /> History ({history.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* History panel */}
      {showHistory && history.length > 0 && (
        <div className="mb-8 p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-fade-in">
          <p className="text-sm font-medium text-[var(--text-primary)] mb-4">Past attempts</p>
          <div className="flex flex-col gap-3">
            {history.map(attempt => (
              <div key={attempt.id} className="flex items-center justify-between gap-3 py-2 border-b border-[var(--border)] last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--text-primary)] truncate">{attempt.question_title}</p>
                  <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{new Date(attempt.created_at).toLocaleTimeString()}</p>
                </div>
                <GradeBadge grade={attempt.score.grade} overall={attempt.score.overall} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No attempts left */}
      {!canPractice && stage !== 'result' && (
        <div className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-xl text-center mb-8">
          <Lock size={24} className="text-[var(--text-tertiary)] mx-auto mb-3" />
          <p className="font-medium text-[var(--text-primary)] mb-1">You've used your {FREE_ATTEMPT_LIMIT} free attempts</p>
          <p className="text-sm text-[var(--text-secondary)] mb-4">Upgrade to Pro for unlimited AI practice sessions.</p>
          <Link href="/pricing" className="inline-block text-sm px-5 py-2.5 bg-[var(--accent)] text-white rounded-md hover:opacity-80 transition-opacity">
            Upgrade to Pro
          </Link>
        </div>
      )}

      {/* ── STAGE: PICK ── */}
      {stage === 'pick' && canPractice && (
        <div className="animate-fade-in">
          <p className="text-sm font-medium text-[var(--text-primary)] mb-4">Choose a question to practice</p>
          <div className="flex flex-col gap-2">
            {SEED_QUESTIONS.filter(q => !q.is_pro || isPro).map((q, i) => (
              <button
                key={q.id}
                onClick={() => { setSelected(q); setStage('write') }}
                className="card-hover text-left p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl flex items-start gap-3 group animate-fade-in"
                style={{ animationDelay: `${i * 30}ms` }}
              >
                <div className="p-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-lg shrink-0 mt-0.5">
                  <Brain size={13} className="text-[var(--text-tertiary)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] group-hover:underline underline-offset-2 leading-snug">
                    {q.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={cn('text-xs px-1.5 py-0.5 rounded-full font-medium', difficultyColor(q.difficulty))}>
                      {q.difficulty}
                    </span>
                    <span className="text-xs text-[var(--text-tertiary)]">{categoryLabel(q.category)}</span>
                    {q.company && <span className="text-xs text-[var(--text-tertiary)]">{q.company}</span>}
                  </div>
                </div>
                <ChevronDown size={14} className="text-[var(--text-tertiary)] -rotate-90 shrink-0 mt-1" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── STAGE: WRITE ── */}
      {stage === 'write' && selected && (
        <div className="animate-fade-in">
          {/* Question display */}
          <div className="mb-6 p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', difficultyColor(selected.difficulty))}>
                {selected.difficulty}
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">{categoryLabel(selected.category)}</span>
              {selected.company && <span className="text-xs text-[var(--text-tertiary)]">· {selected.company}</span>}
            </div>
            <p className="text-[var(--text-primary)] font-medium leading-relaxed">{selected.body}</p>
          </div>

          {/* Answer area */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-[var(--text-primary)]">Your answer</label>
              <span className={cn('text-xs', wordCount < 80 ? 'text-[var(--text-tertiary)]' : 'text-emerald-600')}>
                {wordCount} words {wordCount < 80 ? `· aim for 80+` : '· good length'}
              </span>
            </div>
            <textarea
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              rows={12}
              className="w-full text-sm px-4 py-3 border border-[var(--border)] rounded-xl bg-[var(--surface)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)] resize-none leading-relaxed placeholder:text-[var(--text-tertiary)]"
              placeholder={`Structure your answer like a real PM interview response.\n\nTip: Start by clarifying the goal, then segment users/problem, propose solutions, prioritize, and define success metrics.`}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">{error}</p>
          )}

          {/* Scoring rubric reminder */}
          <div className="mb-5 flex flex-wrap gap-2">
            {['Structure & Clarity', 'Frameworks', 'Data & Metrics', 'Communication', 'First Principles'].map(dim => (
              <span key={dim} className="text-xs text-[var(--text-tertiary)] bg-[var(--bg)] px-2.5 py-1 rounded-full border border-[var(--border)]">
                {dim}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={answer.trim().length < 50}
              className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Get scored
            </button>
            <button
              onClick={reset}
              className="px-4 py-2.5 border border-[var(--border)] text-[var(--text-secondary)] text-sm rounded-lg hover:bg-[var(--surface)] transition-colors"
            >
              Change question
            </button>
          </div>
        </div>
      )}

      {/* ── STAGE: SCORING ── */}
      {stage === 'scoring' && (
        <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
          <Loader2 size={28} className="text-[var(--text-tertiary)] animate-spin" />
          <p className="text-[var(--text-secondary)] text-sm">Reviewing your answer across 5 dimensions…</p>
          <p className="text-xs text-[var(--text-tertiary)]">This takes about 10 seconds</p>
        </div>
      )}

      {/* ── STAGE: RESULT ── */}
      {stage === 'result' && score && selected && (
        <div className="animate-fade-in">
          {/* Question recap */}
          <div className="mb-6 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <p className="text-xs text-[var(--text-tertiary)] mb-1">Question practiced</p>
            <p className="text-sm font-medium text-[var(--text-primary)]">{selected.title}</p>
          </div>

          <ScoreCard score={score} />

          {/* Your answer review */}
          <div className="mt-6 p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide mb-3">Your answer</p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{answer}</p>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            {canPractice && (
              <button
                onClick={practiceAgain}
                className="flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity"
              >
                <RotateCcw size={14} /> Try again
              </button>
            )}
            <button
              onClick={reset}
              className="px-5 py-2.5 border border-[var(--border)] text-[var(--text-secondary)] text-sm rounded-lg hover:bg-[var(--surface)] transition-colors"
            >
              New question
            </button>
            {!isPro && attemptsLeft <= 1 && (
              <Link
                href="/pricing"
                className="px-5 py-2.5 border border-[var(--pro)]/30 text-[var(--pro)] bg-[var(--pro-bg)] text-sm rounded-lg hover:opacity-80 transition-opacity"
              >
                Upgrade for unlimited →
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function GradeBadge({ grade, overall }: { grade: string; overall: number }) {
  const colors: Record<string, string> = {
    S: 'bg-violet-100 text-violet-700 border-violet-200',
    A: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    B: 'bg-blue-100 text-blue-700 border-blue-200',
    C: 'bg-amber-100 text-amber-700 border-amber-200',
    D: 'bg-red-100 text-red-700 border-red-200',
  }
  return (
    <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium shrink-0', colors[grade] ?? colors.B)}>
      <span>{grade}</span>
      <span className="opacity-60">·</span>
      <span>{overall.toFixed(1)}</span>
    </div>
  )
}
