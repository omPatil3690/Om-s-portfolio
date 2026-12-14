'use client'

import { useState } from 'react'
import { projects } from '@/data/content'

function GitHubMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.25c-5.38 0-9.75 4.37-9.75 9.75 0 4.31 2.79 7.96 6.66 9.25.49.09.67-.21.67-.47 0-.23-.01-.99-.01-1.8-2.45.45-3.08-.6-3.28-1.15-.11-.28-.59-1.15-1-1.38-.34-.18-.83-.63-.01-.64.77-.01 1.32.71 1.5 1 .88 1.48 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.3-2.17-.25-4.44-1.09-4.44-4.82 0-1.06.38-1.94 1-2.62-.1-.25-.44-1.25.1-2.6 0 0 .82-.26 2.68 1a9.2 9.2 0 0 1 4.88 0c1.86-1.26 2.68-1 2.68-1 .54 1.35.2 2.35.1 2.6.62.68 1 1.55 1 2.62 0 3.74-2.28 4.57-4.46 4.81.35.3.66.89.66 1.8 0 1.3-.01 2.35-.01 2.68 0 .26.18.57.68.47A9.76 9.76 0 0 0 21.75 12c0-5.38-4.37-9.75-9.75-9.75z"
      />
    </svg>
  )
}

export default function SectionProjects() {
  const [selected, setSelected] = useState<string | null>(null)
  const project = projects.find((p) => p.id === selected)

  return (
    <div className="flex-1 relative overflow-hidden flex flex-col text-slate-200">
      {/* Project Grid View */}
      <div className={`app-screen h-full overflow-y-auto p-4 md:p-8 space-y-4 transition-transform duration-300 ${selected ? '-translate-x-full' : 'translate-x-0'}`}>
        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
          <p className="text-xs text-amber-400/80 font-mono">
            Out [Flagship Projects]: Click any cell to view methodology &amp; benchmarks.
          </p>
          <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
            {projects.length} Repositories
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="text-left bg-[#131722]/70 rounded-2xl p-4 md:p-5 border border-amber-500/20 hover:border-amber-400/60 transition-all hover:shadow-[0_4px_20px_rgba(234,179,8,0.15)] flex flex-col justify-between group"
            >
              <button
                type="button"
                onClick={() => setSelected(p.id)}
                className="text-left w-full flex-1 cursor-pointer outline-none"
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-2xl md:text-3xl flex-shrink-0 p-2 md:p-2.5 bg-[#1a2130] rounded-xl border border-amber-400/30 group-hover:border-amber-400/70 shadow-sm transition-colors">
                    {p.heroEmoji}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-amber-200 group-hover:text-amber-100 font-mono leading-snug">
                      {p.title}
                    </p>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                      {p.tagline}
                    </p>
                  </div>
                </div>
              </button>

              <div className="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-amber-500/15">
                <div className="flex flex-wrap gap-1.5 min-w-0">
                  {p.stack.slice(0, 3).map((t) => (
                    <span key={t} className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/25 px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold text-amber-300 hover:text-yellow-200 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 hover:border-amber-300/70 px-2.5 py-1 rounded-lg transition-all"
                    title={`Open ${p.title} on GitHub`}
                  >
                    <GitHubMark className="w-3.5 h-3.5" />
                    <span>GitHub ↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project detail overlay */}
      {project && (
        <div className={`absolute inset-0 bg-[#0c1017] app-screen overflow-y-auto transition-transform duration-300 ${selected ? 'translate-x-0' : 'translate-x-full'} p-4 md:p-8 space-y-5`}>
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="text-xs text-amber-300 font-mono flex items-center gap-1.5 hover:text-white bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                ← Back to Project Index
              </button>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-amber-200 hover:text-yellow-200 bg-gradient-to-b from-[#262015] to-[#13100b] border border-amber-400/45 hover:border-amber-300 px-3.5 py-1.5 rounded-lg shadow-[0_0_16px_rgba(245,158,11,0.2)] hover:shadow-[0_0_22px_rgba(245,158,11,0.4)] transition-all"
                >
                  <GitHubMark className="w-4 h-4 text-amber-400" />
                  <span>View on GitHub ↗</span>
                </a>
              )}
            </div>

            <div className="flex items-center gap-4 border-b border-amber-500/20 pb-4">
              <span className="text-3xl md:text-4xl p-2.5 md:p-3 bg-[#131722] rounded-2xl border border-amber-400/30 shadow-md flex-shrink-0">
                {project.heroEmoji}
              </span>
              <div className="min-w-0">
                <h2 className="text-base md:text-2xl font-bold text-amber-200 font-mono">{project.title}</h2>
                <p className="text-xs md:text-sm text-slate-300 mt-0.5">{project.tagline}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#131722]/80 rounded-2xl p-4 border border-amber-500/20 space-y-1.5">
                <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">Problem Statement</p>
                <p className="text-xs text-slate-300 leading-relaxed">{project.problem}</p>
              </div>

              <div className="bg-[#131722]/80 rounded-2xl p-4 border border-amber-500/20 space-y-1.5">
                <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">Methodology &amp; Approach</p>
                <p className="text-xs text-slate-300 leading-relaxed">{project.approach}</p>
              </div>
            </div>

            <div className="bg-[#131722]/80 rounded-2xl p-4 md:p-5 border border-amber-500/20 space-y-2.5">
              <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">Key Outcomes &amp; Benchmarks</p>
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
