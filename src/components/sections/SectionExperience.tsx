'use client'

import { experiences } from '@/data/content'

export default function SectionExperience() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-6 space-y-4">
      <p className="text-xs text-text-muted font-mono">Internships, roles & professional experience.</p>
      <div className="relative pl-5 space-y-5">
        <div className="absolute left-1.5 top-2 bottom-2 w-px bg-black/10" />
        {experiences.map((exp, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[13px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
            <div className="bg-content-alt rounded-2xl p-4 border border-black/5">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <p className="text-sm font-bold text-text-primary">{exp.role}</p>
                  <p className="text-xs text-text-secondary font-mono">{exp.company}</p>
                  {exp.location && <p className="text-[10px] text-text-muted">{exp.location}</p>}
                </div>
                <span className="text-[10px] font-mono text-text-muted text-right flex-shrink-0 bg-black/5 px-2 py-1 rounded-full">
                  {exp.duration}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {exp.impact.map((bullet, j) => (
                  <li key={j} className="flex gap-2 text-xs text-text-secondary">
                    <span className="text-emerald-500 flex-shrink-0 mt-0.5">▸</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              {exp.stack && exp.stack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="text-[10px] font-mono bg-black/8 text-text-secondary px-2 py-0.5 rounded-full">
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
