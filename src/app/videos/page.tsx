'use client'

import { useState, useEffect } from 'react'
import { formatDate } from '@/lib/utils'
import { Play, X, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

type Video = {
  id: string
  youtube_id: string
  title: string
  description: string
  thumbnail_url: string
  channel_title: string
  channel: string
  published_at: string
  tags?: string[]
}

type ChannelInfo = { label: string; url: string }

const CHANNEL_FILTERS = [
  { value: 'all', label: 'All channels' },
  { value: 'exponent', label: 'Exponent' },
  { value: 'pmschool', label: 'PM School' },
  { value: 'technomanagers', label: 'TechnoManagers' },
  { value: 'productschool', label: 'Product School' },
  { value: 'aideep', label: '🧠 AI Deep Dive' },
  { value: 'exponent', label: 'Exponent' },
  { value: 'pmschool', label: 'PM School' },
  { value: 'technomanagers', label: 'TechnoManagers' },
  { value: 'productschool', label: 'Product School' },
  { value: 'ibm', label: 'IBM Technology' },
]

const CHANNEL_COLORS: Record<string, string> = {
  ibm: 'text-blue-600 bg-blue-50',
  exponent: 'text-violet-600 bg-violet-50',
  pmschool: 'text-emerald-600 bg-emerald-50',
  technomanagers: 'text-orange-600 bg-orange-50',
  productschool: 'text-rose-600 bg-rose-50',
  aideep: 'text-indigo-600 bg-indigo-50',
}

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [channels, setChannels] = useState<Record<string, ChannelInfo>>({})
  const [loading, setLoading] = useState(true)
  const [activeVideo, setActiveVideo] = useState<Video | null>(null)
  const [channel, setChannel] = useState('all')

  useEffect(() => {
    fetch(`/api/videos?channel=${channel}`)
      .then(r => r.json())
      .then(d => { setVideos(d.videos); setChannels(d.channels); setLoading(false) })
  }, [channel])

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10 animate-fade-in">
        <p className="section-label mb-4">Watch & Learn</p>
        <h1 className="text-4xl md:text-5xl text-[var(--text-primary)] mb-3 leading-tight">
          Learn by <em className="italic-accent">watching.</em>
        </h1>
        <p className="text-[var(--text-secondary)]">
          Curated PM videos from Exponent, PM School, TechnoManagers, IBM Technology, and more.
        </p>
      </div>

      {/* Channel filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CHANNEL_FILTERS.map(f => (
          <button
            key={f.value + f.label}
            onClick={() => { setChannel(f.value); setLoading(true) }}
            className={cn(
              'text-xs px-3 py-1.5 rounded-full border transition-colors',
              channel === f.value
                ? 'bg-[var(--dark)] text-white border-[var(--dark)]'
                : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)]'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Embedded player */}
      {activeVideo && (
        <div className="mb-8 animate-fade-in">
          <div className="relative bg-black rounded-xl overflow-hidden aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.youtube_id}?autoplay=1&rel=0`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <div className="flex items-start justify-between mt-3 gap-4">
            <div>
              <h2 className="text-lg text-[var(--text-primary)] font-medium">{activeVideo.title}</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{activeVideo.description}</p>
            </div>
            <button
              onClick={() => setActiveVideo(null)}
              className="shrink-0 p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-video bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((video, i) => (
            <button
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className={cn(
                'card-hover text-left bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-hidden group animate-fade-in',
                activeVideo?.id === video.id && 'ring-2 ring-[var(--accent)]'
              )}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="relative aspect-video bg-stone-100 overflow-hidden">
                <img
                  src={video.thumbnail_url}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
                    <Play size={16} className="text-[var(--accent)] translate-x-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-3.5">
                <p className="text-sm font-medium text-[var(--text-primary)] leading-snug mb-2 line-clamp-2">
                  {video.title}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', CHANNEL_COLORS[video.channel] ?? 'text-stone-600 bg-stone-50')}>
                    {video.channel_title}
                  </span>
                  <span className="text-xs text-[var(--text-tertiary)]">{formatDate(video.published_at)}</span>
                </div>
                {video.tags && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {video.tags.slice(0,2).map(tag => (
                      <span key={tag} className="text-xs text-[var(--text-tertiary)] bg-[var(--bg)] px-2 py-0.5 rounded-full border border-[var(--border)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Channel links */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Object.entries(channels).map(([key, info]) => (
          <a
            key={key}
            href={info.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl hover:border-[var(--border-strong)] transition-colors group"
          >
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">{info.label}</p>
              <p className="text-xs text-[var(--text-tertiary)]">View full channel on YouTube</p>
            </div>
            <ExternalLink size={14} className="text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" />
          </a>
        ))}
      </div>
    </div>
  )
}
