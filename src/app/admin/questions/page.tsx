'use client'

import { useState } from 'react'
import { SEED_QUESTIONS } from '@/lib/data/questions'
import { Question, QuestionCategory, Difficulty } from '@/types'
import { difficultyColor, categoryLabel } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { Plus, Lock, Unlock } from 'lucide-react'

export default function AdminQuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>(SEED_QUESTIONS)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    title: '', body: '', category: 'product-sense' as QuestionCategory,
    difficulty: 'medium' as Difficulty, company: '', answer: '', is_pro: false,
  })

  const addQuestion = () => {
    if (!form.title || !form.body) return
    const newQ: Question = {
      ...form, id: Date.now().toString(), tips: [],
      created_at: new Date().toISOString(),
    }
    setQuestions(prev => [newQ, ...prev])
    setForm({ title: '', body: '', category: 'product-sense', difficulty: 'medium', company: '', answer: '', is_pro: false })
    setShowForm(false)
  }

  const togglePro = (id: string) =>
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, is_pro: !q.is_pro } : q))

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl text-[var(--text-primary)] mb-1">Questions</h1>
          <p className="text-sm text-[var(--text-secondary)]">{questions.length} total · {questions.filter(q => q.is_pro).length} pro</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity"
        >
          <Plus size={15} /> Add question
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-fade-in">
          <h2 className="text-base font-medium text-[var(--text-primary)] mb-4">New question</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Title *</label>
              <input
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-strong)]"
                placeholder="e.g. How would you improve Spotify?"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Full question body *</label>
              <textarea
                value={form.body}
                onChange={e => setForm(p => ({ ...p, body: e.target.value }))}
                rows={3}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none resize-none"
                placeholder="Full question with context..."
              />
            </div>
            <div>
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Category</label>
              <select
                value={form.category}
                onChange={e => setForm(p => ({ ...p, category: e.target.value as QuestionCategory }))}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none"
              >
                {['product-sense','estimation','technical','strategy','behavioral','design'].map(c => (
                  <option key={c} value={c}>{categoryLabel(c)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Difficulty</label>
              <select
                value={form.difficulty}
                onChange={e => setForm(p => ({ ...p, difficulty: e.target.value as Difficulty }))}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none"
              >
                {['easy','medium','hard'].map(d => (
                  <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Company (optional)</label>
              <input
                value={form.company}
                onChange={e => setForm(p => ({ ...p, company: e.target.value }))}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none"
                placeholder="e.g. Google"
              />
            </div>
            <div className="flex items-center gap-2 pt-5">
              <input type="checkbox" id="is_pro" checked={form.is_pro}
                onChange={e => setForm(p => ({ ...p, is_pro: e.target.checked }))} />
              <label htmlFor="is_pro" className="text-sm text-[var(--text-secondary)]">Pro only</label>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Model answer</label>
              <textarea
                value={form.answer}
                onChange={e => setForm(p => ({ ...p, answer: e.target.value }))}
                rows={4}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none resize-none"
                placeholder="Write the model answer..."
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={addQuestion} className="px-4 py-2 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity">
              Save question
            </button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-[var(--border)] text-[var(--text-secondary)] text-sm rounded-lg hover:bg-[var(--bg)] transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg)]">
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Question</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide hidden md:table-cell">Category</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide hidden sm:table-cell">Level</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Access</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q, i) => (
              <tr key={q.id} className={cn('border-b border-[var(--border)] last:border-0', i % 2 !== 0 ? 'bg-[var(--bg)]/40' : '')}>
                <td className="px-4 py-3">
                  <p className="font-medium text-[var(--text-primary)] line-clamp-1">{q.title}</p>
                  {q.company && <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{q.company}</p>}
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-[var(--text-secondary)]">{categoryLabel(q.category)}</td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', difficultyColor(q.difficulty))}>{q.difficulty}</span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => togglePro(q.id)}
                    className={cn(
                      'flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-colors',
                      q.is_pro
                        ? 'text-[var(--pro)] bg-[var(--pro-bg)] border-[var(--pro)]/20'
                        : 'text-[var(--text-tertiary)] bg-[var(--bg)] border-[var(--border)]'
                    )}
                  >
                    {q.is_pro ? <Lock size={11} /> : <Unlock size={11} />}
                    {q.is_pro ? 'Pro' : 'Free'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
