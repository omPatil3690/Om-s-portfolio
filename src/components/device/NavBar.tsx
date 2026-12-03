'use client'

interface NavBarProps {
  onBack?: () => void
  showBackButton?: boolean
}

export default function NavBar({ onBack, showBackButton = false }: NavBarProps) {
  return (
    <div className="hidden md:flex items-center justify-around px-8 py-2.5 bg-[#0b0e14] border-t border-amber-500/15 flex-shrink-0 select-none">
      {/* Back arrow with gold hover accent */}
      <button
        onClick={onBack}
        className={`p-2 rounded-xl transition-all duration-150 flex items-center gap-1.5 ${
          showBackButton
            ? 'text-amber-300 hover:text-amber-100 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 cursor-pointer shadow-sm'
            : 'text-amber-500/30 cursor-default'
        }`}
        aria-label="Go back"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        {showBackButton && <span className="text-[10px] font-mono font-semibold uppercase pr-1">Return</span>}
      </button>

      {/* Home / Kernel Reset Circle */}
      <button
        onClick={() => onBack && onBack()}
        className="w-7 h-7 rounded-full border-2 border-amber-400/60 hover:border-amber-300 bg-amber-400/10 hover:bg-amber-400/20 transition-all flex items-center justify-center text-xs shadow-[0_0_10px_rgba(234,179,8,0.2)]"
        aria-label="Home"
        title="Return to Home Grid"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
      </button>

      {/* Status Cell Indicator */}
      <div className="text-[10px] font-mono text-amber-400/40 select-none">
        OUT [OK]
      </div>
    </div>
  )
}
