'use client'

import { useState, useEffect, useMemo } from 'react'
import { BlogPost, BlogSource } from '@/types'
import { formatDate } from '@/lib/utils'
import { ExternalLink, BookOpen } from 'lucide-react'
import { FilterBar } from '@/components/ui/FilterBar'
import { cn } from '@/lib/utils'

const SOURCES: { value: BlogSource | 'all'; label: string }[] = [
  { value: 'all', label: 'All sources' },
  { value: 'ibm', label: 'IBM Think' },
  { value: 'lenny', label: "Lenny's Newsletter" },
]

const SOURCE_COLORS: Record<BlogSource, string> = {
  ibm: 'text-blue-600 bg-blue-50',
  lenny: 'text-violet-600 bg-violet-50',
  internal: 'text-emerald-600 bg-emerald-50',
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState<BlogSource | 'all'>('all')

  useEffect(() => {
    fetch('/api/blogs')
      .then(r => r.json())
      .then(d => { setBlogs(d.blogs); setLoading(false) })
  }, [])

  const filtered = useMemo(() =>
    blogs.filter(b => source === 'all' || b.source === source),
    [blogs, source]
  )

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10 animate-fade-in">
        <p className="section-label mb-4">Read & Learn</p>
        <h1 className="text-4xl md:text-5xl text-[var(--text-primary)] mb-3 leading-tight">
          Learn from the <em className="italic-accent">best minds.</em>
        </h1>
        <p className="text-[var(--text-secondary)]">
          Curated articles from top PM voices — Lenny&apos;s Newsletter, IBM Think, and more.
        </p>
      </div>

      <div className="mb-8">
        <FilterBar
          label="Source"
          options={SOURCES}
          value={source}
          onChange={(v) => setSource(v as BlogSource | 'all')}
        />
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1,2,3,4].map(i => (
            <div key={i} className="h-28 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((blog, i) => (
            <a
              key={blog.id}
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover group p-5 bg-[var(--surface)] border border-[var(--border)] rounded-xl flex items-start gap-4 animate-fade-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="shrink-0 p-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg mt-0.5">
                <BookOpen size={16} className="text-[var(--text-tertiary)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-1.5">
                  <h3 className="text-[var(--text-primary)] font-medium leading-snug group-hover:underline underline-offset-2">
                    {blog.title}
                  </h3>
                  <ExternalLink size={14} className="text-[var(--text-tertiary)] shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">{blog.summary}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', SOURCE_COLORS[blog.source as BlogSource])}>
                    {blog.source_label}
                  </span>
                  <span className="text-xs text-[var(--text-tertiary)]">{formatDate(blog.published_at)}</span>
                  {blog.tags?.map(tag => (
                    <span key={tag} className="text-xs text-[var(--text-tertiary)] bg-[var(--bg)] px-2 py-0.5 rounded-full border border-[var(--border)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
