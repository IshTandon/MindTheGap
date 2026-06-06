'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/learn', label: 'Learn' },
  { href: '/questions', label: 'Questions' },
  { href: '/cases', label: 'Cases' },
  { href: '/practice', label: 'Practice' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/videos', label: 'Videos' },
]

export function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[var(--text-primary)] hover:opacity-70 transition-opacity"
        >
          <span className="w-7 h-7 bg-[var(--dark)] rounded-md flex items-center justify-center text-white text-xs font-bold">
            M
          </span>
          <span className="text-base font-medium" style={{ fontFamily: 'DM Serif Display, serif' }}>
            Mind the Gap
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm transition-colors',
                pathname.startsWith(href)
                  ? 'text-[var(--text-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/auth"
            className="text-sm px-4 py-1.5 bg-[var(--dark)] text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            Start free
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-1.5 text-[var(--text-secondary)]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-4 py-4 flex flex-col gap-1 animate-fade-in">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                'px-3 py-2.5 rounded-md text-sm transition-colors',
                pathname.startsWith(href)
                  ? 'bg-[var(--surface-alt)] text-[var(--text-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-alt)]'
              )}
            >
              {label}
            </Link>
          ))}
          <div className="mt-3 pt-3 border-t border-[var(--border)]">
            <Link
              href="/auth"
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-sm bg-[var(--dark)] text-white text-center rounded-lg font-medium"
            >
              Start free
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
