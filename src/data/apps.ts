// ─── App Icon Definitions ───────────────────────────────────────────────────
// Each icon = one section of the portfolio

export interface AppIcon {
  id: string
  label: string
  emoji: string         // shown as the icon image (replace with real images later)
  bgColor: string       // icon background gradient
  section: string       // section id to open
  description: string   // short subtitle shown in the app header
}

export const appIcons: AppIcon[] = [
  {
    id: '00',
    label: 'Home',
    emoji: '👨‍💻',
    bgColor: 'from-slate-700 to-slate-900',
    section: 'home',
    description: 'Om Patil · CSE-AIML · IIIT Nagpur',
  },
  {
    id: '01',
    label: 'Academic',
    emoji: '🎓',
    bgColor: 'from-blue-500 to-blue-700',
    section: 'academic',
    description: 'Journey & GPA timeline',
  },
  {
    id: '02',
    label: 'Exams',
    emoji: '📋',
    bgColor: 'from-indigo-500 to-purple-700',
    section: 'exams',
    description: 'Entrance exam ranks & scores',
  },
  {
    id: '03',
    label: 'Certifications',
    emoji: '🏆',
    bgColor: 'from-amber-400 to-orange-600',
    section: 'certifications',
    description: 'Verified credentials',
  },
  {
    id: '04',
    label: 'Experience',
    emoji: '💼',
    bgColor: 'from-emerald-500 to-teal-700',
    section: 'experience',
    description: 'Internships & roles',
  },
  {
    id: '05',
    label: 'Projects',
    emoji: '🚀',
    bgColor: 'from-orange-500 to-red-600',
    section: 'projects',
    description: 'Flagship builds',
  },
  {
    id: '06',
    label: 'Mini Projects',
    emoji: '⚡',
    bgColor: 'from-yellow-400 to-orange-500',
    section: 'mini-projects',
    description: 'Experiments & side builds',
  },
  {
    id: '07',
    label: 'Reading Room',
    emoji: '📚',
    bgColor: 'from-rose-400 to-pink-700',
    section: 'reading',
    description: 'Papers, books & takeaways',
  },
  {
    id: '08',
    label: 'Research',
    emoji: '🔬',
    bgColor: 'from-cyan-500 to-blue-700',
    section: 'research',
    description: 'Interests & directions',
  },
  {
    id: '09',
    label: 'Toolkit',
    emoji: '🛠',
    bgColor: 'from-violet-500 to-purple-800',
    section: 'toolkit',
    description: 'Languages, ML, GenAI, MLOps',
  },
  {
    id: '10',
    label: 'Contact',
    emoji: '✉️',
    bgColor: 'from-green-400 to-emerald-700',
    section: 'contact',
    description: 'Get in touch',
  },
  {
    id: '11',
    label: 'Settings',
    emoji: '⚙️',
    bgColor: 'from-gray-500 to-slate-800',
    section: 'settings',
    description: 'Wallpapers, Theme & Audio',
  },
]
