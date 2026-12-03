'use client'

import { useState } from 'react'
import { projects } from '@/data/content'

export default function SectionProjects() {
  const [selected, setSelected] = useState<string | null>(null)
  const project = projects.find((p) => p.id === selected)

  return (
    <div className="flex-1 relative overflow-hidden flex flex-col text-slate-200">
      {/* Project Grid View */}
      <div className={`app-screen h-full overflow-y-auto p-4 sm:p-6 md:p-8 space-y-4 transition-transform duration-300 ${selected ? '-translate-x-full' : 'translate-x-0'}`}>
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-amber-400/80 font-mono">
            Out [Flagship Projects]: Click any cell to view methodology & benchmarks.
          </p>
          <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
            {projects.length} Repositories
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelected(p.id)}
              className="text-left bg-[#131722]/70 rounded-2xl p-5 border border-amber-500/20 hover:border-amber-400/60 transition-all hover:shadow-[0_4px_20px_rgba(234,179,8,0.15)] active:scale-[0.99] icon-pressable flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <span className="text-3xl flex-shrink-0 p-2.5 bg-[#1a2130] rounded-xl border border-amber-400/30 group-hover:border-amber-400/70 shadow-sm transition-colors">
                    {p.heroEmoji}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-amber-200 group-hover:text-amber-100 font-mono leading-snug">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      {p.tagline}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-amber-500/15">
                {p.stack.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/25 px-2 py-0.5 rounded-full">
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
        <div className={`absolute inset-0 bg-[#0c1017] app-screen overflow-y-auto transition-transform duration-300 ${selected ? 'translate-x-0' : 'translate-x-full'} p-4 sm:p-6 md:p-8 space-y-5`}>
          <div className="max-w-3xl mx-auto space-y-5">
            <button
              onClick={() => setSelected(null)}
              className="text-xs text-amber-300 font-mono flex items-center gap-1.5 hover:text-white bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              ← Back to Project Index
            </button>

            <div className="flex items-center gap-4 border-b border-amber-500/20 pb-4">
              <span className="text-4xl p-3 bg-[#131722] rounded-2xl border border-amber-400/30 shadow-md">
                {project.heroEmoji}
              </span>
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-amber-200 font-mono">{project.title}</h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{project.tagline}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#131722]/80 rounded-2xl p-4 border border-amber-500/20 space-y-1.5">
                <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">Problem Statement</p>
                <p className="text-xs text-slate-300 leading-relaxed">{project.problem}</p>
              </div>

              <div className="bg-[#131722]/80 rounded-2xl p-4 border border-amber-500/20 space-y-1.5">
                <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">Methodology & Approach</p>
                <p className="text-xs text-slate-300 leading-relaxed">{project.approach}</p>
              </div>
            </div>

            <div className="bg-[#131722]/80 rounded-2xl p-4 sm:p-5 border border-amber-500/20 space-y-2.5">
              <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">Key Outcomes & Benchmarks</p>
              <ul className="space-y-1.5">
                {project.results.map((r, i) => (
                  <li key={i} className="flex gap-2 text-xs text-slate-300 leading-relaxed">
                    <span className="text-amber-400 flex-shrink-0 font-bold font-mono">In [{i}]:</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.map((t) => (
                <span key={t} className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-full font-medium">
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
