'use client'

import { useState } from 'react'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'
import HomeScreen from '@/components/device/HomeScreen'
import AppScreen from '@/components/device/AppScreen'

// ─── Device Frame ─────────────────────────────────────────────────────────────
export default function DeviceFrame() {
  const [openApp, setOpenApp] = useState<string | null>(null)

  return (
    // Outer page — OS background
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden select-none"
      style={{ background: 'linear-gradient(135deg, #c4be68 0%, #a8a44a 50%, #b8b562 100%)' }}
    >
      {/* Subtle grid texture on background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Device outer shell */}
      <div
        className="relative z-10 flex"
        style={{
          filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.45))',
        }}
      >
        {/* Left — volume buttons placeholder */}
        <div className="flex flex-col gap-3 justify-center mr-1 opacity-0 pointer-events-none" aria-hidden>
          <div className="w-1 h-8 bg-device-bezel rounded-full" />
          <div className="w-1 h-8 bg-device-bezel rounded-full" />
        </div>

        {/* Device body */}
        <div
          className="relative overflow-hidden"
          style={{
            width: 'min(380px, 90vw)',
            height: 'min(680px, 92dvh)',
            background: '#1c1c1c',
            borderRadius: '36px',
            padding: '12px',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(0,0,0,0.5)',
          }}
        >
          {/* Screen */}
          <div
            className="relative overflow-hidden h-full flex flex-col"
            style={{
              background: '#f5f5f0',
              borderRadius: '26px',
              overflow: 'hidden',
            }}
          >
            {/* When no app is open — show home screen */}
            {!openApp && (
              <div className="flex flex-col h-full animate-fade-in">
                <StatusBar />
                <HomeScreen onOpenApp={setOpenApp} />
                <NavBar />
              </div>
            )}

            {/* When an app is open */}
            {openApp && (
              <AppScreen sectionId={openApp} onClose={() => setOpenApp(null)} />
            )}
          </div>
        </div>

        {/* Right — power button + volume */}
        <div className="flex flex-col gap-3 justify-center ml-1">
          {/* Power button */}
          <div
            className="w-1.5 h-10 rounded-full"
            style={{ background: '#2a2a2a', boxShadow: 'inset 0 0 0 0.5px rgba(255,255,255,0.1)' }}
          />
          {/* Volume up */}
          <div
            className="w-1.5 h-7 rounded-full"
            style={{ background: '#2a2a2a', boxShadow: 'inset 0 0 0 0.5px rgba(255,255,255,0.1)' }}
          />
          {/* Volume down */}
          <div
            className="w-1.5 h-7 rounded-full"
            style={{ background: '#2a2a2a', boxShadow: 'inset 0 0 0 0.5px rgba(255,255,255,0.1)' }}
          />
        </div>
      </div>

      {/* Subtle name watermark on background */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center select-none pointer-events-none">
        <p className="text-xs font-mono font-semibold text-black/20 tracking-widest uppercase">
          om patil · portfolio
        </p>
      </div>
    </div>
  )
}
