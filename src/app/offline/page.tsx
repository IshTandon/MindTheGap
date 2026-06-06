export default function OfflinePage() {
  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center px-4">
      <div className="text-center max-w-sm animate-fade-in">
        <p className="text-5xl mb-6">📶</p>
        <h1 className="text-3xl text-[var(--text-primary)] mb-3">You're offline</h1>
        <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
          No connection right now. Previously browsed questions and cases are still available — head back and keep prepping.
        </p>
        <a
          href="/questions"
          className="inline-block px-5 py-2.5 bg-[var(--accent)] text-white text-sm rounded-md hover:opacity-80 transition-opacity"
        >
          Browse cached content
        </a>
      </div>
    </div>
  )
}
