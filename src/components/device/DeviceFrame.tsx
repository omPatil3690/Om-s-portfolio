'use client'

import { useState, useEffect } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import { sounds } from '@/lib/sounds'
import { SystemSettingsProvider, useSystemSettings } from '@/context/SystemSettingsContext'

// ─── High-Fidelity Earth Component with Atmospheric Corona & Clouds ─────────
function RealisticEarth() {
  return (
    <div className="absolute top-5 right-6 sm:top-8 sm:right-16 pointer-events-none z-10 flex flex-col items-center">
      <div className="relative">
        {/* Soft Blue Atmospheric Corona / Ozone Glow */}
        <div
          className="absolute -inset-3 rounded-full pointer-events-none opacity-80 blur-md"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.5) 0%, rgba(37, 99, 235, 0.25) 60%, transparent 80%)',
          }}
        />

        {/* Planet Sphere */}
        <div
          className="w-20 h-20 sm:w-28 sm:h-28 rounded-full relative overflow-hidden shadow-[0_0_50px_rgba(56,189,248,0.45)]"
          style={{
            background: `
              radial-gradient(circle at 30% 25%, #7dd3fc 0%, #38bdf8 15%, #0284c7 35%, #0369a1 55%, #1e3a8a 75%, #0a0f24 100%)
            `,
          }}
        >
          {/* Continents & Landmass Shading (Emerald / Khaki continents) */}
          <div
            className="absolute inset-0 opacity-75 mix-blend-overlay"
            style={{
              backgroundImage: `
                radial-gradient(circle at 45% 30%, #15803d 10%, #166534 25%, transparent 40%),
                radial-gradient(circle at 25% 65%, #15803d 12%, #166534 28%, transparent 45%),
                radial-gradient(circle at 65% 55%, #ca8a04 8%, #166534 22%, transparent 38%)
              `,
            }}
          />

          {/* Realistic Swirling White Cloud Belts */}
          <div
            className="absolute inset-0 opacity-70 mix-blend-screen"
            style={{
              backgroundImage: `
                radial-gradient(ellipse 40px 18px at 30% 35%, rgba(255,255,255,0.85) 0%, transparent 80%),
                radial-gradient(ellipse 50px 14px at 60% 45%, rgba(255,255,255,0.75) 0%, transparent 75%),
                radial-gradient(ellipse 35px 12px at 45% 68%, rgba(255,255,255,0.8) 0%, transparent 70%),
                radial-gradient(ellipse 60px 15px at 70% 25%, rgba(255,255,255,0.6) 0%, transparent 80%)
              `,
            }}
          />

          {/* Deep Shadow Terminator (Night side of the planet) */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(125deg, transparent 40%, rgba(2, 6, 23, 0.45) 60%, rgba(2, 6, 23, 0.96) 85%)',
            }}
          />

          {/* Specular Sun Glint on Ocean */}
          <div
            className="absolute top-3 left-4 w-6 h-4 rounded-full opacity-60 blur-[1px]"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 80%)',
            }}
          />
        </div>
      </div>

      <span className="text-[9px] font-mono tracking-widest text-sky-200/50 uppercase mt-2.5 font-semibold">
        PLANET EARTH
      </span>
    </div>
  )
}

