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
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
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

  const handleToggleFullscreen = () => {
    if (soundEffects) sounds.playTap()
    setIsFullscreen((prev) => !prev)
  }

  // Keyboard navigation: Escape or Backspace closes active app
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
      className="fixed inset-0 flex items-center justify-center overflow-hidden select-none p-2 sm:p-4 md:p-6 transition-colors duration-500 ease-in-out"
      style={{
        backgroundColor: currentWallpaper.bg,
      }}
    >
      {/* Top Left Branding Logo */}
      {!isFullscreen && (
        <div className="absolute top-3 left-3 sm:top-5 sm:left-6 z-40 flex items-center gap-2">
          <div className="border border-black/80 px-2 py-1 rounded bg-white/40 backdrop-blur-md text-[11px] font-mono font-bold tracking-tighter text-black/90 shadow-sm">
            OM / 3690
          </div>
        </div>
      )}

      {/* Right side W. Nominee badge */}
      {!isFullscreen && (
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white px-2 py-3 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-40 shadow-lg">
          IIIT NAGPUR · CSE-AIML
        </div>
      )}

      {/* Entire Tablet + Stand Assembly */}
      <div className={`relative flex flex-col items-center transition-all duration-300 ${isFullscreen ? 'w-full h-full' : 'pb-6'}`}>
        {/* Tablet Housing + Bezel + Right Side Card Reader */}
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Tablet Body */}
          <div
            className={`relative overflow-hidden flex flex-col transition-all duration-300 ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[16px] sm:rounded-[22px] p-2.5 sm:p-3.5 md:p-[16px] bg-[#141414]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : undefined,
              height: isFullscreen ? '100vh' : undefined,
              maxWidth: isFullscreen ? '100vw' : 'min(980px, 94vw)',
              maxHeight: isFullscreen ? '100vh' : 'min(620px, 80vh)',
              boxShadow: isFullscreen
                ? 'none'
                : `
                0 25px 60px -15px rgba(0, 0, 0, 0.65),
                0 0 0 1px rgba(255, 255, 255, 0.1),
                inset 0 1px 1px rgba(255, 255, 255, 0.15)
              `,
            }}
          >
            {/* Screen Inner Display */}
            <div
              className={`relative w-full h-full flex flex-col overflow-hidden transition-all duration-300 ${
                isFullscreen ? 'rounded-none' : 'rounded-[6px] sm:rounded-[8px]'
              } ${darkMode ? 'bg-slate-900 text-white' : 'bg-[#ffffff] text-text-primary'}`}
              style={{
                boxShadow: isFullscreen ? 'none' : 'inset 0 0 8px rgba(0, 0, 0, 0.25)',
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

          {/* Magnetic Card Reader / Side Dongle (hidden in fullscreen) */}
          {!isFullscreen && (
            <div
              className="hidden sm:flex flex-col justify-center -ml-1 z-10"
              style={{
                width: '26px',
                height: '110px',
                backgroundColor: '#111111',
                borderRadius: '0 8px 8px 0',
                boxShadow: '4px 6px 16px rgba(0,0,0,0.4)',
                borderLeft: '2px solid #000000',
              }}
            >
              <div className="w-1.5 h-16 bg-[#000000] rounded-r-sm mx-auto shadow-inner" />
            </div>
          )}
        </div>

        {/* Tablet Stand / Monitor Neck (hidden in fullscreen) */}
        {!isFullscreen && (
          <div
            className="hidden sm:block relative -mt-1 z-[-1]"
            style={{
              width: '130px',
              height: '50px',
              background: 'linear-gradient(to bottom, #111111 0%, #1a1a1a 70%, #111111 100%)',
              clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)',
              boxShadow: '0 12px 20px rgba(0,0,0,0.5)',
            }}
          />
        )}
      </div>

      {/* Prominent High-Contrast Control Bar (Fixed Bottom Right, Always Visible) */}
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-6 flex items-center gap-2 z-50">
        {/* Fullscreen Kiosk View Toggle */}
        <button
          onClick={handleToggleFullscreen}
          className="flex items-center gap-1.5 bg-black/75 hover:bg-black text-white px-3 py-2 rounded-full transition-all text-xs font-mono font-medium shadow-lg backdrop-blur-md cursor-pointer border border-white/20 active:scale-95"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Device View'}
          aria-label="Toggle full screen"
        >
          <span className="text-sm">{isFullscreen ? '🗗' : '⛶'}</span>
          <span className="text-[10px] font-semibold tracking-wider">
            {isFullscreen ? 'STAND VIEW' : 'EXPAND'}
          </span>
        </button>

        {/* Audio Toggle */}
        <button
          onClick={handleToggleSound}
          className="flex items-center gap-1.5 bg-black/75 hover:bg-black text-white px-3 py-2 rounded-full transition-all text-xs font-mono font-medium shadow-lg backdrop-blur-md cursor-pointer border border-white/20 active:scale-95"
          title={soundEffects ? 'Sound is on (Click to mute)' : 'Sound is muted (Click to unmute)'}
          aria-label="Toggle sound effects"
        >
          <span className="text-sm">{soundEffects ? '🔊' : '🔇'}</span>
          <span className="text-[10px] font-semibold tracking-wider">{soundEffects ? 'SFX ON' : 'MUTED'}</span>
        </button>
      </div>

      {/* Keyboard Shortcut Hint for Desktop Users (Fixed Bottom Left) */}
      {!isFullscreen && (
        <div className="hidden md:flex fixed bottom-5 left-6 text-[10px] font-mono text-black/60 bg-white/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-black/10 items-center gap-1.5 z-40 shadow-sm">
          <kbd className="px-1.5 py-0.5 bg-black/15 rounded text-black font-bold text-[9px]">ESC</kbd>
          <span>to exit app</span>
        </div>
      )}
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
