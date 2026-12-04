'use client'

import Link from 'next/link'
import { appIcons } from '@/data/apps'
import { sounds } from '@/lib/sounds'
import { useSystemSettings } from '@/context/SystemSettingsContext'
import SectionIcon from '@/components/icons/SectionIcon'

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
      className="w-full min-w-0 flex flex-col items-center gap-1.5 md:gap-2 group icon-pressable outline-none focus:scale-105 transition-all"
      style={{ animationDelay: `${index * 25}ms` }}
      aria-label={`Open ${icon.label}`}
    >
      {/* Icon Card: Rich Brushed Gold Squircle with Luminous Section Logo */}
      <div
        className="
          w-12 h-12 md:w-[74px] md:h-[74px] rounded-[16px] md:rounded-[20px]
          bg-gradient-to-b from-[#262015] via-[#171410] to-[#0c0a08]
          flex items-center justify-center
          text-amber-400 group-hover:text-yellow-300
          border border-amber-400/35 group-hover:border-amber-300/90
          ring-1 ring-inset ring-amber-300/15
          shadow-[0_6px_20px_rgba(0,0,0,0.55),inset_0_1px_12px_rgba(245,158,11,0.12)]
          group-hover:shadow-[0_0_28px_rgba(245,158,11,0.45),inset_0_1px_14px_rgba(251,191,36,0.22)]
          transition-all duration-200 group-hover:scale-105 relative overflow-hidden
        "
      >
        {/* Radial warm gold spotlight inside tile */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-90 transition-opacity"
          style={{
            background: 'radial-gradient(circle at 50% 35%, rgba(245, 158, 11, 0.22) 0%, transparent 70%)',
          }}
        />
        <div className="absolute top-0 left-2 right-2 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
        <span className="hidden md:block absolute top-1.5 left-2 text-[8px] font-mono text-amber-400/65 group-hover:text-yellow-300 leading-none transition-colors">
          {icon.id}
        </span>
        <SectionIcon
          section={icon.section}
          className="relative z-10 w-5 h-5 md:w-8 md:h-8 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)] transform transition-transform duration-200 group-hover:scale-110"
        />
      </div>

      {/* Label */}
      <span className="w-full px-0.5 text-[10.5px] md:text-[13px] font-mono font-medium text-amber-200/90 group-hover:text-amber-300 text-center leading-tight tracking-tight truncate transition-colors">
        {icon.label}
      </span>
    </Link>
  )
}

export default function HomeScreen() {
  const { soundEffects } = useSystemSettings()

  return (
    <div className="flex-1 flex flex-col justify-between overflow-hidden py-2.5 md:py-5 px-3 md:px-8 bg-gradient-to-b from-[#0b0e14] via-[#0e121a] to-[#07090e]">
      {/* Centered Jupyter Gold Notebook Interactive Header */}
      <div className="max-w-2xl mx-auto w-full bg-[#131822]/90 border border-amber-500/30 rounded-2xl p-2.5 md:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] text-center relative overflow-hidden backdrop-blur-md flex-shrink-0">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_rgba(234,179,8,0.8)]" />

        {/* Notebook Prompt Cell indicator */}
        <div className="flex items-center justify-between pb-1.5 md:pb-2 mb-1.5 md:mb-2 border-b border-amber-500/10 text-[9px] md:text-[10px] font-mono text-amber-400/70">
          <span className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse flex-shrink-0" />
            <span className="truncate">In [3690]: portfolio.initialize()</span>
          </span>
          <span className="hidden md:inline text-amber-300/40 font-mono whitespace-nowrap">
            Python 3.11 · PyTorch 2.4
          </span>
        </div>

        <h1 className="text-[15px] md:text-2xl lg:text-3xl font-extrabold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 whitespace-nowrap">
          OM PATIL · PORTFOLIO
        </h1>
        <p className="text-[10px] md:text-sm text-amber-200/80 font-mono tracking-wide mt-0.5 md:mt-1 truncate">
          B.Tech CSE (AIML) @ IIIT Nagpur · 9.35 CGPA
        </p>
      </div>

      {/* App Grid — Fixed 3 columns inside iPhone (< md), 6 columns on Desktop (>= md) */}
      <div className="flex-1 min-h-0 flex flex-col my-1.5 md:my-4 overflow-y-auto app-screen">
        <div className="my-auto w-full max-w-[330px] md:max-w-4xl mx-auto grid grid-cols-3 md:grid-cols-6 gap-x-2 md:gap-x-8 gap-y-2.5 md:gap-y-6 items-start justify-items-center py-1">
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
      <div className="flex items-center justify-between px-2 md:px-3 text-[9px] md:text-[11px] text-amber-400/60 font-mono tracking-tight pb-0.5 border-t border-amber-500/10 pt-1.5 md:pt-2 flex-shrink-0">
        <span>● Kernel: Idle</span>
        <span className="hidden md:inline truncate max-w-[500px]">
          Multimodal Vision-Language · Federated Learning · SIH 2025 ISRO Finalist
        </span>
        <span>9.35/10 CGPA</span>
      </div>
    </div>
  )
}
