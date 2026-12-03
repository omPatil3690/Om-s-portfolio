'use client'

import { researchInterests } from '@/data/content'

const THEME_COLORS = [
  'from-cyan-500 to-blue-700',
  'from-violet-500 to-purple-800',
  'from-emerald-500 to-teal-700',
  'from-rose-400 to-pink-700',
]

export default function SectionResearch() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      <p className="text-xs text-text-muted font-mono">
        Research themes I&apos;m actively curious about.
      </p>
      <div className="space-y-3">
        {researchInterests.map((r, i) => (
          <div key={i} className="bg-content-alt rounded-2xl p-4 border border-black/5">
            <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${THEME_COLORS[i % THEME_COLORS.length]} mb-2.5`} />
            <h3 className="text-sm font-bold text-text-primary">{r.theme}</h3>
            <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">{r.description}</p>
            {r.relatedProjects && r.relatedProjects.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {r.relatedProjects.map((p) => (
                  <span key={p} className="text-[10px] font-mono bg-black/8 text-text-muted px-2 py-0.5 rounded-full">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
