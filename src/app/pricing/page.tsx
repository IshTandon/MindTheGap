'use client'

import { useState } from 'react'
import { Check, Zap } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const FREE_FEATURES = [
  '10 interview questions with model answers',
  '3 case studies with frameworks',
  'Unlimited blog articles',
  'Unlimited video access',
  '5 bookmarks',
  '3 AI practice attempts',
]

const PRO_FEATURES = [
  'All 50+ interview questions',
  'All 8 case studies — new ones weekly',
  'Unlimited AI practice attempts',
  'Unlimited bookmarks',
  'AI answer feedback & scoring',
  'Priority access to new features',
  'Everything in Free',
]

const SAVINGS = {
  monthly: null,
  yearly: 'Save ₹2,200/year',
}

export default function PricingPage() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  const monthlyPrice = 649
  const yearlyMonthly = 449
  const yearlyTotal = yearlyMonthly * 12

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-in">
        <p className="text-sm text-[var(--text-tertiary)] uppercase tracking-widest mb-3 font-medium">Pricing</p>
        <h1 className="text-4xl md:text-5xl text-[var(--text-primary)] mb-4">
          Less than a cup of coffee a week.
        </h1>
        <p className="text-[var(--text-secondary)] max-w-md mx-auto">
          Full access to every question, case, and AI practice session. Cancel anytime.
        </p>

        {/* Billing toggle */}
        <div className="inline-flex items-center mt-8 bg-[var(--surface)] border border-[var(--border)] rounded-full p-1 gap-1">
          {(['monthly', 'yearly'] as const).map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm transition-colors',
                billing === b
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {b === 'monthly' ? 'Monthly' : 'Yearly'}
              {b === 'yearly' && (
                <span className="ml-1.5 text-xs text-[var(--pro)] font-medium">–31%</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
        {/* Free */}
        <div className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-2xl flex flex-col">
          <div className="mb-6">
            <p className="text-sm font-medium text-[var(--text-tertiary)] mb-1">Free</p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-light text-[var(--text-primary)]">₹0</span>
              <span className="text-sm text-[var(--text-tertiary)]">forever</span>
            </div>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">No card required</p>
          </div>

          <ul className="flex flex-col gap-3 mb-8 flex-1">
            {FREE_FEATURES.map(f => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <Check size={15} className="text-[var(--text-tertiary)] shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/auth"
            className="w-full text-center py-2.5 border border-[var(--border-strong)] rounded-lg text-sm text-[var(--text-secondary)] hover:bg-[var(--bg)] transition-colors"
          >
            Get started free
          </Link>
        </div>

        {/* Pro */}
        <div className="p-6 bg-[var(--accent)] rounded-2xl flex flex-col relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}
          />

          <div className="relative mb-6">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-medium text-white/70">Pro</p>
              <span className="flex items-center gap-1 text-xs text-[var(--pro)] bg-[var(--pro-bg)] px-2 py-0.5 rounded-full font-medium">
                <Zap size={10} /> Most popular
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-light text-white">
                ₹{billing === 'monthly' ? monthlyPrice : yearlyMonthly}
              </span>
              <span className="text-sm text-white/50">/month</span>
            </div>
            {billing === 'yearly' ? (
              <div className="mt-1.5 flex items-center gap-2">
                <p className="text-xs text-white/50">Billed ₹{yearlyTotal.toLocaleString('en-IN')}/year</p>
                <span className="text-xs text-[var(--pro)] bg-[var(--pro-bg)] px-2 py-0.5 rounded-full font-medium">
                  {SAVINGS.yearly}
                </span>
              </div>
            ) : (
              <p className="text-xs text-white/40 mt-1">Switch to yearly and save ₹2,200</p>
            )}
          </div>

          <ul className="relative flex flex-col gap-3 mb-8 flex-1">
            {PRO_FEATURES.map(f => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                <Check size={15} className="text-white/50 shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>

          <CheckoutButton billing={billing} />

          <p className="text-xs text-white/30 text-center mt-3">Cancel anytime. No questions asked.</p>
        </div>
      </div>

      {/* Value props */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        {[
          { stat: '₹649', label: 'Less than a Swiggy order', sub: 'for unlimited PM prep' },
          { stat: '50+', label: 'Interview questions', sub: 'with model answers' },
          { stat: '∞', label: 'AI practice sessions', sub: 'with detailed scoring' },
        ].map(({ stat, label, sub }) => (
          <div key={label} className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <p className="text-2xl font-light text-[var(--text-primary)] mb-1">{stat}</p>
            <p className="text-sm font-medium text-[var(--text-secondary)]">{label}</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-16">
        <h2 className="text-2xl text-[var(--text-primary)] mb-6 text-center">Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel from your profile — no questions asked. You keep Pro access until the billing period ends.',
            },
            {
              q: 'Is there a student discount?',
              a: 'Email us with your college ID. We offer 50% off for students — we want you to get the job.',
            },
            {
              q: 'What does AI practice include?',
              a: 'Answer any question in a text box. Our AI scores your answer across 5 dimensions — structure, frameworks, data, communication, and first principles — with specific feedback per dimension.',
            },
            {
              q: 'How often are new questions added?',
              a: 'Free users get occasional updates. Pro users get new questions and cases every week.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
              <p className="text-sm font-medium text-[var(--text-primary)] mb-2">{q}</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function CheckoutButton({ billing }: { billing: 'monthly' | 'yearly' }) {
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ billing }),
      })
      const { url, error } = await res.json()
      if (error) { alert(error); setLoading(false); return }
      window.location.href = url
    } catch {
      alert('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={loading}
      className="relative w-full py-3 bg-white text-[var(--accent)] rounded-lg text-sm font-medium hover:bg-white/90 transition-colors disabled:opacity-60"
    >
      {loading ? 'Redirecting to checkout...' : 'Start Pro — ₹649/month'}
    </button>
  )
}
