'use client'

import { useState } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'

// ─── Device Frame (Tablet / Kiosk Style) ──────────────────────────────────────
export default function DeviceFrame() {
  const [openApp, setOpenApp] = useState<string | null>(null)

  return (
    // Outer canvas — olive/khaki background
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden select-none p-4 md:p-8"
      style={{
        backgroundColor: '#b8b562',
      }}
    >
      {/* Top Left Branding Logo (like reference image) */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20 flex items-center gap-2">
        <div className="border border-black/80 px-2 py-1 rounded bg-white/20 backdrop-blur-sm text-[11px] font-mono font-bold tracking-tighter text-black/80">
          OM / 3690
        </div>
      </div>

      {/* Right side W. Nominee badge (like reference image) */}
      <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white px-2 py-3 rounded-l-md text-[9px] font-mono tracking-widest uppercase items-center [writing-mode:vertical-rl] rotate-180 z-20">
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
            {/* Screen Inner Display */}
            <div
              className="relative w-full h-full flex flex-col overflow-hidden"
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: 'inset 0 0 8px rgba(0, 0, 0, 0.25)',
              }}
            >
              {!openApp ? (
                <div className="flex flex-col h-full animate-fade-in">
                  <StatusBar />
                  <HomeScreen onOpenApp={setOpenApp} />
                  <NavBar />
                </div>
              ) : (
                <AppScreen sectionId={openApp} onClose={() => setOpenApp(null)} />
              )}
            </div>
          </div>

          {/* Magnetic Card Reader / Side Dongle (authentic touch from reference) */}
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
            {/* Card slot groove */}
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

      {/* Speaker indicator in bottom right */}
      <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 text-black/60 hover:text-black transition-colors cursor-pointer text-sm">
        🔊
      </div>
    </div>
  )
}
