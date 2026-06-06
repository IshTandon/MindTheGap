import { Brain, FileText, Users, TrendingUp } from 'lucide-react'
import { SEED_QUESTIONS } from '@/lib/data/questions'
import { SEED_CASES } from '@/lib/data/cases'

const STATS = [
  { label: 'Questions', value: SEED_QUESTIONS.length, sub: `${SEED_QUESTIONS.filter(q => q.is_pro).length} pro`, icon: Brain },
  { label: 'Cases', value: SEED_CASES.length, sub: `${SEED_CASES.filter(c => c.is_pro).length} pro`, icon: FileText },
  { label: 'Users', value: '—', sub: 'Connect Supabase', icon: Users },
  { label: 'Pro users', value: '—', sub: 'Connect Supabase', icon: TrendingUp },
]

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl text-[var(--text-primary)] mb-2">Dashboard</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-10">Mind the Gap admin panel.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {STATS.map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[var(--text-tertiary)] font-medium uppercase tracking-wide">{label}</span>
              <Icon size={15} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="text-3xl font-light text-[var(--text-primary)]">{value}</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl max-w-lg">
        <p className="text-sm font-medium text-[var(--text-primary)] mb-3">Setup checklist</p>
        {[
          { done: true, label: 'Next.js project created' },
          { done: true, label: 'Supabase client configured' },
          { done: true, label: 'Questions & cases seeded' },
          { done: false, label: 'Connect Supabase (add .env vars)' },
          { done: false, label: 'Run supabase-schema.sql' },
          { done: false, label: 'Enable Google OAuth in Supabase' },
          { done: false, label: 'Create Stripe products & add price IDs' },
          { done: false, label: 'Set STRIPE_WEBHOOK_SECRET' },
        ].map(({ done, label }) => (
          <div key={label} className="flex items-center gap-2.5 py-2 border-b border-[var(--border)] last:border-0">
            <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-xs shrink-0 ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-[var(--border-strong)]'}`}>
              {done ? '✓' : ''}
            </span>
            <span className={`text-sm ${done ? 'text-[var(--text-tertiary)] line-through' : 'text-[var(--text-secondary)]'}`}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
