'use client'

import { useClock } from '@/hooks/useClock'

export default function StatusBar() {
  const { time, day } = useClock()

  return (
    <div className="flex items-center justify-between px-5 py-2.5 bg-[#0b0e14] border-b border-amber-500/15 flex-shrink-0 select-none">
      {/* Left: day + time + Jupyter session badge */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-amber-300 font-mono tracking-tight">
          {day} {time}
        </span>
        <span className="hidden sm:inline-block text-[10px] font-mono font-medium text-amber-400/80 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded">
          Jupyter 3690
        </span>
      </div>

      {/* Right: kernel indicators */}
      <div className="flex items-center gap-3 text-amber-300">
        <span className="hidden sm:inline text-[10px] font-mono text-amber-400/60">Python 3.11 (ipykernel)</span>
        <div className="flex items-center gap-1.5 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="text-[10px] font-mono text-emerald-400/90 font-semibold">Active</span>
        </div>
      </div>
    </div>
  )
}
