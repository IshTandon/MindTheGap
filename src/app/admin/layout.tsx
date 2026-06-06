'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Brain, FileText, LayoutDashboard, Shield } from 'lucide-react'

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/questions', label: 'Questions', icon: Brain },
  { href: '/admin/cases', label: 'Cases', icon: FileText },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] flex flex-col py-6 px-3 gap-1">
        <div className="flex items-center gap-2 px-3 mb-6">
          <Shield size={14} className="text-[var(--text-tertiary)]" />
          <span className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-widest">Admin</span>
        </div>
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors',
              pathname === href
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg)] hover:text-[var(--text-primary)]'
            )}
          >
            <Icon size={15} />
            {label}
          </Link>
        ))}
        <div className="mt-auto pt-4 border-t border-[var(--border)]">
          <Link href="/" className="flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
            ← Back to app
          </Link>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        {children}
      </div>
    </div>
  )
}
