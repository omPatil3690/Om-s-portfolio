'use client'

import { appIcons } from '@/data/apps'
import StatusBar from '@/components/device/StatusBar'
import NavBar from '@/components/device/NavBar'

// Section components
import SectionHome from '@/components/sections/SectionHome'
import SectionAcademic from '@/components/sections/SectionAcademic'
import SectionExams from '@/components/sections/SectionExams'
import SectionCertifications from '@/components/sections/SectionCertifications'
import SectionExperience from '@/components/sections/SectionExperience'
import SectionProjects from '@/components/sections/SectionProjects'
import SectionMiniProjects from '@/components/sections/SectionMiniProjects'
import SectionReading from '@/components/sections/SectionReading'
import SectionResearch from '@/components/sections/SectionResearch'
import SectionToolkit from '@/components/sections/SectionToolkit'
import SectionContact from '@/components/sections/SectionContact'
import SectionSettings from '@/components/sections/SectionSettings'

const SECTION_MAP: Record<string, React.ComponentType> = {
  home: SectionHome,
  academic: SectionAcademic,
  exams: SectionExams,
  certifications: SectionCertifications,
  experience: SectionExperience,
  projects: SectionProjects,
  'mini-projects': SectionMiniProjects,
  reading: SectionReading,
  research: SectionResearch,
  toolkit: SectionToolkit,
  contact: SectionContact,
  settings: SectionSettings,
}

interface AppScreenProps {
  sectionId: string
  onClose: () => void
}

export default function AppScreen({ sectionId, onClose }: AppScreenProps) {
  const SectionComponent = SECTION_MAP[sectionId]
  const appMeta = appIcons.find((a) => a.section === sectionId)

  if (!SectionComponent) return null

  return (
    <div className="w-full h-full flex flex-col overflow-hidden animate-slide-up">
      <StatusBar />

      {/* App header bar */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-3 bg-white/95 dark:bg-slate-800/95 border-b border-black/5 dark:border-white/10 flex-shrink-0">
        <div className="flex items-center gap-3">
          {/* App icon badge */}
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${appMeta?.bgColor || 'from-slate-700 to-slate-900'} flex items-center justify-center text-base shadow-sm border border-white/20`}>
            {appMeta?.emoji || '📱'}
          </div>
          <div>
            <p className="text-sm sm:text-base font-bold text-inherit leading-tight">{appMeta?.label}</p>
            <p className="text-[11px] sm:text-xs opacity-60 font-mono leading-tight">{appMeta?.description}</p>
          </div>
        </div>

        {/* Section ID and Quick Close Button */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] sm:text-xs font-mono font-semibold opacity-70 bg-black/5 dark:bg-white/10 px-2.5 py-1 rounded-full">
            SECTION {appMeta?.id}
          </span>
          <button
            onClick={onClose}
            className="text-xs font-mono opacity-60 hover:opacity-100 bg-black/5 dark:bg-white/10 hover:bg-black/10 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            title="Close app (or press ESC)"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Section content: Fill remaining height smoothly */}
      <div className="flex-1 w-full overflow-hidden flex flex-col bg-white dark:bg-slate-900">
        <SectionComponent />
      </div>

      <NavBar onBack={onClose} showBackButton />
    </div>
  )
}
