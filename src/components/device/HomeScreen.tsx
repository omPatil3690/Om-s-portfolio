'use client'

import { appIcons } from '@/data/apps'
import { sounds } from '@/lib/sounds'

interface AppIconProps {
  icon: (typeof appIcons)[0]
  onClick: (sectionId: string) => void
  index: number
}

function AppIconItem({ icon, onClick, index }: AppIconProps) {
  const handleClick = () => {
    sounds.playTap()
    onClick(icon.section)
  }

  return (
    <button
      onClick={handleClick}
      className="flex flex-col items-center gap-2 group icon-pressable outline-none focus:scale-105 transition-transform"
      style={{ animationDelay: `${index * 30}ms` }}
      aria-label={`Open ${icon.label}`}
    >
      {/* Icon Card (rounded rectangle aesthetic like tablet OS) */}
      <div
        className={`
          w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${icon.bgColor}
          flex items-center justify-center text-2xl sm:text-3xl
          shadow-[0_4px_12px_rgba(0,0,0,0.15)] group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)]
          transition-all duration-200 group-hover:scale-105 border border-white/20
        `}
      >
        {icon.emoji}
      </div>

      {/* Label */}
      <span className="text-[11px] sm:text-xs font-medium text-text-primary text-center leading-tight tracking-tight max-w-[80px] sm:max-w-[90px] truncate">
        {icon.label}
      </span>
    </button>
  )
}

interface HomeScreenProps {
  onOpenApp: (sectionId: string) => void
}

export default function HomeScreen({ onOpenApp }: HomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col justify-between overflow-hidden bg-[#fafaf8] py-4 sm:py-6 px-6">
      {/* Centered Receipt / Banner Header (matching reference image) */}
      <div className="max-w-xl mx-auto w-full bg-white/95 border border-black/10 rounded-2xl p-4 sm:p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] text-center relative overflow-hidden">
        {/* Subtle texture / watermark */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

        <h1 className="text-xl sm:text-2xl font-bold font-mono tracking-wider text-text-primary uppercase">
          OMPATIL.DEV
        </h1>
        <p className="text-[11px] sm:text-xs text-text-secondary font-mono tracking-wide mt-1">
          THANK YOU FOR VISITING · CSE-AIML @ IIIT NAGPUR
        </p>

        {/* Small cursor / hand hint */}
        <div className="mt-2 text-xs text-text-muted flex items-center justify-center gap-1 font-mono">
          <span>👆</span> <span>Select an app to explore</span>
        </div>
      </div>

      {/* App grid — 6 columns on tablet landscape */}
      <div className="flex-1 flex items-center justify-center my-3 sm:my-5 overflow-y-auto app-screen">
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-x-4 sm:gap-x-6 gap-y-5 sm:gap-y-6 max-w-3xl mx-auto items-center justify-items-center">
          {appIcons.map((icon, i) => (
            <AppIconItem
              key={icon.id}
              icon={icon}
              onClick={onOpenApp}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* Bottom status note */}
      <div className="text-center text-[10px] text-text-muted font-mono tracking-tight pb-1">
        CGPA 9.35 · Applied AI · Multimodal Vision-Language · Federated Learning
      </div>
    </div>
  )
}
