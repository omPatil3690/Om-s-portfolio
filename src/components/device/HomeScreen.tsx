'use client'

import Link from 'next/link'
import { appIcons } from '@/data/apps'
import { sounds } from '@/lib/sounds'
import { useSystemSettings } from '@/context/SystemSettingsContext'

interface AppIconProps {
  icon: (typeof appIcons)[0]
  soundEffects: boolean
  index: number
}

function AppIconItem({ icon, soundEffects, index }: AppIconProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && soundEffects) {
      sounds.playTap()
      sounds.playOpen()
    }
  }

  return (
    <Link
      href={`/${icon.section}`}
      onClick={handleClick}
      className="flex flex-col items-center gap-2 group icon-pressable outline-none focus:scale-105 transition-all"
      style={{ animationDelay: `${index * 25}ms` }}
      aria-label={`Open ${icon.label}`}
    >
      {/* Icon Card: Sleek Jupyter Dark Slate with Golden Inset Highlight */}
      <div
        className="
          w-12 h-12 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] rounded-2xl
          bg-gradient-to-b from-[#1c2230] to-[#0e131d]
          flex items-center justify-center text-2xl sm:text-3xl md:text-[34px]
          border border-amber-500/20 group-hover:border-amber-400/80
          shadow-[0_4px_16px_rgba(0,0,0,0.4)] group-hover:shadow-[0_0_24px_rgba(234,179,8,0.35)]
          transition-all duration-200 group-hover:scale-105 relative overflow-hidden
        "
      >
        {/* Subtle Gold Shimmer across top border */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent opacity-80" />
        <span className="transform transition-transform group-hover:scale-110 duration-200">{icon.emoji}</span>
      </div>

      {/* Label */}
      <span className="text-[11px] sm:text-xs md:text-[13px] font-mono font-medium text-amber-100/90 group-hover:text-amber-300 text-center leading-tight tracking-tight max-w-[80px] sm:max-w-[100px] truncate transition-colors">
        {icon.label}
      </span>
    </Link>
  )
}

export default function HomeScreen() {
  const { soundEffects } = useSystemSettings()

  return (
    <div className="flex-1 flex flex-col justify-between overflow-hidden py-3 sm:py-6 px-3 sm:px-8 bg-gradient-to-b from-[#0b0e14] via-[#0e121a] to-[#07090e]">
      {/* Centered Jupyter Gold Notebook Interactive Header */}
      <div className="max-w-2xl mx-auto w-full bg-[#131822]/90 border border-amber-500/30 rounded-2xl p-3 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] text-center relative overflow-hidden backdrop-blur-md flex-shrink-0">
        {/* Jupyter Gold Edge Glow */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_rgba(234,179,8,0.8)]" />

        {/* Notebook Prompt Cell indicator */}
        <div className="flex items-center justify-between pb-1.5 sm:pb-2 mb-1.5 sm:mb-2 border-b border-amber-500/10 text-[9px] sm:text-[10px] font-mono text-amber-400/70">
          <span className="flex items-center gap-1.5 truncate">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse flex-shrink-0" />
            <span className="truncate">In [3690]: portfolio.initialize()</span>
          </span>
          <span className="hidden sm:inline text-amber-300/40 font-mono">Python 3.11 · PyTorch 2.4</span>
        </div>

        <h1 className="text-base sm:text-2xl md:text-3xl font-extrabold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">
          OM PATIL · PORTFOLIO
        </h1>
        <p className="text-[10px] sm:text-sm text-amber-200/80 font-mono tracking-wide mt-0.5 sm:mt-1">
          B.Tech in CSE (AIML) @ IIIT Nagpur · CGPA 9.35/10
        </p>

        {/* Instruction pill */}
        <div className="mt-2 inline-flex items-center gap-1.5 sm:gap-2 bg-amber-400/10 border border-amber-400/25 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-mono text-amber-300">
          <span>⚡</span>
          <span>Tap any module below to inspect</span>
        </div>
      </div>

      {/* App Grid — 3-col on mobile phone, 6-col on widescreen */}
      <div className="flex-1 min-h-0 flex items-center justify-center my-2 sm:my-5 overflow-y-auto app-screen">
        <div className="grid grid-cols-3 min-[520px]:grid-cols-4 md:grid-cols-6 gap-x-3 sm:gap-x-8 gap-y-3 sm:gap-y-6 max-w-4xl mx-auto items-center justify-items-center py-1">
          {appIcons.map((icon, i) => (
            <AppIconItem
              key={icon.id}
              icon={icon}
              soundEffects={soundEffects}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* Bottom status note: Kernel Ready */}
      <div className="flex items-center justify-between px-2 sm:px-3 text-[9px] sm:text-[11px] text-amber-400/60 font-mono tracking-tight pb-0.5 border-t border-amber-500/10 pt-1.5 sm:pt-2 flex-shrink-0">
        <span>● Kernel: Idle</span>
        <span className="hidden md:inline truncate max-w-[500px]">Multimodal Vision-Language · Federated Learning · SIH 2025 ISRO Finalist</span>
        <span>9.35/10 CGPA</span>
      </div>
    </div>
  )
}
