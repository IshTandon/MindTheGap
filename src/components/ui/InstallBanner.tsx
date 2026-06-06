'use client'

import { useState, useEffect } from 'react'
import { usePWA } from '@/lib/hooks/usePWA'
import { Download, X, Smartphone } from 'lucide-react'
import { cn } from '@/lib/utils'

export function InstallBanner() {
  const { canInstall, isInstalled, isIOS, install } = usePWA()
  const [dismissed, setDismissed] = useState(true) // start hidden, reveal after mount
  const [installing, setInstalling] = useState(false)
  const [showIOSGuide, setShowIOSGuide] = useState(false)

  useEffect(() => {
    // Only show after checking localStorage
    const wasDismissed = localStorage.getItem('mtg-install-dismissed')
    if (!wasDismissed && canInstall && !isInstalled) {
      // Small delay so it doesn't flash on load
      setTimeout(() => setDismissed(false), 2000)
    }
  }, [canInstall, isInstalled])

  const dismiss = () => {
    setDismissed(true)
    localStorage.setItem('mtg-install-dismissed', '1')
  }

  const handleInstall = async () => {
    if (isIOS) {
      setShowIOSGuide(true)
      return
    }
    setInstalling(true)
    await install()
    setInstalling(false)
    setDismissed(true)
  }

  if (dismissed || isInstalled || !canInstall) return null

  return (
    <>
      {/* Install banner */}
      <div className={cn(
        'fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 z-40',
        'bg-[var(--accent)] text-white rounded-2xl shadow-2xl p-4 flex items-start gap-3',
        'animate-fade-in'
      )}>
        <div className="p-2 bg-white/10 rounded-lg shrink-0">
          <Smartphone size={18} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">Install Mind the Gap</p>
          <p className="text-xs text-white/70 mt-0.5 leading-relaxed">
            {isIOS ? 'Add to Home Screen for the best experience' : 'Install for offline access + home screen shortcut'}
          </p>
          <button
            onClick={handleInstall}
            disabled={installing}
            className="mt-2.5 flex items-center gap-1.5 text-xs bg-white text-[var(--accent)] px-3 py-1.5 rounded-lg font-medium hover:bg-white/90 transition-colors disabled:opacity-60"
          >
            <Download size={12} />
            {installing ? 'Installing…' : isIOS ? 'See how' : 'Install app'}
          </button>
        </div>
        <button onClick={dismiss} className="text-white/50 hover:text-white transition-colors p-0.5 shrink-0">
          <X size={16} />
        </button>
      </div>

      {/* iOS Guide modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center p-4" onClick={() => setShowIOSGuide(false)}>
          <div className="bg-[var(--surface)] rounded-2xl p-6 w-full max-w-sm animate-fade-in" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg text-[var(--text-primary)] mb-4">Add to Home Screen</h3>
            <ol className="flex flex-col gap-3">
              {[
                { step: '1', text: 'Tap the Share button at the bottom of Safari (the box with an arrow)' },
                { step: '2', text: 'Scroll down and tap "Add to Home Screen"' },
                { step: '3', text: 'Tap "Add" in the top right — you\'re done!' },
              ].map(({ step, text }) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent)] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-medium">
                    {step}
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full py-2.5 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-80 transition-opacity"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  )
}
