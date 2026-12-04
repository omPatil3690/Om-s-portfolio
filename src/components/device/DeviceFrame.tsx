'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import BootSequence from '@/components/device/BootSequence'
import SectionIcon from '@/components/icons/SectionIcon'
import { appIcons } from '@/data/apps'
import { sounds } from '@/lib/sounds'
import { SystemSettingsProvider, useSystemSettings } from '@/context/SystemSettingsContext'

// ─── High-Fidelity Earth with Continents, Clouds, Night Lights & Rayleigh Limb ─
function RealisticEarth() {
  return (
    <div className="absolute top-3 right-2 sm:top-4 sm:right-3 md:top-5 md:right-4 pointer-events-none z-10 flex flex-col items-center">
      <div className="relative">
        {/* Directional Sunlit Atmospheric Corona (upper-left lit side) */}
        <div
          className="absolute -inset-4 rounded-full pointer-events-none opacity-85 blur-xl"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, rgba(125, 211, 252, 0.55) 0%, rgba(37, 99, 235, 0.25) 55%, transparent 78%)',
          }}
        />

        {/* Earth Sphere */}
        <div
          className="w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 rounded-full relative overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 28% 25%, #38bdf8 0%, #0284c7 26%, #075985 52%, #0c2461 76%, #020617 100%)',
            boxShadow:
              'inset 2px 2px 10px rgba(186, 230, 253, 0.75), inset -8px -8px 20px rgba(2, 6, 23, 0.95), 0 0 38px rgba(56, 189, 248, 0.42)',
          }}
        >
          {/* Crisp Continents, Desert Belts & Polar Ice via Vector Layer */}
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 w-full h-full rotate-[-14deg]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="earth-land-green" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4ade80" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#16a34a" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#14532d" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="earth-land-arid" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d97706" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#92400e" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {/* Arctic Polar Ice Cap */}
            <path
              d="M28 8 C46 2, 74 2, 92 8 C84 15, 70 16, 58 14 C44 16, 35 14, 28 8 Z"
              fill="#e0f2fe"
              opacity="0.75"
            />

            {/* Americas / Atlantic Basin West */}
            <path
              d="M16 24 C25 18, 36 20, 41 28 C44 34, 38 41, 33 46 C30 50, 32 54, 38 58 C46 63, 49 74, 43 86 C39 94, 34 102, 29 101 C26 95, 29 85, 26 76 C22 65, 14 57, 13 46 C12 37, 11 29, 16 24 Z"
              fill="url(#earth-land-green)"
            />

            {/* Europe & Eurasia Ridge */}
            <path
              d="M53 20 C65 15, 86 17, 98 27 C106 34, 108 44, 101 49 C92 53, 86 48, 80 54 C76 58, 72 52, 68 46 C62 43, 55 41, 51 35 C48 30, 49 23, 53 20 Z"
              fill="url(#earth-land-green)"
            />

            {/* Indian Subcontinent & Southeast Arc */}
            <path
              d="M78 52 C84 50, 91 54, 93 61 C90 68, 84 74, 80 71 C77 67, 75 58, 78 52 Z"
              fill="url(#earth-land-green)"
            />

            {/* Africa & Arabian Plateau */}
            <path
              d="M52 44 C62 42, 72 47, 75 56 C77 65, 72 78, 65 88 C60 94, 54 90, 52 81 C50 72, 46 65, 45 57 C45 50, 48 45, 52 44 Z"
              fill="url(#earth-land-green)"
            />
            {/* Sahara / Arid Belt */}
            <path
              d="M51 46 C60 44, 69 47, 72 54 C67 57, 56 57, 48 53 Z"
              fill="url(#earth-land-arid)"
            />

            {/* Subtle Oceanic & Atmospheric Swirl Cloud Wisps */}
            <path
              d="M12 36 C28 29, 48 34, 66 28"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M22 52 C42 48, 62 56, 84 48"
              stroke="rgba(255,255,255,0.62)"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M18 72 C36 67, 52 75, 72 68"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M40 90 C56 85, 74 91, 90 83"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Warm City Lights on the Night Terminator Side */}
            <g fill="#fbbf24" opacity="0.85">
              <circle cx="83" cy="61" r="0.9" />
              <circle cx="85" cy="64" r="0.7" />
              <circle cx="81" cy="66" r="0.75" />
              <circle cx="76" cy="46" r="0.85" />
              <circle cx="89" cy="43" r="0.8" />
              <circle cx="94" cy="47" r="0.9" />
              <circle cx="67" cy="74" r="0.7" />
            </g>
          </svg>

          {/* Soft Specular Sun Glint on Sunlit Ocean */}
          <div
            className="absolute top-[16%] left-[18%] w-[26%] h-[18%] rounded-full opacity-55 blur-[2px]"
            style={{
              background: 'radial-gradient(circle, rgba(224,242,254,0.9) 0%, transparent 75%)',
            }}
          />

          {/* Smooth Day-to-Night Terminator Shadow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 28% 28%, transparent 42%, rgba(2, 6, 23, 0.45) 64%, rgba(2, 6, 23, 0.94) 84%)',
            }}
          />

          {/* Crisp Blue Rayleigh Atmosphere Rim */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow:
                'inset 2px 2px 6px rgba(125, 211, 252, 0.85), inset -1px -1px 5px rgba(56, 189, 248, 0.25)',
            }}
          />
        </div>
      </div>

      <span className="text-[9px] font-mono tracking-[0.25em] text-sky-200/65 uppercase mt-2 font-semibold">
        EARTH
      </span>
    </div>
  )
}

