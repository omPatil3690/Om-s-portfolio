'use client'

import { useState, useEffect } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import { sounds } from '@/lib/sounds'
import { SystemSettingsProvider, useSystemSettings } from '@/context/SystemSettingsContext'

// ─── Inner Kiosk Controller ───────────────────────────────────────────────────
function KioskTablet() {
  const [openApp, setOpenApp] = useState<string | null>(null)
  const { currentWallpaper, soundEffects, setSoundEffects, deviceBrightness, darkMode } = useSystemSettings()

  const handleOpenApp = (sectionId: string) => {
    if (soundEffects) sounds.playOpen()
    setOpenApp(sectionId)
  }

  const handleCloseApp = () => {
    if (soundEffects) sounds.playBack()
    setOpenApp(null)
  }

  const handleToggleSound = () => {
    const next = !soundEffects
    setSoundEffects(next)
    if (next) sounds.playTap()
  }

  // Keyboard navigation support: 'Escape' or 'Backspace' closes active app
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || (e.key === 'Backspace' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName))) {
        if (openApp) {
          handleCloseApp()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [openApp, soundEffects])

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden select-none p-4 md:p-8 transition-colors duration-500 ease-in-out"
      style={{
        backgroundColor: currentWallpaper.bg,
      }}
    >
      {/* Top Left Branding Logo */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 flex items-center gap-2">
        <div className="border border-black/80 px-2 py-1 rounded bg-white/20 backdrop-blur-sm text-[11px] font-mono font-bold tracking-tighter text-black/80 shadow-sm">
          OM / 3690
        </div>
      </div>

      {/* Right side W. Nominee badge */}
      <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white px-2 py-3 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-20 shadow-lg">
        IIIT NAGPUR · CSE-AIML
      </div>

      {/* Entire Tablet + Stand Assembly */}
      <div className="relative flex flex-col items-center">
        {/* Tablet Housing + Bezel + Right Side Card Reader */}
        <div className="relative flex items-center">
          {/* Main Tablet Body */}
          <div
            className="relative overflow-hidden flex flex-col"
            style={{
              width: 'min(980px, 88vw)',
              height: 'min(640px, 80vh)',
              backgroundColor: '#181818',
              borderRadius: '20px',
              padding: '18px 22px',
              boxShadow: `
                0 25px 60px -15px rgba(0, 0, 0, 0.6),
                0 0 0 1px rgba(255, 255, 255, 0.08),
                inset 0 1px 1px rgba(255, 255, 255, 0.15)
              `,
            }}
          >
            {/* Screen Inner Display with Brightness & Dark Mode adjustment */}
            <div
              className={`relative w-full h-full flex flex-col overflow-hidden transition-all duration-300 ${
                darkMode ? 'bg-slate-900 text-white' : 'bg-[#ffffff] text-text-primary'
              }`}
              style={{
                borderRadius: '8px',
                boxShadow: 'inset 0 0 8px rgba(0, 0, 0, 0.25)',
                filter: `brightness(${deviceBrightness}%)`,
              }}
            >
              {!openApp ? (
                <div className="flex flex-col h-full animate-fade-in">
                  <StatusBar />
                  <HomeScreen onOpenApp={handleOpenApp} />
                  <NavBar />
                </div>
              ) : (
                <AppScreen sectionId={openApp} onClose={handleCloseApp} />
              )}
            </div>
          </div>

          {/* Magnetic Card Reader / Side Dongle */}
          <div
            className="hidden sm:flex flex-col justify-center -ml-1 z-10"
            style={{
              width: '26px',
              height: '110px',
              backgroundColor: '#141414',
              borderRadius: '0 8px 8px 0',
              boxShadow: '4px 6px 16px rgba(0,0,0,0.4)',
              borderLeft: '2px solid #000000',
            }}
          >
            <div className="w-1.5 h-16 bg-[#0a0a0a] rounded-r-sm mx-auto shadow-inner" />
          </div>
        </div>

        {/* Tablet Stand / Monitor Neck */}
        <div
          className="relative -mt-2 z-[-1]"
          style={{
            width: '140px',
            height: '65px',
            background: 'linear-gradient(to bottom, #111111 0%, #1e1e1e 60%, #141414 100%)',
            clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
            boxShadow: '0 15px 25px rgba(0,0,0,0.5)',
          }}
        />
      </div>

      {/* Interactive Speaker Toggle in bottom right */}
      <button
        onClick={handleToggleSound}
        className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex items-center gap-1.5 bg-black/10 hover:bg-black/20 text-black/80 px-2.5 py-1.5 rounded-full transition-all text-xs font-mono font-medium backdrop-blur-sm cursor-pointer"
        title={soundEffects ? 'Sound is on (Click to mute)' : 'Sound is muted (Click to unmute)'}
      >
        <span>{soundEffects ? '🔊' : '🔇'}</span>
        <span className="hidden sm:inline text-[10px] uppercase tracking-wider">{soundEffects ? 'SFX ON' : 'MUTED'}</span>
      </button>

      {/* Keyboard Shortcut Hint for Desktop Users */}
      <div className="hidden md:flex absolute bottom-4 left-6 text-[10px] font-mono text-black/40 items-center gap-1">
        <kbd className="px-1.5 py-0.5 bg-black/10 rounded text-black/60 font-semibold text-[9px]">ESC</kbd>
        <span>to exit app</span>
      </div>
    </div>
  )
}

// ─── Export with Settings Context Provider ───────────────────────────────────
export default function DeviceFrame() {
  return (
    <SystemSettingsProvider>
      <KioskTablet />
    </SystemSettingsProvider>
  )
}
