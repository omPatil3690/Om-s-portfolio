'use client'

import { useClock } from '@/hooks/useClock'

// ── Wifi icon ────────────────────────────────────────────────────────────────
function WifiIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1.5 8.5a15 15 0 0 1 21 0M5 12a11 11 0 0 1 14 0M8.5 15.5a7 7 0 0 1 7 0M12 19h.01" 
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

// ── Battery icon ─────────────────────────────────────────────────────────────
function BatteryIcon() {
  return (
    <svg width="20" height="12" viewBox="0 0 24 12" fill="none">
      <rect x="1" y="1" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="2.5" y="2.5" width="13" height="7" rx="1" fill="currentColor"/>
      <path d="M20 4v4a2 2 0 0 0 0-4z" fill="currentColor"/>
    </svg>
  )
}

// ── Status Bar ───────────────────────────────────────────────────────────────
export default function StatusBar() {
  const { time, day } = useClock()

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white/90 status-bar-blur border-b border-black/5 flex-shrink-0 select-none">
      {/* Left: day + time */}
      <span className="text-xs font-medium text-text-primary font-mono tracking-tight">
        {day} {time}
      </span>

      {/* Right: icons */}
      <div className="flex items-center gap-2 text-text-primary">
        <WifiIcon />
        <BatteryIcon />
      </div>
    </div>
  )
}
