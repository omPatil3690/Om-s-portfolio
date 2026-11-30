'use client'

import { useState, useEffect } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import BootSequence from '@/components/device/BootSequence'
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
          {/* Continents & Landmass Shading */}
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

          {/* Swirling White Cloud Belts */}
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

          {/* Deep Shadow Terminator */}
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
  // Power & Boot states: Initially OFF
  const [powerOn, setPowerOn] = useState<boolean>(false)
  const [isBooting, setIsBooting] = useState<boolean>(false)
  const [isPoweringOff, setIsPoweringOff] = useState<boolean>(false)

  const { soundEffects, setSoundEffects, deviceBrightness, darkMode } = useSystemSettings()

  const handleTogglePower = () => {
    sounds.playPowerClick()

    if (!powerOn) {
      // Turning ON
      sounds.playCrtOn()
      setPowerOn(true)
      setIsBooting(true)
    } else {
      // Turning OFF with CRT collapsing animation
      setIsPoweringOff(true)
      setTimeout(() => {
        setPowerOn(false)
        setIsBooting(false)
        setIsPoweringOff(false)
        setOpenApp(null)
      }, 450)
    }
  }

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

            {/* Glowing Shooting Star */}
            <div
              className="absolute top-20 left-[15%] w-48 h-[1px] rotate-[-25deg] opacity-40 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, transparent, rgba(147, 197, 253, 0.8), transparent)',
              }}
            />

            {/* Orbital Arc */}
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1200px] h-[500px] rounded-[100%] border border-sky-500/10 pointer-events-none"
              style={{
                boxShadow: '0 0 60px rgba(56, 189, 248, 0.05)',
              }}
            />
          </div>

          {/* High-Fidelity Earth */}
          <RealisticEarth />

          {/* Modern Desk Table Surface */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[30%] pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to bottom, #2c2522 0%, #1e1917 25%, #120e0d 100%)',
              boxShadow: '0 -25px 60px rgba(0, 0, 0, 0.95), inset 0 2px 3px rgba(255, 255, 255, 0.18)',
              borderTop: '1px solid rgba(251, 191, 36, 0.25)',
            }}
          >
            {/* Table Specular Reflection */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />

            {/* Ambient Gold Glow Under Monitor (Active when power is ON) */}
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[100px] pointer-events-none blur-2xl transition-opacity duration-700 ${
                powerOn ? 'opacity-50' : 'opacity-0'
              }`}
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, rgba(234, 179, 8, 0.5) 0%, transparent 70%)',
              }}
            />
          </div>
        </>
      )}

      {/* Top Left Branding Logo */}
      {!isFullscreen && (
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-40 flex items-center gap-2">
          <div className="border border-amber-400/30 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-mono font-bold tracking-tight text-white shadow-xl">
            OM / 3690 · ORBITAL
          </div>
        </div>
      )}

      {/* Right side Mission Badge */}
      {!isFullscreen && (
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black/85 border-l-2 border-amber-400 text-amber-300 px-2 py-3.5 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-40 shadow-2xl backdrop-blur-md">
          ISRO SIH FINALIST · CGPA 9.35
        </div>
      )}

      {/* ─── BIG COMPUTER MONITOR (WITH DEDICATED BROADER METALLIC CHIN RIM) ─── */}
      <div className={`relative flex flex-col items-center z-20 ${isFullscreen ? 'w-full h-full' : 'pb-2 sm:pb-4'}`}>
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Monitor Outer Housing */}
          <div
            className={`relative overflow-hidden flex flex-col ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[20px] sm:rounded-[28px] p-2 sm:p-3 bg-[#1e2330]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : 'min(1240px, 95vw)',
              height: isFullscreen ? '100vh' : 'min(780px, 88vh)',
              backgroundImage: isFullscreen ? 'none' : 'linear-gradient(160deg, #2a3142 0%, #1c212d 50%, #131720 100%)',
              border: isFullscreen ? 'none' : '1.5px solid rgba(234, 179, 8, 0.3)',
              boxShadow: isFullscreen
                ? 'none'
                : `
                0 35px 85px -10px rgba(0, 0, 0, 0.95),
                0 0 45px rgba(234, 179, 8, 0.18),
                inset 0 1px 2px rgba(255, 255, 255, 0.35),
                inset 0 -1px 2px rgba(0, 0, 0, 0.6)
              `,
            }}
          >
            {/* Screen Inner Display: Takes top flex area */}
            <div
              className={`relative w-full flex-1 flex flex-col overflow-hidden ${
                isFullscreen ? 'rounded-none' : 'rounded-t-[10px] sm:rounded-t-[14px]'
              } ${
                powerOn
                  ? isPoweringOff
                    ? 'animate-crt-off'
                    : 'animate-crt-on bg-[#0c1017]'
                  : 'bg-[#05070c]'
              }`}
              style={{
                boxShadow: isFullscreen ? 'none' : 'inset 0 0 16px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(0,0,0,0.9)',
                filter: `brightness(${deviceBrightness}%)`,
              }}
            >
              {/* SCREEN OFF STATE: Glossy dark reflection + Ambient Sleep Display */}
              {!powerOn && (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden bg-gradient-to-br from-[#070910] to-[#020306]">
                  {/* Subtle diagonal glossy screen reflection */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-15"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, transparent 60%)',
                    }}
                  />

                  {/* Sleeping Standby Indicator */}
                  <div className="space-y-3 z-10 opacity-70">
                    <div className="w-12 h-12 rounded-full border border-amber-500/20 bg-amber-500/5 mx-auto flex items-center justify-center text-xl text-amber-400 animate-pulse">
                      ⚡
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-amber-300/60 font-semibold">
                        System Standby
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 mt-1">
                        Power is OFF · Press the Apple logo on the bottom chin rim to turn on
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN ON STATE: Either Booting sequence OR Main Desktop */}
              {powerOn && (
                <>
                  {isBooting ? (
                    <BootSequence onBootComplete={() => setIsBooting(false)} />
                  ) : (
                    <>
                      {!openApp ? (
                        <div className="w-full h-full flex flex-col animate-fade-in overflow-hidden">
                          <StatusBar />
                          <HomeScreen onOpenApp={handleOpenApp} />
                          <NavBar />
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col overflow-hidden">
                          <AppScreen sectionId={openApp} onClose={handleCloseApp} />
                        </div>
                      )}
                    </>
                  )}
                </>
              )}
            </div>

            {/* ─── DEDICATED BROADER METALLIC CHIN RIM BELOW SCREEN (iMac / MacBook Style) ─── */}
            {!isFullscreen && (
              <div
                className="w-full h-14 sm:h-16 flex items-center justify-center relative flex-shrink-0 select-none rounded-b-[10px] sm:rounded-b-[14px]"
                style={{
                  background: 'linear-gradient(to bottom, #232938 0%, #191e2b 60%, #12151f 100%)',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.15)',
                }}
              >
                {/* Horizontal brushed metallic highlight line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />

                {/* Left side subtle brand label */}
                <div className="absolute left-6 hidden sm:flex items-center gap-1.5 text-[10px] font-mono text-slate-500 tracking-wider">
                  <span className={`w-1.5 h-1.5 rounded-full transition-colors ${powerOn ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]' : 'bg-slate-600'}`} />
                  <span>{powerOn ? 'POWER ON' : 'STANDBY'}</span>
                </div>

                {/* Centered Apple Power Button on Chin */}
                <button
                  onClick={handleTogglePower}
                  className={`group relative flex items-center justify-center px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                    powerOn
                      ? 'text-amber-400 hover:text-amber-200'
                      : 'text-slate-400 hover:text-amber-300'
                  }`}
                  aria-label={powerOn ? 'Turn off screen' : 'Turn on screen'}
                  title={powerOn ? 'Click to turn OFF monitor' : 'Click to turn ON monitor'}
                >
                  {/* Glowing backlight ring behind the logo */}
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-300 ${
                      powerOn
                        ? 'bg-amber-400/20 shadow-[0_0_20px_rgba(234,179,8,0.7)]'
                        : 'bg-white/5 group-hover:bg-amber-400/15 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                    }`}
                  />

                  {/* Stylized Apple Logo (SVG) */}
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`relative z-10 transition-transform duration-200 group-hover:scale-110 ${
                      powerOn ? 'drop-shadow-[0_0_8px_rgba(234,179,8,0.9)]' : 'opacity-80'
                    }`}
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.66-1.06 1.73-.93 2.76 1 .08 2.03-.51 2.65-1.26z" />
                  </svg>
                </button>

                {/* Right side subtle audio status */}
                <div className="absolute right-6 hidden sm:block text-[10px] font-mono text-slate-500 tracking-wider">
                  APPLE POWER BUS
                </div>
              </div>
            )}
          </div>

          {/* Magnetic Card Reader / Module Dongle on right side */}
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
                borderRight: '1px solid rgba(234, 179, 8, 0.25)',
                borderTop: '1px solid rgba(234, 179, 8, 0.25)',
                borderBottom: '1px solid rgba(234, 179, 8, 0.1)',
              }}
            >
              <div className="w-1.5 h-20 bg-[#000000] rounded-r-sm mx-auto shadow-inner" />
            </div>
          )}
        </div>

        {/* Heavy Duty Metallic Monitor Stand with MOVING ARROW INSTRUCTION */}
        {!isFullscreen && (
          <div className="relative flex flex-col items-center -mt-1 z-[-1]">
            <div
              style={{
                width: '120px',
                height: '44px',
                background: 'linear-gradient(to bottom, #333a4c 0%, #1a1e28 100%)',
                clipPath: 'polygon(18% 0%, 82% 0%, 94% 100%, 6% 100%)',
                boxShadow: '0 15px 25px rgba(0,0,0,0.9)',
                borderTop: '1px solid rgba(255,255,255,0.25)',
              }}
            />
            <div
              style={{
                width: '260px',
                height: '14px',
                background: 'linear-gradient(to bottom, #3b4256 0%, #1d212b 100%)',
                borderRadius: '4px',
                boxShadow: '0 12px 25px rgba(0,0,0,0.95), inset 0 1px 1px rgba(255,255,255,0.35)',
                border: '1px solid rgba(234, 179, 8, 0.2)',
              }}
            />

            {/* ─── MOVING ARROW INSTRUCTION WHEN SCREEN IS OFF ─── */}
            {!powerOn && (
              <div className="absolute -top-16 sm:-top-20 flex flex-col items-center pointer-events-none z-50 animate-bounce">
                <div className="bg-amber-400 text-black px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-tight shadow-[0_0_20px_rgba(234,179,8,0.9)] flex items-center gap-1.5 border border-yellow-200">
                  <span>⚡</span>
                  <span>Click Apple logo to turn ON</span>
                </div>
                {/* Arrow pointing down directly at the Apple power logo */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400 -mt-1 drop-shadow-[0_2px_8px_rgba(234,179,8,0.8)]">
                  <path d="M12 21l-8-9h5V3h6v9h5l-8 9z" />
                </svg>
              </div>
            )}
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
        <div className="hidden md:flex fixed bottom-5 left-6 text-[10px] font-mono text-amber-300/80 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-400/20 items-center gap-1.5 z-40 shadow-xl">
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
