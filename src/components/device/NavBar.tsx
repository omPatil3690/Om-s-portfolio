'use client'

// ── Bottom Nav Bar (Android-style) ───────────────────────────────────────────
interface NavBarProps {
  onBack?: () => void
  showBackButton?: boolean
}

export default function NavBar({ onBack, showBackButton = false }: NavBarProps) {
  return (
    <div className="flex items-center justify-around px-8 py-3 bg-white/90 status-bar-blur border-t border-black/5 flex-shrink-0 select-none">
      {/* Back arrow */}
      <button
        onClick={onBack}
        className={`p-2 rounded-full transition-all duration-150 ${
          showBackButton
            ? 'text-text-primary hover:bg-black/5 active:bg-black/10 cursor-pointer'
            : 'text-text-muted cursor-default'
        }`}
        aria-label="Go back"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Home circle */}
      <button
        onClick={() => onBack && onBack()}
        className="w-6 h-6 rounded-full border-2 border-text-secondary hover:border-text-primary transition-colors duration-150"
        aria-label="Go home"
      />

      {/* Recents (placeholder, non-functional) */}
      <div className="w-5 h-4 rounded-sm border-2 border-text-muted opacity-40" aria-hidden="true" />
    </div>
  )
}
