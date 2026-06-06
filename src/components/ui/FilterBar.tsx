'use client'

import { cn } from '@/lib/utils'

interface Option {
  value: string
  label: string
}

interface Props {
  label: string
  options: Option[]
  value: string
  onChange: (value: string) => void
}

export function FilterBar({ options, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'text-xs px-3 py-1.5 rounded-full border transition-colors',
            value === opt.value
              ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
              : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