// ─── Distant Natural Moon Entity in Upper-Left ───────────────────────────────
function DistantMoon() {
  return (
    <div className="absolute top-6 left-4 md:top-16 md:left-6 pointer-events-none z-10 flex flex-col items-center opacity-85">
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #e2e8f0 0%, #cbd5e1 45%, #94a3b8 75%, #475569 100%)',
        }}
      >
        {/* Craters */}
        <div className="absolute top-2 left-2.5 w-2 h-2 rounded-full bg-slate-600/40 blur-[0.5px]" />
        <div className="absolute top-5 left-4 w-3 h-2.5 rounded-full bg-slate-600/35 blur-[0.5px]" />
        <div className="absolute top-3 left-6 w-1.5 h-1.5 rounded-full bg-slate-600/30 blur-[0.5px]" />
        {/* Moon shadow crescent */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(110deg, transparent 40%, rgba(15, 23, 42, 0.75) 80%)',
          }}
        />
      </div>
      <span className="text-[8px] font-mono tracking-widest text-slate-400/50 uppercase mt-1.5">LUNA</span>
    </div>
  )
}

// ─── Floating Space Station / Satellite in Distance ──────────────────────────
function OrbitalSatellite() {
  return (
    <div className="hidden lg:flex absolute top-28 left-[28%] pointer-events-none z-10 items-center gap-1 opacity-70 animate-float">
      {/* Solar Panel Wing Left */}
      <div className="w-5 h-2 bg-sky-500/80 border border-cyan-300/60 rounded-xs shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
      {/* Central Module */}
      <div className="w-2.5 h-3.5 bg-slate-300 rounded-xs border border-white relative">
        <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-emerald-400 animate-ping" />
      </div>
      {/* Solar Panel Wing Right */}
      <div className="w-5 h-2 bg-sky-500/80 border border-cyan-300/60 rounded-xs shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
    </div>
  )
}

// ─── Shared Stylized Power Logo SVG ───────────────────────────────────────────
function PowerLogoIcon({ className = '', size = 22 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.66-1.06 1.73-.93 2.76 1 .08 2.03-.51 2.65-1.26z" />
    </svg>
  )
}

