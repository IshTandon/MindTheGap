'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Brain, BookOpen, Sparkles, GraduationCap, Home } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { href: '/', label: 'Home', icon: Home, exact: true },
  { href: '/learn', label: 'Learn', icon: GraduationCap, exact: false },
  { href: '/questions', label: 'Questions', icon: Brain, exact: false },
  { href: '/practice', label: 'Practice', icon: Sparkles, exact: false },
  { href: '/blogs', label: 'Read', icon: BookOpen, exact: false },
]

export function BottomNav() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin')) return null

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-sm border-t border-[var(--border)] safe-area-bottom">
      <div className="flex items-center justify-around px-1 py-1.5 pb-safe">
        {TABS.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors min-w-0 flex-1',
                active ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'
              )}
            >
              <div className={cn(
                'p-1.5 rounded-lg transition-colors',
                active ? 'bg-[var(--dark)] text-white' : ''
              )}>
                <Icon size={17} />
              </div>
              <span className={cn(
                'text-[10px] font-medium truncate transition-colors',
                active ? 'text-[var(--text-primary)]' : 'text-[var(--text-tertiary)]'
              )}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
