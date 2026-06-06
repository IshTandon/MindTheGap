import Link from 'next/link'
import { ArrowRight, Lightbulb, Target, BarChart3, TrendingUp, Users, Layers, Rocket, Bot, Search, Play } from 'lucide-react'

interface CategoryVideo {
  youtube_id: string
  title: string
  channel: string
  duration?: string
}

interface Category {
  slug: string
  title: string
  description: string
  icon: typeof Lightbulb
  count: number
  difficulty: string
  topics: string[]
  color: string
  videos: CategoryVideo[]
}

const CATEGORIES: Category[] = [
  {
    slug: 'product-sense',
    title: 'Product Sense',
    description: 'The core PM skill — identifying user problems and proposing thoughtful solutions. Practice improving real products.',
    icon: Lightbulb,
    count: 12,
    difficulty: 'Foundation',
    topics: ['User empathy', 'Problem identification', 'Solution design', 'Prioritization', 'Trade-offs'],
    color: 'border-l-orange-400',
    videos: [
      { youtube_id: 'rQ6sSSwBEJM', title: 'How to Answer Product Design Questions', channel: 'Exponent', duration: '18 min' },
      { youtube_id: 'f6vIQMJpBhk', title: 'PM Mock Interview: Improve YouTube', channel: 'Exponent', duration: '25 min' },
      { youtube_id: '6hHFjHfkpFo', title: 'Product Sense Interview — How to Structure Your Answer', channel: 'Product School', duration: '12 min' },
    ],
  },
  {
    slug: 'strategy',
    title: 'Product Strategy',
    description: 'Think like a strategist — market positioning, competitive analysis, go-to-market, and long-term product vision.',
    icon: Target,
    count: 10,
    difficulty: 'Advanced',
    topics: ['Market analysis', 'Competitive positioning', 'GTM strategy', 'Moats & defensibility', 'Pricing strategy'],
    color: 'border-l-blue-400',
    videos: [
      { youtube_id: 'oQP4gAIIyFo', title: 'Product Strategy — What Most PMs Get Wrong', channel: 'Lenny\'s Podcast', duration: '22 min' },
      { youtube_id: 'OfM3FhSHzGI', title: 'How to Build a Product Roadmap', channel: 'Product School', duration: '15 min' },
      { youtube_id: 'E3w0jG0bQCQ', title: 'Product Strategy Frameworks You Need to Know', channel: 'Exponent', duration: '14 min' },
    ],
  },
  {
    slug: 'metrics',
    title: 'Metrics & Analytics',
    description: 'Define success, measure impact, and diagnose problems with data. The quantitative side of product thinking.',
    icon: BarChart3,
    count: 8,
    difficulty: 'Intermediate',
    topics: ['North Star metrics', 'Experiment design', 'Funnel analysis', 'Diagnostic frameworks', 'Dashboard design'],
    color: 'border-l-green-400',
    videos: [
      { youtube_id: 'bR66c4FW1Mc', title: 'How to Answer Metrics Questions in PM Interviews', channel: 'Exponent', duration: '20 min' },
      { youtube_id: 'ClW4ub-256w', title: 'North Star Metrics — How to Pick the Right One', channel: 'Lenny\'s Podcast', duration: '18 min' },
      { youtube_id: 'XE85YRZDHWI', title: 'A/B Testing Explained for Product Managers', channel: 'Product School', duration: '11 min' },
    ],
  },
  {
    slug: 'estimation',
    title: 'Estimation & Sizing',
    description: 'Market sizing, back-of-envelope calculations, and structured estimation frameworks used in case interviews.',
    icon: TrendingUp,
    count: 8,
    difficulty: 'Foundation',
    topics: ['Top-down estimation', 'Bottom-up sizing', 'TAM/SAM/SOM', 'Sanity checks', 'Assumption framing'],
    color: 'border-l-purple-400',
    videos: [
      { youtube_id: 'ANh3kBzmMTQ', title: 'How to Answer Estimation Questions', channel: 'Exponent', duration: '16 min' },
      { youtube_id: '7_gU4OFt6so', title: 'Market Sizing: TAM, SAM, SOM Explained', channel: 'Product School', duration: '10 min' },
      { youtube_id: 'xb5MpAfAasA', title: 'Fermi Estimation — Practice Walkthrough', channel: 'PM School', duration: '14 min' },
    ],
  },
  {
    slug: 'behavioral',
    title: 'Behavioral & Leadership',
    description: 'Tell your story — influence, conflict resolution, decision-making under uncertainty, and stakeholder management.',
    icon: Users,
    count: 8,
    difficulty: 'All Levels',
    topics: ['STAR method', 'Conflict resolution', 'Influence without authority', 'Decision-making', 'Self-awareness'],
    color: 'border-l-rose-400',
    videos: [
      { youtube_id: '2jSiAaPKz4E', title: 'Behavioral Interview — STAR Method Breakdown', channel: 'Exponent', duration: '12 min' },
      { youtube_id: 'F7ny_btHziw', title: 'How to Influence Without Authority as a PM', channel: 'Product School', duration: '18 min' },
      { youtube_id: 'yGBBbSPXGFk', title: 'How to Crack PM Interviews at Top Companies', channel: 'PM School', duration: '20 min' },
    ],
  },
  {
    slug: 'design',
    title: 'Product Design',
    description: 'Design user experiences from scratch — onboarding flows, feature design, accessibility, and interaction patterns.',
    icon: Layers,
    count: 6,
    difficulty: 'Intermediate',
    topics: ['UX flows', 'Feature design', 'Accessibility', 'Information architecture', 'Design tradeoffs'],
    color: 'border-l-amber-400',
    videos: [
      { youtube_id: 'rQ6sSSwBEJM', title: 'How to Answer Product Design Questions', channel: 'Exponent', duration: '18 min' },
      { youtube_id: 'GE8BFoRrQQk', title: 'How to Write a PRD (Product Requirements Doc)', channel: 'PM School', duration: '15 min' },
      { youtube_id: 'se04XRPaPT0', title: 'UX Design Fundamentals for Product Managers', channel: 'Product School', duration: '22 min' },
    ],
  },
  {
    slug: 'growth',
    title: 'Growth & Experimentation',
    description: 'Acquire users, reduce churn, optimize funnels, and design growth loops. The engine that drives product-led growth.',
    icon: Rocket,
    count: 6,
    difficulty: 'Advanced',
    topics: ['Referral systems', 'Funnel optimization', 'Churn reduction', 'A/B testing', 'International expansion'],
    color: 'border-l-emerald-400',
    videos: [
      { youtube_id: 'tW2k2S8PJGE', title: 'Growth Loops — How the Best Products Grow', channel: 'Lenny\'s Podcast', duration: '28 min' },
      { youtube_id: '4xF9v5D2Ixk', title: 'Product-Led Growth Explained', channel: 'Product School', duration: '16 min' },
      { youtube_id: 'XE85YRZDHWI', title: 'How to Design and Run A/B Tests', channel: 'Exponent', duration: '14 min' },
    ],
  },
  {
    slug: 'ai-ml',
    title: 'AI & ML for PMs',
    description: 'Navigate the AI product landscape — when to use AI, how to design AI UX, metrics for ML systems, and responsible AI.',
    icon: Bot,
    count: 4,
    difficulty: 'Advanced',
    topics: ['AI evaluation frameworks', 'AI UX design', 'ML metrics', 'Content moderation', 'Responsible AI'],
    color: 'border-l-cyan-400',
    videos: [
      { youtube_id: 'zjkBMFhNj_g', title: 'Intro to Large Language Models', channel: 'Andrej Karpathy', duration: '60 min' },
      { youtube_id: 'N6qBq1VHLKU', title: 'AI for Product Managers: What You Must Know', channel: 'TechnoManagers', duration: '22 min' },
      { youtube_id: 'mJeNghZXtMo', title: 'AI in 5 Minutes', channel: 'IBM Technology', duration: '5 min' },
      { youtube_id: 'wjZofJX0v4M', title: 'But what is a GPT? Visual intro to Transformers', channel: '3Blue1Brown', duration: '27 min' },
    ],
  },
  {
    slug: 'technical',
    title: 'Technical PM',
    description: 'Bridge engineering and product — system design basics, API thinking, technical trade-offs, and production operations.',
    icon: Search,
    count: 6,
    difficulty: 'Intermediate',
    topics: ['Feature flags', 'API design', 'System migrations', 'Build vs. buy', 'Production incidents'],
    color: 'border-l-indigo-400',
    videos: [
      { youtube_id: 'C_78DM8fG6E', title: 'What is RAG (Retrieval Augmented Generation)?', channel: 'IBM Technology', duration: '8 min' },
      { youtube_id: 'GE8BFoRrQQk', title: 'How to Write Technical Specs as a PM', channel: 'PM School', duration: '15 min' },
      { youtube_id: 'kCc8FmEb1nY', title: "Let's Build GPT from Scratch (for context)", channel: 'Andrej Karpathy', duration: '120 min' },
    ],
  },
]

