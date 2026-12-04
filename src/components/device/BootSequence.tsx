'use client'

import { useState, useEffect, useRef } from 'react'
import { sounds } from '@/lib/sounds'
import { useSystemSettings } from '@/context/SystemSettingsContext'

interface BootSequenceProps {
  onBootComplete: () => void
}

export default function BootSequence({ onBootComplete }: BootSequenceProps) {
  const [filledBlocks, setFilledBlocks] = useState(0)
  const [secondsRemaining, setSecondsRemaining] = useState(4)
  const [isPaused, setIsPaused] = useState(false)
  const totalBlocks = 12
  const isPausedRef = useRef(false)
  isPausedRef.current = isPaused
  const { soundEffects } = useSystemSettings()

  useEffect(() => {
    if (soundEffects && filledBlocks > 0) {
      sounds.playBootTick(filledBlocks, totalBlocks)
    }
  }, [filledBlocks, soundEffects])

  useEffect(() => {
    // Total duration around 3.5 - 4 seconds
    const blockIntervalMs = 280

    const interval = setInterval(() => {
      if (isPausedRef.current) return

      setFilledBlocks((prev) => {
        const next = prev + 1
        // compute remaining seconds roughly
        const remaining = Math.max(0, Math.ceil(((totalBlocks - next) * blockIntervalMs) / 1000))
        setSecondsRemaining(remaining)

        if (next >= totalBlocks) {
          clearInterval(interval)
          setTimeout(() => {
            onBootComplete()
          }, 350)
        }
        return Math.min(next, totalBlocks)
      })
    }, blockIntervalMs)

    return () => clearInterval(interval)
  }, [onBootComplete])

  const handleSkip = () => {
    onBootComplete()
  }

  return (
    <div className="w-full h-full flex flex-col p-3 md:p-8 bg-[#090b10] select-none relative overflow-y-auto app-screen">
      {/* Perspective 3D Grid on Background like Reference */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(234, 179, 8, 0.25) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(234, 179, 8, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'perspective(400px) rotateX(45deg) translateY(-20px)',
        }}
      />

      {/* Floating subtle orange sparks/plus icons like reference */}
      <div className="absolute top-12 left-1/4 text-amber-500/30 text-xs font-mono pointer-events-none animate-pulse">+</div>
      <div className="absolute top-8 right-1/3 text-amber-500/40 text-xs font-mono pointer-events-none">+</div>
      <div className="absolute top-24 right-1/5 text-amber-500/25 text-xs font-mono pointer-events-none animate-pulse">◆</div>

      {/* ─── RETRO INTRO CARD (Matching Reference Image) ─── */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative z-10 max-w-xl w-full bg-[#15171d]/95 border border-white/10 rounded-xl p-4 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col space-y-4 md:space-y-6 text-left backdrop-blur-md my-auto mx-auto"
      >
        {/* Top Header: Photo Box + Name + Subtitle */}
        <div className="flex items-start gap-3 md:gap-5">
          {/* Avatar / Photo Frame (Notched Stamp Border like reference) */}
          <div className="relative flex-shrink-0 w-14 h-14 md:w-20 md:h-20 bg-[#1c202a] border-2 border-white/80 p-0.5 rounded-sm shadow-md overflow-hidden flex items-center justify-center">
            {/* Stamp decorative notches */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-1.5 bg-[#15171d] rounded-b-full border border-white/60" />
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-1.5 bg-[#15171d] rounded-t-full border border-white/60" />

            {/* Photo / Avatar Placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-3xl sm:text-4xl">
              👨‍💻
            </div>
          </div>

          {/* Name & Subtitle */}
          <div className="space-y-1 min-w-0">
            <h1 className="text-lg md:text-2xl font-serif font-bold text-white tracking-wide">
              Om Patil
            </h1>
            <p className="text-[9.5px] md:text-[11px] font-mono tracking-wider text-amber-400/90 uppercase font-medium leading-snug">
              APPLIED AI RESEARCHER · MULTIMODAL &amp; FEDERATED LEARNING · CSE (AI &amp; ML)
            </p>
          </div>
        </div>

        {/* Bio Paragraphs */}
        <div className="space-y-2.5 md:space-y-3 text-[11.5px] md:text-[13px] leading-relaxed text-slate-300">
          <p>
            I am an undergraduate at <span className="text-white font-semibold">IIIT Nagpur</span> studying how intelligent multimodal systems actually work — from training foundation vision-language models to investigating adversarial boundaries and decentralized federated learning.
          </p>
          <p className="text-[10.5px] md:text-xs text-slate-400 font-mono">
            IIIT Nagpur · B.Tech in Computer Science and Engineering, Artificial Intelligence and Machine Learning · Expected 2027 · CGPA 9.35/10
          </p>
        </div>

        {/* ─── RETRO 8-BIT SEGMENTED LOADING BAR ─── */}
        <div className="pt-1 md:pt-2 flex flex-col items-center space-y-2.5 md:space-y-3">
          {/* Pixelated "LOADING. ." Label */}
          <div className="text-amber-500 font-mono font-black text-xs md:text-sm tracking-[0.25em] uppercase select-none animate-pulse">
            LOADING . .
          </div>

          {/* Chunky Pixelated Outer Border Container */}
          <div className="w-full max-w-md h-8 md:h-11 border-2 md:border-3 border-amber-500 bg-[#0e1017] p-1 flex gap-1 rounded-sm shadow-[0_0_15px_rgba(234,179,8,0.3)]">
            {Array.from({ length: totalBlocks }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-full transition-all duration-150 ${
                  i < filledBlocks
                    ? 'bg-gradient-to-t from-amber-600 via-amber-500 to-amber-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]'
                    : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer controls: Pause hint + Skip button */}
        <div className="flex justify-between items-center text-[10px] md:text-[11px] font-mono pt-1 text-slate-400 gap-2">
          <span className="flex items-center gap-1.5">
            {isPaused ? (
              <span className="text-amber-400 font-bold">⏸ Paused (reading mode)</span>
            ) : (
              <span>Hold your pointer here to pause and keep reading. {secondsRemaining}s</span>
            )}
          </span>

          <button
            onClick={handleSkip}
            className="hover:text-amber-400 tracking-wider uppercase font-semibold underline underline-offset-2 transition-colors cursor-pointer"
          >
            SKIP
          </button>
        </div>
      </div>
    </div>
  )
}
