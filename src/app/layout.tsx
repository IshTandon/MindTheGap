import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Nav } from '@/components/layout/Nav'
import { BottomNav } from '@/components/layout/BottomNav'
import { InstallBanner } from '@/components/ui/InstallBanner'

export const metadata: Metadata = {
  title: 'Mind the Gap — PM Prep System',
  description: 'The practical prep system for aspiring Product Managers. Practice interviews, study frameworks, get AI feedback, and build PM intuition.',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Mind the Gap' },
  icons: {
    icon: [{ url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1816',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Nav />
        <main className="min-h-screen pb-20 md:pb-0">{children}</main>
        <BottomNav />
        <InstallBanner />
        <footer className="hidden md:block border-t border-[var(--border)] py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-start justify-between gap-8">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-7 h-7 bg-[var(--dark)] rounded-md flex items-center justify-center text-white text-xs font-bold">
                    M
                  </span>
                  <span className="text-base" style={{ fontFamily: 'DM Serif Display, serif' }}>
                    Mind the Gap
                  </span>
                </div>
                <p className="text-sm text-[var(--text-tertiary)] max-w-xs">
                  A practical prep system for aspiring Product Managers who want to close the gap.
                </p>
              </div>
              <div className="flex gap-12 text-sm">
                <div>
                  <p className="font-medium text-[var(--text-primary)] mb-3 uppercase text-xs tracking-wider">Practice</p>
                  <div className="flex flex-col gap-2 text-[var(--text-secondary)]">
                    <a href="/questions" className="hover:text-[var(--text-primary)] transition-colors">Questions</a>
                    <a href="/cases" className="hover:text-[var(--text-primary)] transition-colors">Cases</a>
                    <a href="/practice" className="hover:text-[var(--text-primary)] transition-colors">AI Practice</a>
                  </div>
                </div>
                <div>
                  <p className="font-medium text-[var(--text-primary)] mb-3 uppercase text-xs tracking-wider">Learn</p>
                  <div className="flex flex-col gap-2 text-[var(--text-secondary)]">
                    <a href="/learn" className="hover:text-[var(--text-primary)] transition-colors">Categories</a>
                    <a href="/blogs" className="hover:text-[var(--text-primary)] transition-colors">Blogs</a>
                    <a href="/videos" className="hover:text-[var(--text-primary)] transition-colors">Videos</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 pt-6 border-t border-[var(--border)] text-xs text-[var(--text-tertiary)]">
              © {new Date().getFullYear()} Mind the Gap · Built for aspiring PMs
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
