'use client'

import { useState } from 'react'
import { miniProjects } from '@/data/content'

const ALL_TAGS = ['All', 'GenAI', 'Web']

export default function SectionMiniProjects() {
  const [activeTag, setActiveTag] = useState('All')

  const filtered = miniProjects.filter(
    (p) => activeTag === 'All' || p.tags.includes(activeTag)
  )

  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 md:p-8 space-y-4 text-slate-200">
      {/* Header & Tag filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`flex-shrink-0 text-[10px] font-mono font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer border ${
                activeTag === tag
                  ? 'bg-amber-400 text-black border-amber-300 shadow-[0_0_12px_rgba(234,179,8,0.35)]'
                  : 'bg-[#131722] text-amber-300/80 border-amber-500/20 hover:border-amber-400/60'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
          {filtered.length} Builds
        </span>
      </div>

      {/* Mini Projects Grid */}
      <div className="space-y-3">
        {filtered.map((p) => (
          <div
            key={p.title}
            className="bg-[#131722]/75 rounded-2xl p-4 md:p-5 border border-amber-500/20 hover:border-amber-400/60 hover:shadow-[0_4px_20px_rgba(234,179,8,0.12)] transition-all space-y-3"
          >
            <div className="flex flex-wrap justify-between items-start gap-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-sm md:text-base font-bold font-mono text-amber-200 leading-snug">
                  {p.title}
                </p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {p.description}
                </p>
                {p.highlights && p.highlights.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {p.highlights.map((item, idx) => (
                      <li key={idx} className="flex gap-1.5 text-[11px] text-slate-300/90 leading-relaxed">
                        <span className="text-amber-400 font-mono flex-shrink-0">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {(p.demo || p.github) && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-black bg-amber-400 hover:bg-amber-300 px-2.5 py-1 rounded-lg shadow-[0_0_12px_rgba(234,179,8,0.3)] transition-all"
                    >
                      <span>Live ↗</span>
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-amber-300 hover:text-yellow-200 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 hover:border-amber-300/70 px-2.5 py-1 rounded-lg transition-all"
                    >
                      <span>GitHub ↗</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-amber-500/15">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/25 px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
