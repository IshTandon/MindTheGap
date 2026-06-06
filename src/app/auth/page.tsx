'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LogIn } from 'lucide-react'

export default function AuthPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4">
      <div className="w-full max-w-sm animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1
            className="text-3xl text-[var(--text-primary)] mb-2"
            style={{ fontFamily: 'DM Serif Display, serif' }}
          >
            Mind the Gap
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Sign in to save your progress and unlock more.
          </p>
        </div>

        {/* Card */}
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6">
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-[var(--border-strong)] rounded-lg text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <LogIn size={18} />
            {loading ? 'Redirecting...' : 'Continue with Google'}
          </button>

          {error && (
            <p className="mt-3 text-sm text-red-600 text-center">{error}</p>
          )}

          <p className="mt-5 text-xs text-[var(--text-tertiary)] text-center leading-relaxed">
            By signing in, you agree to our terms. Free plan gives you 10 questions, 3 cases, and unlimited blogs & videos.
          </p>
        </div>

        {/* Free plan note */}
        <div className="mt-6 p-4 border border-[var(--border)] rounded-xl">
          <p className="text-xs font-medium text-[var(--text-secondary)] mb-2">Free plan includes:</p>
          <ul className="flex flex-col gap-1.5">
            {[
              '10 interview questions with answers',
              '3 case studies with frameworks',
              'Unlimited blog articles',
              'Unlimited video access',
              '5 bookmarks',
            ].map((item) => (
              <li key={item} className="text-xs text-[var(--text-tertiary)] flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-[var(--text-tertiary)] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