// ─── Inner Kiosk Controller: Desk by Space Window ────────────────────────────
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
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden select-none bg-[#03050c]">
      {/* ─── VIBRANT DEEP SPACE & TABLE BACKGROUND ─── */}
      {!isFullscreen && (
        <>
          {/* Deep Space Canvas with Nebula Clouds */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(ellipse at 80% 20%, rgba(30, 58, 138, 0.45) 0%, transparent 60%),
                radial-gradient(ellipse at 20% 40%, rgba(88, 28, 135, 0.35) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 10%, rgba(14, 165, 233, 0.2) 0%, transparent 40%),
                radial-gradient(circle at 50% 50%, #080c18 0%, #03050c 100%)
              `,
            }}
          >
            {/* Multicolored Crisp Starfield */}
            <div
              className="absolute inset-0 opacity-85"
              style={{
                backgroundImage: `
                  radial-gradient(1px 1px at 30px 45px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1.5px 1.5px at 140px 90px, #93c5fd, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 260px 220px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 410px 80px, #c7d2fe, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 530px 160px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 690px 260px, #fbcfe8, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 840px 70px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1.5px 1.5px at 970px 180px, #67e8f9, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 1120px 100px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 1280px 240px, #fed7aa, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 1420px 120px, #ffffff, rgba(0,0,0,0))
                `,
                backgroundRepeat: 'repeat',
                backgroundSize: '800px 400px',
              }}
            />

            {/* Glowing Shooting Star / Cosmic Streak in Distance */}
            <div
              className="absolute top-20 left-[15%] w-48 h-[1px] rotate-[-25deg] opacity-40 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, transparent, rgba(147, 197, 253, 0.8), transparent)',
              }}
            />

            {/* Distant Space Station Orbit Telemetry Ring */}
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] rounded-[100%] border border-sky-500/10 pointer-events-none"
              style={{
                boxShadow: '0 0 60px rgba(56, 189, 248, 0.05)',
              }}
            />
          </div>

          {/* High-Fidelity Earth */}
          <RealisticEarth />

          {/* Modern Warm Desk Table with Distinct Edge Contrast */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[38%] pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to bottom, #2c2522 0%, #1e1917 25%, #120e0d 100%)',
              boxShadow: '0 -25px 60px rgba(0, 0, 0, 0.95), inset 0 2px 3px rgba(255, 255, 255, 0.18)',
              borderTop: '1px solid rgba(251, 191, 36, 0.25)',
            }}
          >
            {/* Warm Edge Reflection Line on Table */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />

            {/* Cyan Ambient Monitor Under-Glow on Table Surface */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[90px] pointer-events-none opacity-50 blur-2xl"
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, rgba(34, 211, 238, 0.4) 0%, transparent 70%)',
              }}
            />

            {/* Subtle Desk Texture / Desk Mat Silhouette */}
            <div
              className="absolute top-6 left-1/2 -translate-x-1/2 w-[920px] max-w-[90vw] h-[220px] rounded-2xl opacity-20 border border-white/10 pointer-events-none"
              style={{
                background: '#0a0a0c',
                boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)',
              }}
            />
          </div>
        </>
      )}

      {/* Top Left Branding Logo */}
      {!isFullscreen && (
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-40 flex items-center gap-2">
          <div className="border border-sky-400/30 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-mono font-bold tracking-tight text-white shadow-xl">
            OM / 3690 · ORBITAL
          </div>
        </div>
      )}

      {/* Right side Mission Badge */}
      {!isFullscreen && (
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black/85 border-l-2 border-sky-400 text-sky-200 px-2 py-3.5 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-40 shadow-2xl backdrop-blur-md">
          ISRO SIH FINALIST · CGPA 9.35
        </div>
      )}

      {/* ─── BIG COMPUTER MONITOR (DISTINCT HIGH-CONTRAST CHASSIS) ─── */}
      <div className={`relative flex flex-col items-center z-20 transition-all duration-300 ${isFullscreen ? 'w-full h-full' : 'pb-2 sm:pb-6'}`}>
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Monitor Housing — Distinct Metallic Slate / Silver Edge Accent */}
          <div
            className={`relative overflow-hidden flex flex-col transition-all duration-300 ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[18px] sm:rounded-[26px] p-2.5 sm:p-3.5 md:p-[16px]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : undefined,
              height: isFullscreen ? '100vh' : undefined,
              maxWidth: isFullscreen ? '100vw' : 'min(1160px, 96vw)',
              maxHeight: isFullscreen ? '100vh' : 'min(720px, 86vh)',
              // DISTINCT METALLIC FINISH TO PREVENT BLENDING
              backgroundColor: isFullscreen ? 'transparent' : '#232734',
              backgroundImage: isFullscreen ? 'none' : 'linear-gradient(145deg, #2a2f3e 0%, #1c202c 50%, #151822 100%)',
              border: isFullscreen ? 'none' : '1.5px solid rgba(147, 197, 253, 0.3)',
              boxShadow: isFullscreen
                ? 'none'
                : `
                0 35px 85px -10px rgba(0, 0, 0, 0.95),
                0 0 45px rgba(56, 189, 248, 0.2),
                inset 0 1px 2px rgba(255, 255, 255, 0.4),
                inset 0 -1px 2px rgba(0, 0, 0, 0.6)
              `,
            }}
          >
            {/* Screen Inner Display with Crisp Inset Bezel */}
            <div
              className={`relative w-full h-full flex flex-col overflow-hidden transition-all duration-300 ${
                isFullscreen ? 'rounded-none' : 'rounded-[8px] sm:rounded-[12px]'
              } ${darkMode ? 'bg-slate-900 text-white' : 'bg-[#ffffff] text-text-primary'}`}
              style={{
                boxShadow: isFullscreen ? 'none' : 'inset 0 0 12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0,0,0,0.8)',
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

          {/* Magnetic Card Reader / Module Dongle on right side with Metallic Accent */}
          {!isFullscreen && (
            <div
              className="hidden sm:flex flex-col justify-center -ml-1 z-10"
              style={{
                width: '26px',
                height: '130px',
                backgroundColor: '#1e222d',
                backgroundImage: 'linear-gradient(to right, #161820 0%, #2a2e3d 100%)',
                borderRadius: '0 8px 8px 0',
                boxShadow: '6px 8px 24px rgba(0,0,0,0.6)',
                borderLeft: '2px solid #000000',
                borderRight: '1px solid rgba(147, 197, 253, 0.25)',
                borderTop: '1px solid rgba(147, 197, 253, 0.25)',
                borderBottom: '1px solid rgba(147, 197, 253, 0.1)',
              }}
            >
              <div className="w-1.5 h-20 bg-[#000000] rounded-r-sm mx-auto shadow-inner" />
            </div>
          )}
        </div>

        {/* Heavy Duty Metallic Monitor Stand Resting on the Desk */}
        {!isFullscreen && (
          <div className="relative flex flex-col items-center -mt-1 z-[-1]">
            {/* Stand Arm / Neck */}
            <div
              style={{
                width: '120px',
                height: '46px',
                background: 'linear-gradient(to bottom, #333a4c 0%, #1a1e28 100%)',
                clipPath: 'polygon(18% 0%, 82% 0%, 94% 100%, 6% 100%)',
                boxShadow: '0 15px 25px rgba(0,0,0,0.9)',
                borderTop: '1px solid rgba(255,255,255,0.25)',
              }}
            />
            {/* Base Footing Placed Directly on the Desk */}
            <div
              style={{
                width: '250px',
                height: '14px',
                background: 'linear-gradient(to bottom, #3b4256 0%, #1d212b 100%)',
                borderRadius: '4px',
                boxShadow: '0 12px 25px rgba(0,0,0,0.95), inset 0 1px 1px rgba(255,255,255,0.35)',
                border: '1px solid rgba(147, 197, 253, 0.2)',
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
        <div className="hidden md:flex fixed bottom-5 left-6 text-[10px] font-mono text-sky-200/80 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-sky-400/20 items-center gap-1.5 z-40 shadow-xl">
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
