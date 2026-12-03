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
    <div className="w-full h-full flex flex-col overflow-hidden bg-[#0c1017] text-slate-100 animate-slide-up">
      <StatusBar />

      {/* Jupyter Notebook Cell Header Bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 sm:px-8 py-2.5 sm:py-3 bg-[#111622] border-b border-amber-500/20 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Cell Number Prompt */}
          <span className="text-[10px] sm:text-xs font-mono font-bold text-amber-400 bg-amber-400/10 border border-amber-400/30 px-1.5 sm:px-2 py-0.5 rounded flex-shrink-0">
            In [{appMeta?.id}]:
          </span>

          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg sm:text-xl flex-shrink-0">{appMeta?.emoji}</span>
            <div className="min-w-0">
              <p className="text-xs sm:text-base font-bold text-amber-200 tracking-tight leading-tight truncate">{appMeta?.label}</p>
              <p className="text-[10px] sm:text-xs text-amber-400/60 font-mono leading-tight truncate">{appMeta?.description}</p>
            </div>
          </div>
        </div>

        {/* Section Execution Badge & Close Button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="hidden sm:inline-block text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full">
            ● Executed in 12ms
          </span>
          <button
            onClick={onClose}
            className="text-[11px] sm:text-xs font-mono text-amber-300 hover:text-white bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-2 sm:px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            title="Close section (or press ESC)"
          >
            ✕ Close
          </button>
        </div>
      </div>

      {/* Section Content Viewport with Notebook Left Gold Rule */}
      <div className="flex-1 w-full overflow-hidden flex flex-col bg-[#0b0e14] relative">
        {/* Subtle Jupyter Gold Glow Accent */}
        <div className="absolute top-0 left-0 bottom-0 w-[2.5px] bg-gradient-to-b from-amber-400 via-amber-500 to-yellow-600 shadow-[0_0_8px_rgba(234,179,8,0.7)]" />
        <SectionComponent />
      </div>

      <NavBar onBack={onClose} showBackButton />
    </div>
  )
}
