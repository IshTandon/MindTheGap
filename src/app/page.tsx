import Link from 'next/link'
import { ArrowRight, Brain, FileText, Sparkles, BookOpen, Play, Target, TrendingUp, Users, Lightbulb, BarChart3, Layers } from 'lucide-react'

const CATEGORIES = [
  { slug: 'product-sense', label: 'Product Sense', icon: Lightbulb, count: 12, color: 'bg-orange-50 text-orange-700 border-orange-200' },
  { slug: 'strategy', label: 'Strategy', icon: Target, count: 10, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { slug: 'metrics', label: 'Metrics & Analytics', icon: BarChart3, count: 8, color: 'bg-green-50 text-green-700 border-green-200' },
  { slug: 'estimation', label: 'Estimation', icon: TrendingUp, count: 8, color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { slug: 'behavioral', label: 'Behavioral', icon: Users, count: 8, color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { slug: 'design', label: 'Product Design', icon: Layers, count: 6, color: 'bg-amber-50 text-amber-700 border-amber-200' },
]

const FEATURES = [
  { href: '/practice', icon: Sparkles, label: 'AI Practice', desc: 'Write answers, get scored across 5 dimensions by AI' },
  { href: '/questions', icon: Brain, label: 'Question Bank', desc: '60+ curated questions with model answers' },
  { href: '/cases', icon: FileText, label: 'Case Studies', desc: 'Structured cases with frameworks and solutions' },
  { href: '/blogs', icon: BookOpen, label: 'Read & Learn', desc: 'Top PM articles from industry leaders' },
  { href: '/videos', icon: Play, label: 'Watch & Learn', desc: 'Curated video content for aspiring PMs' },
]

const MARQUEE_ITEMS = [
  '60+ Questions',
  'AI-Scored Practice',
  '12 Categories',
  'Case Studies',
  'Free to Start',
  'Product Sense',
  'Estimation Drills',
  'Strategy Frameworks',
  'Behavioral Prep',
  'Metrics Deep-Dives',
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-20 md:pt-32 pb-16 md:pb-24">
        <div className="max-w-3xl animate-fade-in">
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="text-xs px-3 py-1 border border-[var(--border)] rounded-full text-[var(--text-tertiary)] font-medium">
              Free to start
            </span>
            <span className="text-xs px-3 py-1 border border-[var(--border)] rounded-full text-[var(--text-tertiary)] font-medium">
              60+ questions
            </span>
            <span className="text-xs px-3 py-1 border border-[var(--border)] rounded-full text-[var(--text-tertiary)] font-medium">
              AI-powered feedback
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl text-[var(--text-primary)] mb-6 leading-[1.05]">
            Close the gap between{' '}
            <em className="italic-accent">where you are</em>{' '}
            and where you want to be.
          </h1>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-10 max-w-xl">
            A practical prep system for aspiring Product Managers. Practice real interview questions, study frameworks, get AI feedback, and build PM intuition.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/questions"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--dark)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Start practicing <ArrowRight size={15} />
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-strong)] text-[var(--text-secondary)] text-sm font-medium rounded-lg hover:bg-[var(--surface)] transition-colors"
            >
              Explore categories
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-[var(--border)] bg-[var(--dark)] py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-6 whitespace-nowrap w-max">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-3 text-sm text-white/70 uppercase tracking-wider font-medium">
              <span className="text-[var(--accent)]">✦</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 md:py-28">
        <div className="mb-12 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <p className="section-label mb-4">What you&apos;ll practice</p>
          <h2 className="text-4xl md:text-5xl text-[var(--text-primary)] leading-tight">
            Six dimensions of{' '}
            <em className="italic-accent">PM thinking.</em>
          </h2>
          <p className="text-[var(--text-secondary)] mt-4 max-w-lg">
            Every question maps to a core PM competency. Build strength across all of them.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map(({ slug, label, icon: Icon, count, color }, i) => (
            <Link
              key={slug}
              href={`/questions?category=${slug}`}
              className="card-hover group p-6 bg-[var(--surface)] border border-[var(--border)] rounded-xl animate-fade-in"
              style={{ animationDelay: `${(i + 2) * 80}ms` }}
            >
              <div className={`inline-flex p-2.5 rounded-lg border ${color} mb-4`}>
                <Icon size={18} />
              </div>
              <h3 className="text-lg text-[var(--text-primary)] mb-1.5" style={{ fontFamily: 'DM Serif Display, serif' }}>{label}</h3>
              <p className="text-sm text-[var(--text-tertiary)]">{count} questions</p>
              <div className="flex items-center gap-1 text-xs text-[var(--text-tertiary)] mt-4 group-hover:text-[var(--accent)] transition-colors">
                Practice now <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20 md:pb-28">
        {/* Progress/Stats Banner */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-xl">
            <p className="text-xs uppercase tracking-wider text-[var(--text-tertiary)] font-medium mb-3">Your Progress</p>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-medium text-[var(--text-primary)]" style={{ fontFamily: 'DM Serif Display, serif' }}>0</span>
              <span className="text-sm text-[var(--text-tertiary)] mb-1">/ 60+ questions practiced</span>
            </div>
            <div className="w-full h-2 bg-[var(--surface-alt)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--accent)] rounded-full transition-all" style={{ width: '0%' }} />
            </div>
            <p className="text-xs text-[var(--text-tertiary)] mt-2">Sign in to track your progress</p>
          </div>
          <div className="p-6 bg-[var(--dark)] rounded-xl text-white">
            <p className="text-xs uppercase tracking-wider text-white/50 font-medium mb-3">Daily Streak</p>
            <div className="flex items-end gap-3 mb-4">
              <span className="text-4xl font-medium" style={{ fontFamily: 'DM Serif Display, serif' }}>0</span>
              <span className="text-sm text-white/50 mb-1">days</span>
            </div>
            <div className="flex gap-1.5">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-[10px] text-white/30">{['M','T','W','T','F','S','S'][i]}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/40 mt-3">Practice daily to build your streak</p>
          </div>
        </div>

        <div className="mb-12 animate-fade-in">
          <p className="section-label mb-4">Everything you need</p>
          <h2 className="text-4xl md:text-5xl text-[var(--text-primary)] leading-tight">
            One place to <em className="italic-accent">prepare.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ href, icon: Icon, label, desc }, i) => (
            <Link
              key={href}
              href={href}
              className="card-hover group p-6 bg-[var(--surface)] border border-[var(--border)] rounded-xl flex flex-col gap-4 animate-fade-in"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="p-2.5 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)] w-fit">
                <Icon size={18} className="text-[var(--text-secondary)]" />
              </div>
              <div>
                <h3 className="text-base font-medium text-[var(--text-primary)] mb-1">{label}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{desc}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)] mt-auto group-hover:text-[var(--accent)] transition-colors">
                Explore <ArrowRight size={11} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-4 pb-20 md:pb-28">
        <div className="bg-[var(--dark)] rounded-2xl p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-5xl text-white leading-tight mb-4" style={{ fontFamily: 'DM Serif Display, serif' }}>
            Stop reading about PM.<br />
            <em className="italic text-[var(--accent)]">Start practicing it.</em>
          </h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto">
            60+ real questions. AI-scored practice. Frameworks that stick. Free to start.
          </p>
          <Link
            href="/questions"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white text-sm font-medium rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
          >
            Start practicing now <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  )
}