const STATS = [
  { value: '60+', label: 'Questions' },
  { value: '9', label: 'Categories' },
  { value: '27+', label: 'Curated Videos' },
  { value: 'AI', label: 'Scored Practice' },
]

export default function LearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
      {/* Header */}
      <div className="max-w-2xl mb-16 animate-fade-in">
        <p className="section-label mb-4">Learning paths</p>
        <h1 className="text-4xl md:text-6xl text-[var(--text-primary)] leading-tight mb-4">
          Nine dimensions of{' '}
          <em className="italic-accent">PM mastery.</em>
        </h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
          Each category builds a different muscle. Questions, model answers, and curated video lessons from the best PM educators on YouTube.
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {STATS.map(({ value, label }) => (
          <div key={label} className="p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl text-center">
            <p className="text-2xl md:text-3xl font-medium text-[var(--text-primary)]" style={{ fontFamily: 'DM Serif Display, serif' }}>{value}</p>
            <p className="text-xs text-[var(--text-tertiary)] uppercase tracking-wider mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Categories with Videos */}
      <div className="flex flex-col gap-6">
        {CATEGORIES.map(({ slug, title, description, icon: Icon, count, difficulty, topics, color, videos }, i) => (
          <div
            key={slug}
            className={`bg-[var(--surface)] border border-[var(--border)] rounded-xl border-l-4 ${color} animate-fade-in overflow-hidden`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {/* Category Header */}
            <Link
              href={`/questions?category=${slug}`}
              className="card-hover group block p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)]">
                      <Icon size={18} className="text-[var(--text-secondary)]" />
                    </div>
                    <h3 className="text-lg text-[var(--text-primary)]" style={{ fontFamily: 'DM Serif Display, serif' }}>{title}</h3>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 max-w-xl">{description}</p>
                  <div className="flex flex-wrap gap-2">
                    {topics.map(topic => (
                      <span key={topic} className="text-xs px-2.5 py-1 bg-[var(--surface-alt)] border border-[var(--border)] rounded-full text-[var(--text-tertiary)]">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 md:flex-col md:items-end md:text-right shrink-0">
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{count} questions</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{difficulty}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-colors">
                    Practice <ArrowRight size={11} />
                  </div>
                </div>
              </div>
            </Link>

            {/* Videos Section */}
            <div className="border-t border-[var(--border)] px-6 md:px-8 py-5 bg-[var(--surface-alt)]/50">
              <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Play size={11} /> Recommended videos
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {videos.map((video) => (
                  <a
                    key={video.youtube_id}
                    href={`https://www.youtube.com/watch?v=${video.youtube_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/video flex gap-3 p-3 bg-[var(--surface)] border border-[var(--border)] rounded-lg hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="relative w-24 h-14 shrink-0 rounded-md overflow-hidden bg-stone-100">
                      <img
                        src={`https://img.youtube.com/vi/${video.youtube_id}/mqdefault.jpg`}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity">
                        <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center">
                          <Play size={10} className="text-[var(--accent)] translate-x-[1px]" />
                        </div>
                      </div>
                      {video.duration && (
                        <span className="absolute bottom-1 right-1 text-[9px] px-1 py-0.5 bg-black/75 text-white rounded">
                          {video.duration}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[var(--text-primary)] leading-snug line-clamp-2 group-hover/video:text-[var(--accent)] transition-colors">
                        {video.title}
                      </p>
                      <p className="text-[10px] text-[var(--text-tertiary)] mt-1">{video.channel}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 p-8 md:p-12 bg-[var(--dark)] rounded-xl text-center">
        <h3 className="text-2xl md:text-3xl text-white mb-3" style={{ fontFamily: 'DM Serif Display, serif' }}>
          Ready to practice?
        </h3>
        <p className="text-sm text-white/60 mb-6 max-w-md mx-auto">
          Pick any category and start with the first question. Get AI-scored feedback on your answers.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/practice"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white text-sm font-medium rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
          >
            Try AI Practice <ArrowRight size={15} />
          </Link>
          <Link
            href="/questions"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white/80 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors"
          >
            Browse all questions
          </Link>
        </div>
      </div>
    </div>
  )
}