// ─── Inner Kiosk Controller: Desk Monitor (Desktop) & iPhone (Mobile) ─────────
function KioskTablet() {
  const pathname = usePathname() || '/'
  const router = useRouter()
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const matchedApp = appIcons.find((a) => `/${a.section}` === normalizedPath)
  const openApp = matchedApp ? matchedApp.section : null

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
  const [showWindowSwitcher, setShowWindowSwitcher] = useState<boolean>(false)
  // Power & Boot states: Initially OFF on '/', auto-ON + boot when deep-linked (e.g. /projects)
  const [powerOn, setPowerOn] = useState<boolean>(() => Boolean(openApp))
  const [isBooting, setIsBooting] = useState<boolean>(() => Boolean(openApp))
  const [isPoweringOff, setIsPoweringOff] = useState<boolean>(false)
  const prevOpenAppRef = useRef<string | null>(openApp)
  const initialBootHandledRef = useRef<boolean>(false)

  const { soundEffects, setSoundEffects, deviceBrightness } = useSystemSettings()

  const handleBootComplete = useCallback(() => {
    setIsBooting(false)
  }, [])

  // Close mobile window switcher when navigating between apps
  useEffect(() => {
    setShowWindowSwitcher(false)
  }, [openApp])

  // On initial mount (e.g. direct deep link /contact), attempt direct CRT boot chime
  useEffect(() => {
    if (initialBootHandledRef.current) return
    initialBootHandledRef.current = true

    if (powerOn && isBooting && soundEffects) {
      void sounds.unlock().then((ok) => {
        if (ok && soundEffects) {
          sounds.playCrtOn()
        }
      })
    }
  }, [powerOn, isBooting, soundEffects])

  // Silently unlock Web Audio on first user interaction if browser blocked initial autoplay
  useEffect(() => {
    if (!soundEffects) return

    const unlockOnGesture = () => {
      void sounds.unlock()
    }

    window.addEventListener('pointerdown', unlockOnGesture, { once: true, capture: true })
    window.addEventListener('keydown', unlockOnGesture, { once: true, capture: true })
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture, { capture: true })
      window.removeEventListener('keydown', unlockOnGesture, { capture: true })
    }
  }, [soundEffects])

  // Auto-power ON and play boot sequence if navigating to a section route while powered OFF
  useEffect(() => {
    if (openApp && openApp !== prevOpenAppRef.current && !powerOn && !isPoweringOff) {
      setPowerOn(true)
      setIsBooting(true)
      if (soundEffects) {
        void sounds.unlock().then((ok) => {
          if (ok && soundEffects) {
            sounds.playCrtOn()
          }
        })
      }
    }
    prevOpenAppRef.current = openApp
  }, [openApp, powerOn, isPoweringOff, soundEffects])

  const handleTogglePower = () => {
    void sounds.unlock()
    if (soundEffects) sounds.playPowerClick()

    if (!powerOn) {
      if (soundEffects) sounds.playCrtOn()
      setPowerOn(true)
      setIsBooting(true)
      setShowWindowSwitcher(false)
    } else {
      setShowWindowSwitcher(false)
      setIsPoweringOff(true)
      setTimeout(() => {
        setPowerOn(false)
        setIsBooting(false)
        setIsPoweringOff(false)
        if (openApp) router.push('/')
      }, 450)
    }
  }

  const handleCloseApp = useCallback(() => {
    if (soundEffects) sounds.playBack()
    setShowWindowSwitcher(false)
    router.push('/')
  }, [soundEffects, router])

  const handleMobileBack = () => {
    if (!powerOn || isBooting) return
    if (showWindowSwitcher) {
      if (soundEffects) sounds.playTap()
      setShowWindowSwitcher(false)
      return
    }
    if (openApp) {
      handleCloseApp()
    }
  }

  const handleToggleWindowSwitcher = () => {
    if (!powerOn || isBooting) return
    if (soundEffects) sounds.playTap()
    setShowWindowSwitcher((prev) => !prev)
  }

  const handleSwitchWindow = (section: string | null) => {
    if (soundEffects) sounds.playOpen()
    setShowWindowSwitcher(false)
    router.push(section ? `/${section}` : '/')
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

  // Keyboard navigation: Escape or Backspace closes active app / switcher
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || (e.key === 'Backspace' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName))) {
        if (showWindowSwitcher) {
          setShowWindowSwitcher(false)
        } else if (openApp) {
          handleCloseApp()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [openApp, showWindowSwitcher, handleCloseApp])

  const activeAppMeta = matchedApp || null

  const renderScreenViewport = (standbyInstruction: string, showMobileStandbyArrow = false) => (
    <div
      className={`relative w-full h-full flex flex-col overflow-hidden ${
        powerOn
          ? isPoweringOff
            ? 'animate-crt-off'
            : 'animate-crt-on bg-[#0c1017]'
          : 'bg-[#05070c]'
      }`}
      style={{
        filter: `brightness(${deviceBrightness}%)`,
      }}
    >
      {/* SCREEN OFF STATE: Glossy dark reflection + Ambient Sleep Display */}
      {!powerOn && (
        <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center select-none relative overflow-hidden bg-gradient-to-br from-[#070910] to-[#020306]">
          <div
            className="absolute inset-0 pointer-events-none opacity-15"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, transparent 60%)',
            }}
          />

          <div className="space-y-3 z-10 opacity-75">
            <div className="w-14 h-14 rounded-full border border-amber-500/20 bg-amber-500/5 mx-auto flex items-center justify-center text-2xl text-amber-400 animate-pulse">
              ⚡
            </div>
            <div>
              <p className="text-xs md:text-sm font-mono uppercase tracking-widest text-amber-300/70 font-semibold">
                System Standby
              </p>
              <p className="text-[11px] md:text-xs font-mono text-slate-400 mt-1 max-w-[260px] md:max-w-none mx-auto">
                {standbyInstruction}
              </p>
            </div>
          </div>

          {showMobileStandbyArrow && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20 animate-bounce">
              <div className="bg-amber-400 text-black px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-tight shadow-[0_0_20px_rgba(234,179,8,0.9)] flex items-center gap-1 border border-yellow-200 whitespace-nowrap">
                <span>⚡</span>
                <span>Tap the logo below to turn ON</span>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400 -mt-1 drop-shadow-[0_2px_8px_rgba(234,179,8,0.8)]">
                <path d="M12 21l-8-9h5V3h6v9h5l-8 9z" />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* SCREEN ON STATE: BootSequence OR Desktop/App */}
      {powerOn && (
        <>
          {isBooting ? (
            <BootSequence onBootComplete={handleBootComplete} />
          ) : (
            <>
              {!openApp ? (
                <div className="w-full h-full flex flex-col animate-fade-in overflow-hidden">
                  <StatusBar />
                  <HomeScreen />
                  <NavBar />
                </div>
              ) : (
                <div className="w-full h-full flex flex-col overflow-hidden">
                  <AppScreen sectionId={openApp} onClose={handleCloseApp} />
                </div>
              )}

              {/* Mobile Current Window / App Switcher Overlay */}
              {showWindowSwitcher && (
                <div className="md:hidden absolute inset-0 z-40 bg-[#070a11]/95 backdrop-blur-lg flex flex-col p-4 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
                    <div>
                      <p className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                        Current Window
                      </p>
                      <p className="text-[10px] font-mono text-slate-400">
                        Active session &amp; quick switcher
                      </p>
                    </div>
                    <button
                      onClick={() => setShowWindowSwitcher(false)}
                      className="text-[11px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-lg cursor-pointer"
                    >
                      ✕ Close
                    </button>
                  </div>

                  {/* Highlighted Active Window Card */}
                  <div className="my-3 rounded-2xl bg-[#131823] border border-amber-400/40 p-3.5 shadow-[0_0_24px_rgba(234,179,8,0.18)]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                        ● Active Viewport
                      </span>
                      <span className="text-[10px] font-mono text-amber-400/70">
                        {activeAppMeta ? `/${activeAppMeta.section}` : '/ (Desktop)'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-xl bg-amber-400/10 border border-amber-400/25 text-amber-300 flex-shrink-0">
                        <SectionIcon section={activeAppMeta ? activeAppMeta.section : 'home'} className="w-6 h-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold font-mono text-amber-200 truncate">
                          {activeAppMeta ? `In [${activeAppMeta.id}]: ${activeAppMeta.label}` : 'In [3690]: Home Grid'}
                        </p>
                        <p className="text-[11px] font-mono text-slate-400 truncate">
                          {activeAppMeta ? activeAppMeta.description : '12 interactive portfolio modules'}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => setShowWindowSwitcher(false)}
                        className="flex-1 text-[11px] font-mono font-semibold bg-amber-400 text-black py-1.5 rounded-lg cursor-pointer"
                      >
                        Resume Window
                      </button>
                      {activeAppMeta && (
                        <button
                          onClick={() => handleSwitchWindow(null)}
                          className="text-[11px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/30 px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          Home Grid
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Quick Jump to Other Modules */}
                  <p className="text-[10px] font-mono text-amber-400/70 uppercase tracking-wider mb-2">
                    Switch Module
                  </p>
                  <div className="flex-1 overflow-y-auto app-screen grid grid-cols-3 gap-2 pb-2">
                    {appIcons.map((app) => {
                      const isCurrent = app.section === openApp
                      return (
                        <button
                          key={app.id}
                          onClick={() => handleSwitchWindow(app.section)}
                          className={`p-2 rounded-xl border text-left flex flex-col gap-1.5 transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-amber-400/15 border-amber-400 text-amber-200'
                              : 'bg-[#111621] border-white/10 hover:border-amber-400/40 text-slate-300'
                          }`}
                        >
                          <SectionIcon section={app.section} className="w-4 h-4 text-amber-300" />
                          <span className="text-[10px] font-mono font-medium truncate w-full">{app.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  )

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden select-none bg-[#02040a]">
      {/* ─── DENSE, RICH DEEP SPACE ENVIRONMENT ─── */}
      {!isFullscreen && (
        <>
          {/* Nebula Clouds & Cosmic Atmosphere */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(ellipse at 85% 20%, rgba(30, 58, 138, 0.5) 0%, transparent 55%),
                radial-gradient(ellipse at 15% 35%, rgba(126, 34, 206, 0.35) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 12%, rgba(14, 165, 233, 0.25) 0%, transparent 45%),
                radial-gradient(ellipse at 70% 60%, rgba(190, 24, 93, 0.15) 0%, transparent 40%),
                radial-gradient(circle at 50% 50%, #050814 0%, #020308 100%)
              `,
            }}
          >
            {/* Dense, Multi-Layer Starfield Layer 1 (Small & Distant) */}
            <div
              className="absolute inset-0 opacity-80"
              style={{
                backgroundImage: `
                  radial-gradient(1px 1px at 15px 25px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 85px 65px, #93c5fd, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 150px 140px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 220px 45px, #c7d2fe, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 290px 190px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 360px 85px, #fbcfe8, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 430px 160px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 500px 30px, #67e8f9, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 570px 115px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 640px 185px, #fed7aa, rgba(0,0,0,0)),
                  radial-gradient(1px 1px at 710px 50px, #ffffff, rgba(0,0,0,0))
                `,
                backgroundRepeat: 'repeat',
                backgroundSize: '450px 220px',
              }}
            />

            {/* Starfield Layer 2 (Larger, Sparkling Cosmic Diamonds) */}
            <div
              className="absolute inset-0 opacity-90"
              style={{
                backgroundImage: `
                  radial-gradient(2px 2px at 45px 95px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2.5px 2.5px at 180px 160px, #38bdf8, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 320px 75px, #fef08a, rgba(0,0,0,0)),
                  radial-gradient(3px 3px at 490px 210px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 660px 130px, #f472b6, rgba(0,0,0,0)),
                  radial-gradient(2.5px 2.5px at 830px 60px, #6ee7b7, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 980px 190px, #ffffff, rgba(0,0,0,0)),
                  radial-gradient(3px 3px at 1120px 85px, #93c5fd, rgba(0,0,0,0)),
                  radial-gradient(2px 2px at 1260px 230px, #ffffff, rgba(0,0,0,0))
                `,
                backgroundRepeat: 'repeat',
                backgroundSize: '700px 350px',
              }}
            />

            {/* Glowing Shooting Star 1 */}
            <div
              className="absolute top-16 left-[12%] w-56 h-[1.5px] rotate-[-22deg] opacity-50 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, transparent, rgba(147, 197, 253, 0.95), transparent)',
              }}
            />

            {/* Glowing Shooting Star 2 (Subtle in upper right) */}
            <div
              className="absolute top-36 right-[22%] w-40 h-[1px] rotate-[-35deg] opacity-35 pointer-events-none"
              style={{
                background: 'linear-gradient(to right, transparent, rgba(234, 179, 8, 0.9), transparent)',
              }}
            />

            {/* Giant Orbital Celestial Ring Trajectory */}
            <div
              className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1300px] h-[550px] rounded-[100%] border border-sky-400/15 pointer-events-none"
              style={{
                boxShadow: '0 0 80px rgba(56, 189, 248, 0.08)',
              }}
            />
          </div>

          {/* Celestial Entities */}
          <RealisticEarth />
          <DistantMoon />
          <OrbitalSatellite />

          {/* Modern Desk Table Surface */}
          <div
            className="absolute left-0 right-0 bottom-0 h-[26%] pointer-events-none z-10"
            style={{
              background: 'linear-gradient(to bottom, #2a2420 0%, #1c1715 25%, #100d0c 100%)',
              boxShadow: '0 -25px 60px rgba(0, 0, 0, 0.95), inset 0 2px 3px rgba(255, 255, 255, 0.18)',
              borderTop: '1px solid rgba(251, 191, 36, 0.25)',
            }}
          >
            {/* Table Specular Reflection */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-200/40 to-transparent" />

            {/* Ambient Gold Glow Under Monitor (Active when power is ON) */}
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-[950px] h-[100px] pointer-events-none blur-2xl transition-opacity duration-700 ${
                powerOn ? 'opacity-50' : 'opacity-0'
              }`}
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, rgba(234, 179, 8, 0.5) 0%, transparent 70%)',
              }}
            />
          </div>
        </>
      )}

      {/* Top Left Branding Logo (Desktop only) */}
      {!isFullscreen && (
        <div className="hidden md:flex absolute top-5 left-8 z-40 items-center gap-2">
          <div className="border border-amber-400/30 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-mono font-bold tracking-tight text-white shadow-xl">
            OM / 3690 · ORBITAL
          </div>
        </div>
      )}

      {/* ─── MOBILE VIEW (< 768px): SLEEK PHONE WITH BACK / POWER LOGO / CURRENT WINDOW BAR ─── */}
      <div className={`flex md:hidden relative items-center justify-center z-20 ${isFullscreen ? 'w-full h-full' : 'p-2'}`}>
        <div
          className={`relative flex flex-col ${
            isFullscreen
              ? 'w-screen h-[100dvh] rounded-none p-0'
              : 'rounded-[44px] p-[9px]'
          }`}
          style={{
            width: isFullscreen ? '100vw' : 'min(410px, calc(100vw - 16px))',
            height: isFullscreen ? '100dvh' : 'min(820px, calc(100dvh - 18px))',
            backgroundImage: isFullscreen
              ? 'none'
              : 'linear-gradient(155deg, #3a4152 0%, #1d222e 45%, #11151e 100%)',
            border: isFullscreen ? 'none' : '1.5px solid rgba(234, 179, 8, 0.35)',
            boxShadow: isFullscreen
              ? 'none'
              : `
                0 28px 70px -10px rgba(0, 0, 0, 0.95),
                0 0 38px rgba(234, 179, 8, 0.2),
                inset 0 1px 2px rgba(255, 255, 255, 0.4),
                inset 0 -1px 2px rgba(0, 0, 0, 0.65)
              `,
          }}
        >
          {/* iPhone Hardware Side Buttons */}
          {!isFullscreen && (
            <>
              {/* Left edge: Action & Volume Up / Down */}
              <div className="absolute -left-[3px] top-24 w-[3px] h-6 rounded-l-sm bg-[#464e62] border-y border-white/20" />
              <div className="absolute -left-[3px] top-36 w-[3px] h-11 rounded-l-sm bg-[#464e62] border-y border-white/20" />
              <div className="absolute -left-[3px] top-[196px] w-[3px] h-11 rounded-l-sm bg-[#464e62] border-y border-white/20" />
              {/* Right edge: Side Button */}
              <div className="absolute -right-[3px] top-40 w-[3px] h-16 rounded-r-sm bg-[#464e62] border-y border-white/20" />
            </>
          )}

          {/* Inner OLED iPhone Screen Housing */}
          <div
            className={`relative w-full h-full flex flex-col overflow-hidden bg-[#05070c] ${
              isFullscreen ? 'rounded-none' : 'rounded-[35px]'
            }`}
            style={{
              boxShadow: isFullscreen ? 'none' : 'inset 0 0 14px rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.95)',
            }}
          >
            {/* Dynamic Island Top Bezel */}
            <div className="flex-shrink-0 bg-[#070a11] pt-2 pb-1.5 px-5 flex items-center justify-between border-b border-white/5 select-none">
              <span className="text-[9px] font-mono font-bold text-amber-400/70 tracking-wider">OM/OS</span>
              <div className="w-24 h-5 rounded-full bg-black border border-white/10 shadow-inner flex items-center justify-between px-2.5">
                <div className="w-8 h-1 rounded-full bg-slate-800" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#0a1829] ring-1 ring-sky-400/40 relative">
                  <span className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-sky-300/60" />
                </div>
              </div>
              <span className="text-[9px] font-mono text-amber-400/70">5G · 9.35</span>
            </div>

            {/* Active Mobile Display Viewport */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden relative">
              {renderScreenViewport('Power is OFF · Tap the logo below to turn ON', true)}
            </div>

            {/* Mobile Hardware-Style 3-Button Bar: Back | Power Logo | Current Window */}
            <div className="flex-shrink-0 bg-[#090c14] border-t border-amber-500/20 px-4 pt-2 pb-2 flex flex-col items-center gap-1.5 select-none">
              <div className="w-full grid grid-cols-3 items-center justify-items-center">
                {/* Left: Back Button */}
                <button
                  type="button"
                  onClick={handleMobileBack}
                  disabled={!powerOn || isBooting || (!openApp && !showWindowSwitcher)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-mono text-[10px] font-semibold transition-all ${
                    powerOn && !isBooting && (openApp || showWindowSwitcher)
                      ? 'text-amber-300 hover:text-white bg-amber-400/10 border border-amber-400/30 active:scale-95 cursor-pointer'
                      : 'text-slate-600 border border-transparent opacity-40 cursor-default'
                  }`}
                  aria-label="Back"
                  title="Back"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  <span>BACK</span>
                </button>

                {/* Center: Power Logo */}
                <button
                  type="button"
                  onClick={handleTogglePower}
                  className={`group relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer border ${
                    powerOn
                      ? 'bg-amber-400/15 border-amber-400/60 text-amber-300 shadow-[0_0_20px_rgba(234,179,8,0.45)]'
                      : 'bg-white/5 border-amber-400/35 text-slate-300 hover:text-amber-300 shadow-[0_0_14px_rgba(234,179,8,0.2)]'
                  } active:scale-95`}
                  aria-label={powerOn ? 'Turn off phone' : 'Turn on phone'}
                  title={powerOn ? 'Tap to turn OFF' : 'Tap to turn ON'}
                >
                  <PowerLogoIcon
                    size={21}
                    className={powerOn ? 'drop-shadow-[0_0_8px_rgba(234,179,8,0.9)]' : ''}
                  />
                  {/* Power LED dot */}
                  <span
                    className={`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border border-[#090c14] ${
                      powerOn ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]' : 'bg-amber-400 animate-pulse'
                    }`}
                  />
                </button>

                {/* Right: Current Window / Switcher Button */}
                <button
                  type="button"
                  onClick={handleToggleWindowSwitcher}
                  disabled={!powerOn || isBooting}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[10px] font-semibold transition-all ${
                    powerOn && !isBooting
                      ? showWindowSwitcher
                        ? 'text-black bg-amber-400 border border-amber-300 shadow-[0_0_12px_rgba(234,179,8,0.5)] cursor-pointer'
                        : 'text-amber-300 hover:text-white bg-amber-400/10 border border-amber-400/30 active:scale-95 cursor-pointer'
                      : 'text-slate-600 border border-transparent opacity-40 cursor-default'
                  }`}
                  aria-label="Current window"
                  title="Current window & module switcher"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="6" width="13" height="13" rx="2.5" />
                    <path d="M8 3h10a2.5 2.5 0 0 1 2.5 2.5v10" />
                  </svg>
                  <span>WIN</span>
                  {powerOn && !isBooting && openApp && !showWindowSwitcher && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  )}
                </button>
              </div>

              {/* Home Indicator Bar */}
              <div className="w-24 h-1 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* ─── DESKTOP VIEW (>= 768px): MAXIMIZED MONITOR WITH POWER LOGO ON STAND ─── */}
      <div className={`hidden md:flex relative flex-col items-center z-20 ${isFullscreen ? 'w-full h-full' : 'pb-1 sm:pb-3'}`}>
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Monitor Outer Housing */}
          <div
            className={`relative overflow-hidden flex flex-col ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[16px] sm:rounded-[22px] p-1.5 sm:p-2.5 bg-[#1b202c]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : 'min(1200px, 84vw)',
              height: isFullscreen ? '100vh' : 'min(780px, 86vh)',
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
            {/* Screen Inner Display */}
            <div
              className={`relative w-full h-full flex flex-col overflow-hidden ${
                isFullscreen ? 'rounded-none' : 'rounded-[10px] sm:rounded-[14px]'
              }`}
              style={{
                boxShadow: isFullscreen ? 'none' : 'inset 0 0 16px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(0,0,0,0.9)',
              }}
            >
              {renderScreenViewport('Power is OFF · Press the logo on the desk stand below to power on', false)}
            </div>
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

        {/* ─── HEAVY DUTY METALLIC MONITOR STAND WITH EMBEDDED POWER LOGO ─── */}
        {!isFullscreen && (
          <div className="relative flex flex-col items-center z-10 pointer-events-auto">
            {/* Stand Arm / Neck */}
            <div
              style={{
                width: '130px',
                height: '46px',
                background: 'linear-gradient(to bottom, #2c3344 0%, #1a1e28 100%)',
                clipPath: 'polygon(16% 0%, 84% 0%, 94% 100%, 6% 100%)',
                boxShadow: '0 15px 25px rgba(0,0,0,0.9)',
                borderTop: '1px solid rgba(255,255,255,0.2)',
              }}
            />

            {/* Stand Base Plate with Center Power Logo Button */}
            <div
              className="relative flex items-center justify-center -mt-1 select-none"
              style={{
                width: '280px',
                height: '42px',
                background: 'linear-gradient(to bottom, #2b3242 0%, #1c212c 50%, #12161f 100%)',
                borderRadius: '8px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.95), inset 0 1px 1px rgba(255,255,255,0.3)',
                border: '1.5px solid rgba(234, 179, 8, 0.25)',
              }}
            >
              {/* Power Logo Button Directly on the Stand Footing */}
              <button
                onClick={handleTogglePower}
                className={`group relative flex items-center gap-2 px-4 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  powerOn
                    ? 'text-amber-400 hover:text-amber-200'
                    : 'text-slate-400 hover:text-amber-300'
                }`}
                aria-label={powerOn ? 'Turn off screen' : 'Turn on screen'}
                title={powerOn ? 'Click to turn OFF monitor' : 'Click to turn ON monitor'}
              >
                {/* Glowing backlight ring */}
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    powerOn
                      ? 'bg-amber-400/20 shadow-[0_0_20px_rgba(234,179,8,0.7)]'
                      : 'bg-white/5 group-hover:bg-amber-400/15 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.4)]'
                  }`}
                />

                <PowerLogoIcon
                  size={22}
                  className={`relative z-10 transition-transform duration-200 group-hover:scale-110 ${
                    powerOn ? 'drop-shadow-[0_0_8px_rgba(234,179,8,0.9)]' : 'opacity-80'
                  }`}
                />

                <span className="text-[10px] font-mono tracking-wider uppercase font-semibold relative z-10">
                  {powerOn ? 'POWER ON' : 'POWER'}
                </span>
              </button>

              {/* Status LED on stand */}
              <div className="absolute right-3.5 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full transition-all duration-300 ${powerOn ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-amber-500/40 animate-pulse'}`} />
              </div>
            </div>

            {/* ─── MOVING ARROW INSTRUCTION WHEN SCREEN IS OFF ─── */}
            {!powerOn && (
              <div className="absolute -top-14 sm:-top-16 flex flex-col items-center pointer-events-none z-50 animate-bounce">
                <div className="bg-amber-400 text-black px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-tight shadow-[0_0_20px_rgba(234,179,8,0.9)] flex items-center gap-1.5 border border-yellow-200">
                  <span>⚡</span>
                  <span>Click logo on stand to turn ON</span>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400 -mt-1 drop-shadow-[0_2px_8px_rgba(234,179,8,0.8)]">
                  <path d="M12 21l-8-9h5V3h6v9h5l-8 9z" />
                </svg>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Prominent High-Contrast Control Bar in Bottom Right (Desktop only; mobile toggles in StatusBar) */}
      <div className="hidden md:flex fixed bottom-5 right-6 items-center gap-2 z-50">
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
