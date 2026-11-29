'use client'

import { useState, useEffect } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import { sounds } from '@/lib/sounds'
import { SystemSettingsProvider, useSystemSettings } from '@/context/SystemSettingsContext'

// ─── Inner Kiosk Controller: Large Computer Monitor on a Desk ────────────────
function KioskTablet() {
  const [openApp, setOpenApp] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
  const { soundEffects, setSoundEffects, deviceBrightness, darkMode } = useSystemSettings()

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
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden select-none bg-[#111317]">
      {/* ─── REALISTIC STUDIO WALL & DESK TABLE BACKGROUND ─── */}
      {!isFullscreen && (
        <>
          {/* Studio Wall Background with Soft Ambient Top Light */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 25%, #222630 0%, #161820 50%, #0d0f14 100%)',
            }}
          />

          {/* Wooden / Matte Texture Desk Table */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[38%] pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to bottom, #242220 0%, #191817 25%, #0f0e0d 100%)',
              boxShadow: '0 -20px 45px rgba(0, 0, 0, 0.8), inset 0 2px 2px rgba(255, 255, 255, 0.12)',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* Subtle Desk Bevel Reflection Line */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Ambient Monitor Under-Glow on Table Surface */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[70px] pointer-events-none opacity-40 blur-xl"
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.25) 0%, transparent 70%)',
              }}
            />
          </div>
        </>
      )}

      {/* Top Left Branding Logo */}
      {!isFullscreen && (
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-40 flex items-center gap-2">
          <div className="border border-white/15 px-2.5 py-1 rounded bg-black/40 backdrop-blur-md text-[11px] font-mono font-bold tracking-tight text-white/80 shadow-md">
            OM / 3690
          </div>
        </div>
      )}

      {/* Right side W. Nominee badge */}
      {!isFullscreen && (
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black/80 border-l border-white/10 text-white/90 px-2 py-3.5 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-40 shadow-xl backdrop-blur-md">
          IIIT NAGPUR · CSE-AIML
        </div>
      )}

      {/* ─── BIG MONITOR ON DESK TABLE ─── */}
      <div className={`relative flex flex-col items-center z-20 transition-all duration-300 ${isFullscreen ? 'w-full h-full' : 'pb-2 sm:pb-6'}`}>
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Monitor Housing */}
          <div
            className={`relative overflow-hidden flex flex-col transition-all duration-300 ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[16px] sm:rounded-[24px] p-2 sm:p-3 md:p-[14px] bg-[#1a1b20]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : undefined,
              height: isFullscreen ? '100vh' : undefined,
              // Large Monitor Dimensions
              maxWidth: isFullscreen ? '100vw' : 'min(1160px, 96vw)',
              maxHeight: isFullscreen ? '100vh' : 'min(720px, 86vh)',
              boxShadow: isFullscreen
                ? 'none'
                : `
                0 30px 70px -15px rgba(0, 0, 0, 0.85),
                0 0 0 1px rgba(255, 255, 255, 0.1),
                inset 0 1px 2px rgba(255, 255, 255, 0.2)
              `,
            }}
          >
            {/* Screen Inner Display */}
            <div
              className={`relative w-full h-full flex flex-col overflow-hidden transition-all duration-300 ${
                isFullscreen ? 'rounded-none' : 'rounded-[8px] sm:rounded-[12px]'
              } ${darkMode ? 'bg-slate-900 text-white' : 'bg-[#ffffff] text-text-primary'}`}
              style={{
                boxShadow: isFullscreen ? 'none' : 'inset 0 0 10px rgba(0, 0, 0, 0.25)',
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

          {/* Magnetic Card Reader / Module Dongle on right side */}
          {!isFullscreen && (
            <div
              className="hidden sm:flex flex-col justify-center -ml-1 z-10"
              style={{
                width: '24px',
                height: '130px',
                backgroundColor: '#14151a',
                borderRadius: '0 8px 8px 0',
                boxShadow: '6px 8px 20px rgba(0,0,0,0.5)',
                borderLeft: '2px solid #000000',
                borderRight: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div className="w-1.5 h-20 bg-[#000000] rounded-r-sm mx-auto shadow-inner" />
            </div>
          )}
        </div>

        {/* Heavy Duty Monitor Stand Resting on the Desk Table */}
        {!isFullscreen && (
          <div className="relative flex flex-col items-center -mt-1 z-[-1]">
            {/* Stand Arm / Neck */}
            <div
              style={{
                width: '120px',
                height: '46px',
                background: 'linear-gradient(to bottom, #22252e 0%, #15171d 100%)',
                clipPath: 'polygon(18% 0%, 82% 0%, 94% 100%, 6% 100%)',
                boxShadow: '0 15px 25px rgba(0,0,0,0.8)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
              }}
            />
            {/* Base Footing Placed Directly on the Desk */}
            <div
              style={{
                width: '240px',
                height: '14px',
                background: 'linear-gradient(to bottom, #2d303a 0%, #191b22 100%)',
                borderRadius: '4px',
                boxShadow: '0 12px 25px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.25)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            />
          </div>
        )}
      </div>

      {/* Prominent High-Contrast Control Bar in Bottom Right */}
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-6 flex items-center gap-2 z-50">
        <button
          onClick={handleToggleFullscreen}
          className="flex items-center gap-1.5 bg-black/80 hover:bg-black text-white px-3.5 py-2 rounded-full transition-all text-xs font-mono font-medium shadow-2xl backdrop-blur-md cursor-pointer border border-white/20 active:scale-95"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Device View'}
        >
          <span className="text-sm">{isFullscreen ? '🗗' : '⛶'}</span>
          <span className="text-[10px] font-semibold tracking-wider">
            {isFullscreen ? 'STAND VIEW' : 'EXPAND'}
          </span>
        </button>

        <button
          onClick={handleToggleSound}
          className="flex items-center gap-1.5 bg-black/80 hover:bg-black text-white px-3.5 py-2 rounded-full transition-all text-xs font-mono font-medium shadow-2xl backdrop-blur-md cursor-pointer border border-white/20 active:scale-95"
          title={soundEffects ? 'Sound is on (Click to mute)' : 'Sound is muted (Click to unmute)'}
        >
          <span className="text-sm">{soundEffects ? '🔊' : '🔇'}</span>
          <span className="text-[10px] font-semibold tracking-wider">{soundEffects ? 'SFX ON' : 'MUTED'}</span>
        </button>
      </div>

      {/* Keyboard Shortcut Hint in Bottom Left */}
      {!isFullscreen && (
        <div className="hidden md:flex fixed bottom-5 left-6 text-[10px] font-mono text-slate-400 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 items-center gap-1.5 z-40 shadow-lg">
          <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-white font-bold text-[9px]">ESC</kbd>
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
