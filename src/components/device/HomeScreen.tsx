'use client'

import { appIcons } from '@/data/apps'

// ─── Single App Icon ─────────────────────────────────────────────────────────
interface AppIconProps {
  icon: (typeof appIcons)[0]
  onClick: (sectionId: string) => void
  index: number
}

function AppIconItem({ icon, onClick, index }: AppIconProps) {
  return (
    <button
      onClick={() => onClick(icon.section)}
      className="flex flex-col items-center gap-1.5 group icon-pressable"
      style={{ animationDelay: `${index * 40}ms` }}
      aria-label={`Open ${icon.label}`}
    >
      {/* Icon box */}
      <div
        className={`
          w-16 h-16 rounded-icon bg-gradient-to-br ${icon.bgColor}
          flex items-center justify-center text-2xl
          shadow-icon group-hover:shadow-icon-hover
          transition-all duration-200 group-hover:scale-105
        `}
      >
        {icon.emoji}
      </div>

      {/* Label */}
      <span className="text-[11px] font-medium text-text-primary text-center leading-tight max-w-[72px] truncate">
        {icon.label}
      </span>
    </button>
  )
}

// ─── Home Screen Grid ────────────────────────────────────────────────────────
interface HomeScreenProps {
  onOpenApp: (sectionId: string) => void
}

export default function HomeScreen({ onOpenApp }: HomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Welcome banner */}
      <div className="text-center pt-6 pb-4 px-4">
        <h1 className="text-sm font-semibold text-text-primary tracking-widest uppercase font-mono">
          ompatil.dev
        </h1>
        <p className="text-xs text-text-muted mt-0.5 font-mono">
          thank you for visiting
        </p>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px bg-black/8 mb-4" />

      {/* App grid — 3 columns */}
      <div className="flex-1 overflow-y-auto app-screen px-4 pb-4">
        <div className="grid grid-cols-3 gap-x-4 gap-y-6 px-2">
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
    </div>
  )
}
