'use client'

import { useSystemSettings } from '@/context/SystemSettingsContext'
import { sounds } from '@/lib/sounds'

export default function SectionSettings() {
  const {
    darkMode,
    toggleDarkMode,
    soundEffects,
    setSoundEffects,
    deviceBrightness,
    setDeviceBrightness,
  } = useSystemSettings()

  const handleToggleSound = () => {
    const newState = !soundEffects
    setSoundEffects(newState)
    sounds.playTap()
  }

  const handleToggleDark = () => {
    sounds.playTap()
    toggleDarkMode()
  }

  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 text-slate-200">
      <div className="flex justify-between items-center pb-3 border-b border-amber-500/20">
        <div>
          <h2 className="text-lg font-bold font-mono text-amber-200">In [11]: System Preferences</h2>
          <p className="text-xs font-mono text-amber-400/60 mt-0.5">
            Configure workstation display, audio feedback & kernel runtime
          </p>
        </div>
        <span className="text-2xl p-2 rounded-xl bg-amber-400/10 border border-amber-400/20">⚙️</span>
      </div>

      {/* Screen Mode & Audio Switches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Dark Mode in Kiosk Display */}
        <div className="bg-[#131722]/80 rounded-2xl p-5 border border-amber-500/20 flex justify-between items-center shadow-md">
          <div>
            <p className="text-sm font-semibold font-mono text-amber-200">Display Dark Mode</p>
            <p className="text-xs text-slate-400 mt-0.5">
              Switch inner apps to dark slate palette
            </p>
          </div>
          <button
            onClick={handleToggleDark}
            className={`w-13 h-7 rounded-full transition-colors p-0.5 flex items-center cursor-pointer border ${
              darkMode ? 'bg-amber-500 border-amber-400 justify-end' : 'bg-black/40 border-white/10 justify-start'
            }`}
          >
            <div className="w-6 h-6 rounded-full bg-white shadow-md transform transition-transform" />
          </button>
        </div>

        {/* Audio FX Switch */}
        <div className="bg-[#131722]/80 rounded-2xl p-5 border border-amber-500/20 flex justify-between items-center shadow-md">
          <div>
            <p className="text-sm font-semibold font-mono text-amber-200">Synthesized Sound FX</p>
            <p className="text-xs text-slate-400 mt-0.5">
              Tactile audio feedback for taps & app launches
            </p>
          </div>
          <button
            onClick={handleToggleSound}
            className={`w-13 h-7 rounded-full transition-colors p-0.5 flex items-center cursor-pointer border ${
              soundEffects ? 'bg-amber-500 border-amber-400 justify-end' : 'bg-black/40 border-white/10 justify-start'
            }`}
          >
            <div className="w-6 h-6 rounded-full bg-white shadow-md transform transition-transform" />
          </button>
        </div>
      </div>

      {/* Screen Brightness Slider */}
      <div className="bg-[#131722]/80 rounded-2xl p-5 border border-amber-500/20 space-y-3 shadow-md">
        <div className="flex justify-between items-center text-xs">
          <span className="font-semibold font-mono text-amber-200 text-sm">Screen Brightness</span>
          <span className="font-mono text-amber-400 text-xs bg-amber-400/10 border border-amber-400/30 px-2 py-0.5 rounded">
            {deviceBrightness}%
          </span>
        </div>
        <input
          type="range"
          min="60"
          max="100"
          value={deviceBrightness}
          onChange={(e) => setDeviceBrightness(Number(e.target.value))}
          className="w-full accent-amber-400 h-2 bg-black/40 rounded-lg cursor-pointer"
        />
        <p className="text-[11px] text-slate-400 font-mono">
          Adjust monitor backlight level against the deep space environment.
        </p>
      </div>

      {/* Deep Space Workstation Diagnostics */}
      <div className="bg-[#131722]/60 rounded-2xl p-5 border border-amber-500/15 space-y-3">
        <h3 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Orbital Workstation Diagnostics</span>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3 text-xs font-mono">
          <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 block">Orbit Altitude</span>
            <span className="text-amber-200 font-semibold">408 km (LEO)</span>
          </div>
          <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 block">Telemetry</span>
            <span className="text-emerald-400 font-semibold">ISRO Ground Sync</span>
          </div>
          <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 block">Kernel Status</span>
            <span className="text-amber-200 font-semibold">Python 3.11</span>
          </div>
          <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 block">Academic Standing</span>
            <span className="text-amber-200 font-semibold">9.35 CGPA</span>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="text-center pt-2 text-[10px] font-mono text-amber-400/50">
        PORTFOLIO OS v3.69 · JUPYTER GOLD RUNTIME · POWERED BY NEXT.JS 14 & TAILWIND · OM PATIL
      </div>
    </div>
  )
}
