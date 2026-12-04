'use client'

import { useClock } from '@/hooks/useClock'
import { useSystemSettings } from '@/context/SystemSettingsContext'
import { sounds } from '@/lib/sounds'

export default function StatusBar() {
  const { time, day } = useClock()
  const { soundEffects, setSoundEffects } = useSystemSettings()

  const handleToggleSound = () => {
    const next = !soundEffects
    setSoundEffects(next)
    if (next) sounds.playTap()
  }

  return (
    <div className="flex items-center justify-between gap-2 px-3.5 md:px-5 py-1.5 md:py-2.5 bg-[#0b0e14] border-b border-amber-500/15 flex-shrink-0 select-none">
      {/* Left: day + time + Jupyter session badge (badge on desktop >= md only) */}
      <div className="flex items-center gap-2 md:gap-3 min-w-0">
        <span className="text-[11px] md:text-xs font-semibold text-amber-300 font-mono tracking-tight whitespace-nowrap">
          {day} {time}
        </span>
        <span className="hidden md:inline-block text-[10px] font-mono font-medium text-amber-400/80 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded whitespace-nowrap">
          Jupyter 3690
        </span>
      </div>

      {/* Right: kernel indicators + mobile SFX toggle */}
      <div className="flex items-center gap-2 md:gap-3 text-amber-300 flex-shrink-0">
        <button
          type="button"
          onClick={handleToggleSound}
          className="md:hidden text-[10px] font-mono bg-amber-400/10 border border-amber-400/25 px-1.5 py-0.5 rounded text-amber-300 cursor-pointer"
          title={soundEffects ? 'Mute SFX' : 'Enable SFX'}
          aria-label={soundEffects ? 'Mute sound effects' : 'Enable sound effects'}
        >
          {soundEffects ? '🔊' : '🔇'}
        </button>
        <span className="hidden md:inline text-[10px] font-mono text-amber-400/60 whitespace-nowrap">
          Python 3.11 (ipykernel)
        </span>
        <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="text-[10px] font-mono text-emerald-400/90 font-semibold">Active</span>
        </div>
      </div>
    </div>
  )
}
