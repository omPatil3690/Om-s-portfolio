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
    <div className="flex flex-col h-full animate-slide-up">
      <StatusBar />

      {/* App header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-black/5 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          {/* Mini icon */}
          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${appMeta?.bgColor || 'from-slate-700 to-slate-900'} flex items-center justify-center text-sm shadow-sm`}>
            {appMeta?.emoji || '📱'}
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary leading-tight">{appMeta?.label}</p>
            <p className="text-[10px] text-text-muted font-mono leading-tight">{appMeta?.description}</p>
          </div>
        </div>
        {/* ID badge */}
        <span className="text-[10px] font-mono font-semibold text-text-muted bg-black/5 px-2 py-0.5 rounded-full">
          {appMeta?.id}
        </span>
      </div>

      {/* Section content */}
      <div className="flex-1 overflow-hidden flex flex-col bg-white">
        <SectionComponent />
      </div>

      <NavBar onBack={onClose} showBackButton />
    </div>
  )
}
