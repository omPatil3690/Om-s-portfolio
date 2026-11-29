'use client'

import { useState, useEffect } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import { sounds } from '@/lib/sounds'
import { SystemSettingsProvider, useSystemSettings } from '@/context/SystemSettingsContext'

// ─── Inner Kiosk / Monitor on Moon Controller ─────────────────────────────────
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
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden select-none bg-[#05070e]">
      {/* ─── MOON SPACE & HORIZON BACKGROUND ─── */}
      {!isFullscreen && (
        <>
          {/* Deep Space Background with Starfield */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 50% 20%, #0d1326 0%, #070913 55%, #020307 100%)',
            }}
          >
            {/* Stars generated via pure CSS dots */}
            <div
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage: `
                  radial-gradient(1px 1px at 25px 35px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1.5px 1.5px at 120px 80px, #a5b4fc, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 240px 190px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 380px 70px, #e0e7ff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 510px 140px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1.5px 1.5px at 670px 220px, #93c5fd, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 820px 60px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 950px 160px, #fbcfe8, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 1100px 90px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1.5px 1.5px at 1260px 230px, #e0e7ff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 1400px 110px, #ffffff, rgba(0,0,0,0))
                `,
                backgroundRepeat: 'repeat',
                backgroundSize: '750px 350px',
              }}
            />
          </div>

          {/* Planet Earth Glowing in the Distance */}
          <div className="absolute top-6 right-10 sm:top-10 sm:right-24 pointer-events-none flex flex-col items-center opacity-90 z-10 animate-float">
            <div
              className="w-16 h-16 sm:w-24 sm:h-24 rounded-full relative overflow-hidden"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #60a5fa 0%, #2563eb 45%, #1e3a8a 80%, #0f172a 100%)',
                boxShadow: '0 0 35px rgba(96, 165, 250, 0.45), inset -6px -6px 12px rgba(0,0,0,0.8)',
              }}
            >
              {/* Earth Cloud and Land Swirls */}
              <div
                className="absolute inset-0 opacity-40 mix-blend-screen"
                style={{
                  background: 'radial-gradient(circle at 70% 30%, #ecfdf5 10%, transparent 40%), radial-gradient(circle at 30% 70%, #fef3c7 15%, transparent 50%)',
                }}
              />
            </div>
            <span className="text-[9px] font-mono tracking-widest text-blue-200/40 uppercase mt-2">EARTH</span>
          </div>

          {/* Distant Moon Mountain Ridge / Horizon Line */}
          <div
            className="absolute left-0 right-0 top-[42%] h-[18%] pointer-events-none z-0"
            style={{
              background: 'linear-gradient(to bottom, transparent 0%, #151821 100%)',
              clipPath: 'polygon(0% 100%, 0% 70%, 12% 45%, 28% 65%, 45% 35%, 62% 60%, 78% 40%, 90% 55%, 100% 45%, 100% 100%)',
              opacity: 0.7,
            }}
          />

          {/* Moon Surface Landscape (Craters & Lunar Regolith) */}
          <div
            className="absolute left-0 right-0 bottom-0 top-[52%] pointer-events-none z-0"
            style={{
              background: 'linear-gradient(to bottom, #161922 0%, #1c202c 30%, #141720 100%)',
              boxShadow: 'inset 0 10px 40px rgba(0,0,0,0.8)',
            }}
          >
            {/* Crater 1 */}
            <div
              className="absolute left-[12%] top-[14%] w-32 h-14 rounded-[100%] opacity-35"
              style={{
                background: 'radial-gradient(ellipse at 50% 60%, #0d0f15 0%, #222634 75%, transparent 100%)',
                boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.9), 0 2px 4px rgba(255,255,255,0.05)',
              }}
            />
            {/* Crater 2 */}
            <div
              className="absolute right-[18%] top-[20%] w-48 h-18 rounded-[100%] opacity-30"
              style={{
                background: 'radial-gradient(ellipse at 50% 60%, #0b0d13 0%, #252a3a 80%, transparent 100%)',
                boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.95), 0 2px 5px rgba(255,255,255,0.04)',
              }}
            />
          </div>

          {/* Sleek Lunar Surface Workstation Desk / Table */}
          <div
            className="absolute left-[3%] right-[3%] sm:left-[8%] sm:right-[8%] bottom-0 h-[38%] pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to bottom, #2b303e 0%, #1a1e28 15%, #0f121a 100%)',
              clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)',
              boxShadow: '0 -15px 40px rgba(0, 0, 0, 0.9), inset 0 2px 1px rgba(255, 255, 255, 0.25)',
              borderTop: '1px solid rgba(165, 180, 252, 0.2)',
            }}
          >
            {/* Table Surface Grid / Sci-Fi Station Pattern */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
                backgroundSize: '40px 30px',
              }}
            />

            {/* Glowing Accent Strip on Edge of Table */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.7)]" />

            {/* Moon Station Table Plaque */}
            <div className="absolute bottom-4 left-8 text-[9px] font-mono tracking-widest text-slate-500 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>LUNAR STATION 3690 · IIIT NAGPUR OUTPOST</span>
            </div>
          </div>
        </>
      )}

      {/* Top Left Branding Logo */}
      {!isFullscreen && (
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-40 flex items-center gap-2">
          <div className="border border-white/20 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-[11px] font-mono font-bold tracking-tight text-white/90 shadow-lg">
            OM / 3690 · LUNAR
          </div>
        </div>
      )}

      {/* Right side Mission Badge */}
      {!isFullscreen && (
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black/80 border-l border-cyan-500/40 text-cyan-300 px-2 py-3.5 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-40 shadow-2xl backdrop-blur-md">
          ISRO SIH FINALIST · CGPA 9.35
        </div>
      )}

      {/* ─── EXPANDED BIG MONITOR ON MOON TABLE ─── */}
      <div className={`relative flex flex-col items-center z-20 transition-all duration-300 ${isFullscreen ? 'w-full h-full' : 'pb-2 sm:pb-6'}`}>
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Monitor Housing */}
          <div
            className={`relative overflow-hidden flex flex-col transition-all duration-300 ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[16px] sm:rounded-[24px] p-2 sm:p-3 md:p-[14px] bg-[#121318]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : undefined,
              height: isFullscreen ? '100vh' : undefined,
              // EXPANDED TO BIG SIZE
              maxWidth: isFullscreen ? '100vw' : 'min(1160px, 96vw)',
              maxHeight: isFullscreen ? '100vh' : 'min(720px, 86vh)',
              boxShadow: isFullscreen
                ? 'none'
                : `
                0 35px 80px -15px rgba(0, 0, 0, 0.95),
                0 0 0 1px rgba(255, 255, 255, 0.12),
                0 0 35px rgba(34, 211, 238, 0.12),
                inset 0 1px 2px rgba(255, 255, 255, 0.25)
              `,
            }}
          >
            {/* Screen Inner Display */}
            <div
              className={`relative w-full h-full flex flex-col overflow-hidden transition-all duration-300 ${
                isFullscreen ? 'rounded-none' : 'rounded-[8px] sm:rounded-[12px]'
              } ${darkMode ? 'bg-slate-900 text-white' : 'bg-[#ffffff] text-text-primary'}`}
              style={{
                boxShadow: isFullscreen ? 'none' : 'inset 0 0 12px rgba(0, 0, 0, 0.35)',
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
                backgroundColor: '#0c0d12',
                borderRadius: '0 8px 8px 0',
                boxShadow: '6px 8px 24px rgba(0,0,0,0.6)',
                borderLeft: '2px solid #000000',
                borderRight: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="w-1.5 h-20 bg-[#000000] rounded-r-sm mx-auto shadow-inner" />
            </div>
          )}
        </div>

        {/* Heavy Duty Monitor Stand Standing on the Desk */}
        {!isFullscreen && (
          <div className="relative flex flex-col items-center -mt-1 z-[-1]">
            {/* Stand Arm / Neck */}
            <div
              style={{
                width: '120px',
                height: '48px',
                background: 'linear-gradient(to bottom, #1e222d 0%, #11141b 100%)',
                clipPath: 'polygon(18% 0%, 82% 0%, 94% 100%, 6% 100%)',
                boxShadow: '0 15px 25px rgba(0,0,0,0.8)',
                borderTop: '1px solid rgba(255,255,255,0.1)',
              }}
            />
            {/* Heavy Base Footing on the Table */}
            <div
              style={{
                width: '240px',
                height: '14px',
                background: 'linear-gradient(to bottom, #2b3140 0%, #151822 100%)',
                borderRadius: '4px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.9), inset 0 1px 1px rgba(255,255,255,0.3)',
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
          className="flex items-center gap-1.5 bg-black/85 hover:bg-black text-white px-3.5 py-2 rounded-full transition-all text-xs font-mono font-medium shadow-2xl backdrop-blur-md cursor-pointer border border-white/20 active:scale-95"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Device View'}
        >
          <span className="text-sm">{isFullscreen ? '🗗' : '⛶'}</span>
          <span className="text-[10px] font-semibold tracking-wider">
            {isFullscreen ? 'STAND VIEW' : 'EXPAND'}
          </span>
        </button>

        <button
          onClick={handleToggleSound}
          className="flex items-center gap-1.5 bg-black/85 hover:bg-black text-white px-3.5 py-2 rounded-full transition-all text-xs font-mono font-medium shadow-2xl backdrop-blur-md cursor-pointer border border-white/20 active:scale-95"
          title={soundEffects ? 'Sound is on (Click to mute)' : 'Sound is muted (Click to unmute)'}
        >
          <span className="text-sm">{soundEffects ? '🔊' : '🔇'}</span>
          <span className="text-[10px] font-semibold tracking-wider">{soundEffects ? 'SFX ON' : 'MUTED'}</span>
        </button>
      </div>

      {/* Keyboard Shortcut Hint in Bottom Left */}
      {!isFullscreen && (
        <div className="hidden md:flex fixed bottom-5 left-6 text-[10px] font-mono text-slate-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 items-center gap-1.5 z-40 shadow-lg">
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
