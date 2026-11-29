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
      className="flex flex-col items-center gap-1.5 sm:gap-2 group icon-pressable outline-none focus:scale-105 transition-transform"
      style={{ animationDelay: `${index * 25}ms` }}
      aria-label={`Open ${icon.label}`}
    >
      {/* Icon Card (styled like rounded app icon) */}
      <div
        className={`
          w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${icon.bgColor}
          flex items-center justify-center text-xl sm:text-3xl
          shadow-[0_4px_12px_rgba(0,0,0,0.15)] group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)]
          transition-all duration-200 group-hover:scale-105 border border-white/20
        `}
      >
        {icon.emoji}
      </div>

      {/* Label */}
      <span className="text-[10px] sm:text-xs font-medium text-inherit text-center leading-tight tracking-tight max-w-[65px] sm:max-w-[85px] truncate">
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
    <div className="flex-1 flex flex-col justify-between overflow-hidden py-3 sm:py-5 px-3 sm:px-6">
      {/* Centered Receipt / Banner Header (matching reference image) */}
      <div className="max-w-xl mx-auto w-full bg-white/90 dark:bg-slate-800/90 border border-black/10 dark:border-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] text-center relative overflow-hidden transition-colors">
        <h1 className="text-base sm:text-2xl font-bold font-mono tracking-wider uppercase">
          OMPATIL.DEV
        </h1>
        <p className="text-[10px] sm:text-xs opacity-75 font-mono tracking-wide mt-0.5 sm:mt-1">
          THANK YOU FOR VISITING · CSE-AIML @ IIIT NAGPUR
        </p>

        {/* Small cursor / hand hint */}
        <div className="mt-1.5 text-[10px] sm:text-xs opacity-60 flex items-center justify-center gap-1 font-mono">
          <span>👆</span> <span>Select an app to explore</span>
        </div>
      </div>

      {/* Responsive App grid — 3 cols on small phones, 4 on small tablets, 6 on wider screens */}
      <div className="flex-1 flex items-center justify-center my-2 sm:my-4 overflow-y-auto app-screen">
        <div className="grid grid-cols-3 min-[480px]:grid-cols-4 sm:grid-cols-6 gap-x-3 sm:gap-x-6 gap-y-3 sm:gap-y-6 max-w-3xl mx-auto items-center justify-items-center">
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
      <div className="text-center text-[9px] sm:text-[10px] opacity-60 font-mono tracking-tight pb-0.5">
        CGPA 9.35 · Applied AI · Multimodal Vision-Language · Federated Learning
      </div>
    </div>
  )
}
