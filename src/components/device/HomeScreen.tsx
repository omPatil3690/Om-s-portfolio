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
      className="flex flex-col items-center gap-2 sm:gap-2.5 group icon-pressable outline-none focus:scale-105 transition-transform"
      style={{ animationDelay: `${index * 25}ms` }}
      aria-label={`Open ${icon.label}`}
    >
      {/* Icon Card (expanded proportions for large desktop/monitor format) */}
      <div
        className={`
          w-13 h-13 sm:w-16 sm:h-16 md:w-[70px] md:h-[70px] rounded-xl sm:rounded-2xl bg-gradient-to-br ${icon.bgColor}
          flex items-center justify-center text-2xl sm:text-3xl md:text-4xl
          shadow-[0_4px_14px_rgba(0,0,0,0.18)] group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.3)]
          transition-all duration-200 group-hover:scale-105 border border-white/20
        `}
      >
        {icon.emoji}
      </div>

      {/* Label */}
      <span className="text-[11px] sm:text-xs md:text-[13px] font-medium text-inherit text-center leading-tight tracking-tight max-w-[75px] sm:max-w-[95px] truncate">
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
    <div className="flex-1 flex flex-col justify-between overflow-hidden py-4 sm:py-6 px-4 sm:px-8">
      {/* Centered Receipt / Banner Header (matching reference image) */}
      <div className="max-w-2xl mx-auto w-full bg-white/95 dark:bg-slate-800/95 border border-black/10 dark:border-white/10 rounded-2xl p-4 sm:p-6 shadow-[0_4px_16px_rgba(0,0,0,0.06)] text-center relative overflow-hidden transition-colors">
        <h1 className="text-lg sm:text-2xl md:text-3xl font-bold font-mono tracking-wider uppercase">
          OMPATIL.DEV
        </h1>
        <p className="text-xs sm:text-sm opacity-80 font-mono tracking-wide mt-1">
          THANK YOU FOR VISITING · CSE-AIML @ IIIT NAGPUR
        </p>

        {/* Small cursor / hand hint */}
        <div className="mt-2 text-xs opacity-65 flex items-center justify-center gap-1.5 font-mono">
          <span>👆</span> <span>Select an app to explore portfolio</span>
        </div>
      </div>

      {/* Responsive App grid — expanded for larger monitor display */}
      <div className="flex-1 flex items-center justify-center my-3 sm:my-6 overflow-y-auto app-screen">
        <div className="grid grid-cols-3 min-[500px]:grid-cols-4 sm:grid-cols-6 gap-x-4 sm:gap-x-8 gap-y-4 sm:gap-y-7 max-w-4xl mx-auto items-center justify-items-center">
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
      <div className="text-center text-[10px] sm:text-xs opacity-70 font-mono tracking-tight pb-1">
        CGPA 9.35 · Applied AI · Multimodal Vision-Language · Federated Learning · ISRO SIH Finalist
      </div>
    </div>
  )
}
