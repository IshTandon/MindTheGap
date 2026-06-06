'use client'

import { useState } from 'react'
import { ALL_CASES as SEED_CASES } from '@/lib/data/cases'
import { CaseStudy, CaseType, Difficulty } from '@/types'
import { difficultyColor } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { Plus, Lock, Unlock } from 'lucide-react'

const TYPE_LABELS: Record<CaseType, string> = {
  'product-case': 'Product Case',
  'behavioral': 'Behavioral',
  'estimation': 'Estimation',
  'strategy': 'Strategy',
}

export default function AdminCasesPage() {
  const [cases, setCases] = useState<CaseStudy[]>(SEED_CASES)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', prompt: '', framework: '',
    sample_answer: '', type: 'product-case' as CaseType,
    difficulty: 'medium' as Difficulty, is_pro: false,
  })

  const addCase = () => {
    if (!form.title || !form.prompt) return
    const newCase: CaseStudy = {
      ...form, id: Date.now().toString(),
      created_at: new Date().toISOString(),
    }
    setCases(prev => [newCase, ...prev])
    setForm({ title: '', description: '', prompt: '', framework: '', sample_answer: '', type: 'product-case', difficulty: 'medium', is_pro: false })
    setShowForm(false)
  }

  const togglePro = (id: string) =>
    setCases(prev => prev.map(c => c.id === id ? { ...c, is_pro: !c.is_pro } : c))

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl text-[var(--text-primary)] mb-1">Cases</h1>
          <p className="text-sm text-[var(--text-secondary)]">{cases.length} total · {cases.filter(c => c.is_pro).length} pro</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity"
        >
          <Plus size={15} /> Add case
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-fade-in">
          <h2 className="text-base font-medium text-[var(--text-primary)] mb-4">New case study</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {[
              { key: 'title', label: 'Title *', placeholder: 'e.g. Redesign airport check-in', span: 2 },
              { key: 'description', label: 'Short description *', placeholder: 'One-line summary', span: 2 },
            ].map(({ key, label, placeholder, span }) => (
              <div key={key} className={span === 2 ? 'md:col-span-2' : ''}>
                <label className="block text-xs text-[var(--text-tertiary)] mb-1">{label}</label>
                <input
                  value={(form as unknown as Record<string, string>)[key]}
                  onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                  className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none"
                  placeholder={placeholder}
                />
              </div>
            ))}
            <div>
              <label className="block text-xs text-[var(--text-tertiary)] mb-1">Type</label>
              <select
                value={form.type}
                onChange={e => setForm(p => ({ ...p, type: e.target.value as CaseType }))}
                className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none"
              >
                {(Object.keys(TYPE_LABELS) as CaseType[]).map(t => (
                  <option key={t} value={t}>{TYPE_LABELS[t]}</option>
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
            {[
              { key: 'prompt', label: 'Full prompt *', rows: 4, placeholder: 'The full case prompt...' },
              { key: 'framework', label: 'Framework (optional)', rows: 2, placeholder: 'e.g. CIRCLES Method...' },
              { key: 'sample_answer', label: 'Sample answer', rows: 4, placeholder: 'Model answer...' },
            ].map(({ key, label, rows, placeholder }) => (
              <div key={key} className="md:col-span-2">
                <label className="block text-xs text-[var(--text-tertiary)] mb-1">{label}</label>
                <textarea
                  value={(form as unknown as Record<string, string>)[key]}
                  onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                  rows={rows}
                  className="w-full text-sm px-3 py-2 border border-[var(--border)] rounded-lg bg-[var(--bg)] text-[var(--text-primary)] focus:outline-none resize-none"
                  placeholder={placeholder}
                />
              </div>
            ))}
            <div className="flex items-center gap-2">
              <input type="checkbox" id="is_pro_case" checked={form.is_pro}
                onChange={e => setForm(p => ({ ...p, is_pro: e.target.checked }))} />
              <label htmlFor="is_pro_case" className="text-sm text-[var(--text-secondary)]">Pro only</label>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={addCase} className="px-4 py-2 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity">
              Save case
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
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Case</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide hidden md:table-cell">Type</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide hidden sm:table-cell">Level</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wide">Access</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c, i) => (
              <tr key={c.id} className={cn('border-b border-[var(--border)] last:border-0', i % 2 !== 0 ? 'bg-[var(--bg)]/40' : '')}>
                <td className="px-4 py-3">
                  <p className="font-medium text-[var(--text-primary)] line-clamp-1">{c.title}</p>
                  <p className="text-xs text-[var(--text-tertiary)] mt-0.5 line-clamp-1">{c.description}</p>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-[var(--text-secondary)]">{TYPE_LABELS[c.type]}</td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', difficultyColor(c.difficulty))}>{c.difficulty}</span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => togglePro(c.id)}
                    className={cn(
                      'flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border transition-colors',
                      c.is_pro
                        ? 'text-[var(--pro)] bg-[var(--pro-bg)] border-[var(--pro)]/20'
                        : 'text-[var(--text-tertiary)] bg-[var(--bg)] border-[var(--border)]'
                    )}
                  >
                    {c.is_pro ? <Lock size={11} /> : <Unlock size={11} />}
                    {c.is_pro ? 'Pro' : 'Free'}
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
