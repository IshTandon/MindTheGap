'use client'

import { useState } from 'react'
import { usePWA } from '@/lib/hooks/usePWA'
import { Bell, BellOff, Check, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function NotificationSettings() {
  const { notifPermission, isSubscribed, requestNotifications, unsubscribeNotifications } = usePWA()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handle = async () => {
    setLoading(true)
    setSuccess(false)
    if (isSubscribed) {
      await unsubscribeNotifications()
    } else {
      const ok = await requestNotifications()
      if (ok) setSuccess(true)
    }
    setLoading(false)
  }

  const isBlocked = notifPermission === 'denied'

  return (
    <div className="p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)] mb-1">Push notifications</p>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {isBlocked
              ? 'Notifications are blocked. Enable them in your browser settings.'
              : isSubscribed
              ? 'You\'ll get notified about new questions and practice reminders.'
              : 'Get notified when new questions drop and for weekly practice reminders.'}
          </p>
        </div>
        <div className={cn(
          'w-2 h-2 rounded-full mt-1.5 shrink-0',
          isSubscribed ? 'bg-emerald-500' : isBlocked ? 'bg-red-400' : 'bg-[var(--border-strong)]'
        )} />
      </div>

      {success && (
        <div className="mt-3 flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
          <Check size={12} /> Notifications enabled
        </div>
      )}

      {!isBlocked && (
        <button
          onClick={handle}
          disabled={loading}
          className={cn(
            'mt-4 flex items-center gap-2 text-xs px-4 py-2 rounded-lg border transition-colors disabled:opacity-60',
            isSubscribed
              ? 'border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg)]'
              : 'border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
          )}
        >
          {loading ? (
            <Loader2 size={13} className="animate-spin" />
          ) : isSubscribed ? (
            <BellOff size={13} />
          ) : (
            <Bell size={13} />
          )}
          {loading ? 'Processing…' : isSubscribed ? 'Turn off notifications' : 'Turn on notifications'}
        </button>
      )}

      {isBlocked && (
        <p className="mt-3 text-xs text-red-600">
          To enable: open browser settings → Site settings → Notifications → Allow for this site.
        </p>
      )}
    </div>
  )
}
