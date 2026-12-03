'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'
import BootSequence from '@/components/device/BootSequence'
import { appIcons } from '@/data/apps'
import { sounds } from '@/lib/sounds'
import { SystemSettingsProvider, useSystemSettings } from '@/context/SystemSettingsContext'

// ─── High-Fidelity Earth with Atmospheric Corona & Clouds ─────────────────────
function RealisticEarth() {
  return (
    <div className="absolute top-5 right-6 sm:top-8 sm:right-16 pointer-events-none z-10 flex flex-col items-center">
      <div className="relative">
        {/* Soft Blue Atmospheric Corona / Ozone Glow */}
        <div
          className="absolute -inset-4 rounded-full pointer-events-none opacity-80 blur-lg"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.6) 0%, rgba(37, 99, 235, 0.3) 60%, transparent 80%)',
          }}
        />

        {/* Planet Sphere */}
        <div
          className="w-20 h-20 sm:w-28 sm:h-28 rounded-full relative overflow-hidden shadow-[0_0_55px_rgba(56,189,248,0.5)]"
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
            className="absolute inset-0 opacity-75 mix-blend-screen"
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

      <span className="text-[9px] font-mono tracking-widest text-sky-200/60 uppercase mt-2.5 font-semibold">
        PLANET EARTH
      </span>
    </div>
  )
}

// ─── Distant Natural Moon Entity in Upper-Left ───────────────────────────────
function DistantMoon() {
  return (
    <div className="absolute top-8 left-8 sm:top-12 sm:left-20 pointer-events-none z-10 flex flex-col items-center opacity-85">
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

// ─── Inner Kiosk Controller: Desk by Space Window ────────────────────────────
function KioskTablet() {
  const pathname = usePathname() || '/'
  const router = useRouter()
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const matchedApp = appIcons.find((a) => `/${a.section}` === normalizedPath)
  const openApp = matchedApp ? matchedApp.section : null

  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
  // Power & Boot states: Initially OFF on '/', auto-ON + boot when deep-linked (e.g. /projects)
  const [powerOn, setPowerOn] = useState<boolean>(() => Boolean(openApp))
  const [isBooting, setIsBooting] = useState<boolean>(() => Boolean(openApp))
  const [isPoweringOff, setIsPoweringOff] = useState<boolean>(false)
  const [audioBlocked, setAudioBlocked] = useState<boolean>(false)
  const prevOpenAppRef = useRef<string | null>(openApp)
  const initialBootHandledRef = useRef<boolean>(false)

  const { soundEffects, setSoundEffects, deviceBrightness, darkMode } = useSystemSettings()

  const handleBootComplete = useCallback(() => {
    setIsBooting(false)
  }, [])

  const handleUnlockAudio = useCallback(async () => {
    const unlocked = await sounds.unlock()
    if (unlocked) {
      setAudioBlocked(false)
      if (isBooting && soundEffects) {
        sounds.playCrtOn()
      }
    }
  }, [isBooting, soundEffects])

  // On initial mount (e.g. direct deep link /contact), attempt CRT boot chime and track autoplay lock
  useEffect(() => {
    if (initialBootHandledRef.current) return
    initialBootHandledRef.current = true

    if (powerOn && isBooting) {
      const blocked = sounds.isBlocked()
      setAudioBlocked(blocked)
      if (soundEffects && !blocked) {
        sounds.playCrtOn()
      }
    }
  }, [powerOn, isBooting, soundEffects])

  // Unlock Web Audio on first user interaction when browser blocked autoplay
  useEffect(() => {
    if (!audioBlocked || !soundEffects) return

    const unlockOnGesture = () => {
      void handleUnlockAudio()
    }

    window.addEventListener('pointerdown', unlockOnGesture, { once: true, capture: true })
    window.addEventListener('keydown', unlockOnGesture, { once: true, capture: true })
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture, { capture: true })
      window.removeEventListener('keydown', unlockOnGesture, { capture: true })
    }
  }, [audioBlocked, soundEffects, handleUnlockAudio])

  // Auto-power ON and play boot sequence if navigating to a section route while powered OFF
  useEffect(() => {
    if (openApp && openApp !== prevOpenAppRef.current && !powerOn && !isPoweringOff) {
      setPowerOn(true)
      setIsBooting(true)
      const blocked = sounds.isBlocked()
      setAudioBlocked(blocked)
      if (soundEffects && !blocked) {
        sounds.playCrtOn()
      }
    }
    prevOpenAppRef.current = openApp
  }, [openApp, powerOn, isPoweringOff, soundEffects])

  const handleTogglePower = () => {
    void sounds.unlock().then((ok) => {
      if (ok) setAudioBlocked(false)
    })
    if (soundEffects) sounds.playPowerClick()

    if (!powerOn) {
      if (soundEffects) sounds.playCrtOn()
      setPowerOn(true)
      setIsBooting(true)
    } else {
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
    router.push('/')
  }, [soundEffects, router])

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
  }, [openApp, handleCloseApp])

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

      {/* Top Left Branding Logo */}
      {!isFullscreen && (
        <div className="absolute top-3 left-3 sm:top-5 sm:left-8 z-40 flex items-center gap-2">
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

      {/* ─── MAXIMIZED FULL-SCREEN MONITOR WITH APPLE LOGO ON THE STAND ─── */}
      <div className={`relative flex flex-col items-center z-20 ${isFullscreen ? 'w-full h-full' : 'pb-1 sm:pb-3'}`}>
        <div className={`relative flex items-center ${isFullscreen ? 'w-full h-full' : ''}`}>
          {/* Main Monitor Outer Housing */}
          <div
            className={`relative overflow-hidden flex flex-col ${
              isFullscreen
                ? 'w-full h-full rounded-none p-0 bg-transparent'
                : 'rounded-[16px] sm:rounded-[22px] p-1.5 sm:p-2.5 bg-[#1b202c]'
            }`}
            style={{
              width: isFullscreen ? '100vw' : 'min(1320px, 97vw)',
              height: isFullscreen ? '100vh' : 'min(820px, 90vh)',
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
                    <div className="w-14 h-14 rounded-full border border-amber-500/20 bg-amber-500/5 mx-auto flex items-center justify-center text-2xl text-amber-400 animate-pulse">
                      ⚡
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-amber-300/70 font-semibold">
                        System Standby
                      </p>
                      <p className="text-[11px] sm:text-xs font-mono text-slate-400 mt-1">
                        Power is OFF · Press the Apple button on the desk stand below to power on
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN ON STATE: Either Booting sequence OR Main Desktop */}
              {powerOn && (
                <>
                  {isBooting ? (
                    <BootSequence
                      onBootComplete={handleBootComplete}
                      audioBlocked={audioBlocked}
                      onUnlockAudio={handleUnlockAudio}
                    />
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
                    </>
                  )}
                </>
              )}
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

        {/* ─── HEAVY DUTY METALLIC MONITOR STAND WITH EMBEDDED APPLE BUTTON ─── */}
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

            {/* Stand Base Plate with Center Apple Power Button */}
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
              {/* Apple Power Button Directly on the Stand Footing */}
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

                {/* Stylized Apple Logo */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={`relative z-10 transition-transform duration-200 group-hover:scale-110 ${
                    powerOn ? 'drop-shadow-[0_0_8px_rgba(234,179,8,0.9)]' : 'opacity-80'
                  }`}
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.64 1.35-.57.66-1.06 1.73-.93 2.76 1 .08 2.03-.51 2.65-1.26z" />
                </svg>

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
                  <span>Click Apple logo on stand to turn ON</span>
                </div>
                {/* Arrow pointing down directly at the Apple power button on the stand base */}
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
