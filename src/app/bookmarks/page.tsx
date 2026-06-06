'use client'

import { useState, useEffect } from 'react'
import { Bookmark, Brain, FileText, BookOpen, Play, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

type Tab = 'all' | 'question' | 'case' | 'blog' | 'video'

const TABS: { value: Tab; label: string; icon: React.ReactNode }[] = [
  { value: 'all', label: 'All', icon: <Bookmark size={14} /> },
  { value: 'question', label: 'Questions', icon: <Brain size={14} /> },
  { value: 'case', label: 'Cases', icon: <FileText size={14} /> },
  { value: 'blog', label: 'Blogs', icon: <BookOpen size={14} /> },
  { value: 'video', label: 'Videos', icon: <Play size={14} /> },
]

// Placeholder — in production, fetch from Supabase bookmarks table joined with item data
const MOCK_BOOKMARKS = [
  { id: '1', item_type: 'question', title: 'How would you improve Spotify for podcast listeners?', subtitle: 'Product Sense · Medium', href: '/questions' },
  { id: '2', item_type: 'case', title: 'Redesign the airport check-in experience', subtitle: 'Product Case · Medium', href: '/cases' },
  { id: '3', item_type: 'blog', title: 'What is AI inference?', subtitle: 'IBM Think · Mar 10', href: 'https://www.ibm.com/think/topics/ai-inference' },
  { id: '4', item_type: 'video', title: 'What is Generative AI?', subtitle: 'IBM Technology', href: '/videos' },
]

const ICON_MAP: Record<string, React.ReactNode> = {
  question: <Brain size={15} className="text-[var(--text-tertiary)]" />,
  case: <FileText size={15} className="text-[var(--text-tertiary)]" />,
  blog: <BookOpen size={15} className="text-[var(--text-tertiary)]" />,
  video: <Play size={15} className="text-[var(--text-tertiary)]" />,
}

export default function BookmarksPage() {
  const [tab, setTab] = useState<Tab>('all')
  const [bookmarks, setBookmarks] = useState(MOCK_BOOKMARKS)

  const filtered = tab === 'all' ? bookmarks : bookmarks.filter(b => b.item_type === tab)

  const remove = (id: string) => setBookmarks(prev => prev.filter(b => b.id !== id))

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-10 animate-fade-in">
        <p className="text-sm text-[var(--text-tertiary)] uppercase tracking-widest mb-2 font-medium">Saved</p>
        <h1 className="text-4xl text-[var(--text-primary)] mb-3">Bookmarks</h1>
        <p className="text-[var(--text-secondary)]">Your saved questions, cases, blogs, and videos.</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        {TABS.map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors',
              tab === value
                ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
            )}
          >
            {icon} {label}
            {value !== 'all' && (
              <span className="ml-0.5 opacity-60">
                ({bookmarks.filter(b => b.item_type === value).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Bookmark list */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <Bookmark size={28} className="text-[var(--text-tertiary)] mx-auto mb-3" />
          <p className="text-[var(--text-secondary)] text-sm">No {tab === 'all' ? '' : tab} bookmarks yet.</p>
          <Link href={tab === 'blog' ? '/blogs' : tab === 'video' ? '/videos' : '/questions'} className="mt-4 inline-block text-sm text-[var(--text-primary)] underline underline-offset-2">
            Start exploring →
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="group flex items-center gap-3 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl card-hover animate-fade-in"
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <div className="p-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg shrink-0">
                {ICON_MAP[item.item_type]}
              </div>
              <Link href={item.href} className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--text-primary)] truncate hover:underline underline-offset-2">
                  {item.title}
                </p>
                <p className="text-xs text-[var(--text-tertiary)] mt-0.5">{item.subtitle}</p>
              </Link>
              <button
                onClick={() => remove(item.id)}
                className="shrink-0 p-1.5 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"
                aria-label="Remove bookmark"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Free limit notice */}
      <div className="mt-10 p-4 border border-[var(--border)] rounded-xl bg-[var(--surface)] flex items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-secondary)]">
          <span className="font-medium text-[var(--text-primary)]">{bookmarks.length}/5</span> bookmarks used on free plan.
        </p>
        <Link href="/pricing" className="text-sm text-[var(--text-primary)] underline underline-offset-2 whitespace-nowrap">
          Upgrade for unlimited
        </Link>
      </div>
    </div>
  )
}
