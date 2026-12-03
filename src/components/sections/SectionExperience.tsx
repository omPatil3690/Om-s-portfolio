'use client'

import { experiences } from '@/data/content'

export default function SectionExperience() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-5 text-slate-200">
      <p className="text-xs text-amber-400/80 font-mono">
        Out [Work History]: Industry engineering roles & technical community leadership.
      </p>

      <div className="relative pl-5 space-y-6">
        <div className="absolute left-1.5 top-2 bottom-2 w-[2px] bg-amber-500/20" />

        {experiences.map((exp, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[14px] top-2 w-3 h-3 rounded-full bg-amber-400 ring-4 ring-[#0b0e14] shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
            <div className="bg-[#131722]/80 rounded-2xl p-5 border border-amber-500/20 space-y-3 shadow-md">
              <div className="flex justify-between items-start gap-2 flex-wrap sm:flex-nowrap">
                <div>
                  <h3 className="text-base font-bold text-amber-200 font-mono leading-tight">{exp.role}</h3>
                  <p className="text-xs text-amber-400/80 font-mono mt-0.5">{exp.company}</p>
                  {exp.location && <p className="text-[10px] text-slate-400 font-mono">{exp.location}</p>}
                </div>
                <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full flex-shrink-0">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2 pt-1 border-t border-amber-500/10">
                {exp.impact.map((bullet, j) => (
                  <li key={j} className="flex gap-2.5 text-xs text-slate-300 leading-relaxed">
                    <span className="text-amber-400 font-bold font-mono">▸</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {exp.stack && exp.stack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/20 px-2.5 py-0.5 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
