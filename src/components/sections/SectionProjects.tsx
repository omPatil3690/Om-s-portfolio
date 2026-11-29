'use client'

import { useState } from 'react'
import { projects } from '@/data/content'

export default function SectionProjects() {
  const [selected, setSelected] = useState<string | null>(null)
  const project = projects.find((p) => p.id === selected)

  return (
    <div className="flex-1 relative overflow-hidden flex flex-col">
      {/* Project Grid View (2-column grid on tablet) */}
      <div className={`app-screen h-full overflow-y-auto p-6 md:p-8 space-y-4 transition-transform duration-300 ${selected ? '-translate-x-full' : 'translate-x-0'}`}>
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-text-muted font-mono">Flagship Projects — click any card for architecture & results.</p>
          <span className="text-[10px] font-mono text-text-muted bg-black/5 px-2.5 py-1 rounded-full">{projects.length} Total</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className="text-left bg-content-alt rounded-2xl p-4 sm:p-5 border border-black/5 hover:border-accent/40 transition-all hover:shadow-md active:scale-[0.99] icon-pressable flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3">
                  <span className="text-3xl flex-shrink-0 p-2 bg-white rounded-xl border border-black/5 shadow-sm">{p.heroEmoji}</span>
                  <div>
                    <p className="text-sm font-bold text-text-primary leading-snug">{p.title}</p>
                    <p className="text-xs text-text-secondary mt-1 line-clamp-2 leading-relaxed">{p.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-black/5">
                {p.stack.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] font-mono bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project detail overlay */}
      {project && (
        <div className={`absolute inset-0 bg-white app-screen overflow-y-auto transition-transform duration-300 ${selected ? 'translate-x-0' : 'translate-x-full'} p-6 md:p-8`}>
          <div className="max-w-3xl mx-auto space-y-5">
            <button
              onClick={() => setSelected(null)}
              className="text-xs text-text-muted font-mono flex items-center gap-1.5 hover:text-text-primary bg-black/5 px-3 py-1.5 rounded-lg transition-colors"
            >
              ← Back to all projects
            </button>

            <div className="flex items-center gap-4">
              <span className="text-4xl p-3 bg-content-alt rounded-2xl border border-black/5">{project.heroEmoji}</span>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-text-primary">{project.title}</h2>
                <p className="text-xs sm:text-sm text-text-secondary mt-0.5">{project.tagline}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-content-alt rounded-2xl p-4 border border-black/5 space-y-1">
                <p className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-widest">Problem Statement</p>
                <p className="text-xs text-text-secondary leading-relaxed">{project.problem}</p>
              </div>

              <div className="bg-content-alt rounded-2xl p-4 border border-black/5 space-y-1">
                <p className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-widest">Methodology & Approach</p>
                <p className="text-xs text-text-secondary leading-relaxed">{project.approach}</p>
              </div>
            </div>

            <div className="bg-content-alt rounded-2xl p-4 sm:p-5 border border-black/5 space-y-2">
              <p className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-widest">Key Outcomes & Metrics</p>
              <ul className="space-y-1.5">
                {project.results.map((r, i) => (
                  <li key={i} className="flex gap-2 text-xs text-text-secondary leading-relaxed">
                    <span className="text-accent flex-shrink-0 font-bold">✓</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.map((t) => (
                <span key={t} className="text-[10px] font-mono bg-accent/10 text-accent px-2.5 py-1 rounded-full font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
