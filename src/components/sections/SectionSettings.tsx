'use client'

import { useSystemSettings, WALLPAPERS, WallpaperId } from '@/context/SystemSettingsContext'
import { sounds } from '@/lib/sounds'

export default function SectionSettings() {
  const {
    wallpaper,
    setWallpaper,
    darkMode,
    toggleDarkMode,
    soundEffects,
    setSoundEffects,
    deviceBrightness,
    setDeviceBrightness,
  } = useSystemSettings()

  const handleSelectWallpaper = (id: WallpaperId) => {
    sounds.playTap()
    setWallpaper(id)
  }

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
    <div className={`app-screen flex-1 overflow-y-auto p-6 md:p-8 space-y-6 ${darkMode ? 'bg-slate-900 text-white' : 'bg-white text-text-primary'}`}>
      <div className="flex justify-between items-center pb-2 border-b border-black/10">
        <div>
          <h2 className="text-base font-bold">Kiosk System Preferences</h2>
          <p className={`text-xs font-mono mt-0.5 ${darkMode ? 'text-slate-400' : 'text-text-muted'}`}>
            Personalize your browsing environment
          </p>
        </div>
        <span className="text-xl">⚙️</span>
      </div>

      {/* Wallpaper Themes */}
      <div className={`rounded-2xl p-5 border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-content-alt border-black/5'} space-y-3`}>
        <div className="flex justify-between items-center">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider">Canvas Wallpaper</p>
          <span className={`text-[11px] font-mono ${darkMode ? 'text-slate-400' : 'text-text-muted'}`}>Changes studio background</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              onClick={() => handleSelectWallpaper(wp.id)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-center transition-all icon-pressable ${
                wallpaper === wp.id
                  ? 'border-accent ring-2 ring-accent/30 shadow-sm scale-102 bg-black/5'
                  : 'border-transparent hover:border-black/10'
              }`}
            >
              <div
                className="w-10 h-10 rounded-full shadow-inner border-2 border-white/40 flex items-center justify-center text-xs"
                style={{ backgroundColor: wp.bg }}
              >
                {wallpaper === wp.id ? '✓' : ''}
              </div>
              <span className="text-[11px] font-medium leading-tight">{wp.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Screen Mode & Audio Switches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Dark Mode in Kiosk Display */}
        <div className={`rounded-2xl p-5 border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-content-alt border-black/5'} flex justify-between items-center`}>
          <div>
            <p className="text-xs font-semibold">Display Dark Mode</p>
            <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-text-muted'}`}>
              Switch inner apps to dark palette
            </p>
          </div>
          <button
            onClick={handleToggleDark}
            className={`w-12 h-6 rounded-full transition-colors p-0.5 flex items-center ${
              darkMode ? 'bg-accent justify-end' : 'bg-black/20 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-white shadow-md transform transition-transform" />
          </button>
        </div>

        {/* Audio FX Switch */}
        <div className={`rounded-2xl p-5 border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-content-alt border-black/5'} flex justify-between items-center`}>
          <div>
            <p className="text-xs font-semibold">Synthesized Sound FX</p>
            <p className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-text-muted'}`}>
              Subtle audio tactile feedback
            </p>
          </div>
          <button
            onClick={handleToggleSound}
            className={`w-12 h-6 rounded-full transition-colors p-0.5 flex items-center ${
              soundEffects ? 'bg-accent justify-end' : 'bg-black/20 justify-start'
            }`}
          >
            <div className="w-5 h-5 rounded-full bg-white shadow-md transform transition-transform" />
          </button>
        </div>
      </div>

      {/* Screen Brightness Slider */}
      <div className={`rounded-2xl p-5 border ${darkMode ? 'bg-slate-800/60 border-slate-700' : 'bg-content-alt border-black/5'} space-y-2`}>
        <div className="flex justify-between items-center text-xs">
          <span className="font-semibold">Screen Brightness</span>
          <span className="font-mono text-[11px]">{deviceBrightness}%</span>
        </div>
        <input
          type="range"
          min="60"
          max="100"
          value={deviceBrightness}
          onChange={(e) => setDeviceBrightness(Number(e.target.value))}
          className="w-full accent-accent h-2 bg-black/10 rounded-lg cursor-pointer"
        />
      </div>

      {/* System Information */}
      <div className={`text-center pt-2 text-[10px] font-mono ${darkMode ? 'text-slate-500' : 'text-text-muted'}`}>
        PORTFOLIO OS v2.4 · POWERED BY NEXT.JS 14 & TAILWIND · BUILT FOR OM PATIL
      </div>
    </div>
  )
}
