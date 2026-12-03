'use client'

import { useState } from 'react'
import { miniProjects } from '@/data/content'

const ALL_TAGS = ['All', 'GenAI', 'ML', 'DL', 'Web', 'Other']

export default function SectionMiniProjects() {
  const [activeTag, setActiveTag] = useState('All')

  const filtered = miniProjects.filter(
    (p) => activeTag === 'All' || p.tags.includes(activeTag)
  )

  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      {/* Tag filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {ALL_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`flex-shrink-0 text-[10px] font-mono font-semibold px-3 py-1.5 rounded-full transition-all ${
              activeTag === tag
                ? 'bg-accent text-white shadow-sm'
                : 'bg-black/8 text-text-muted hover:bg-black/12'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="space-y-3">
        {filtered.map((p, i) => (
          <div key={i} className="bg-content-alt rounded-2xl p-4 border border-black/5">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-sm font-semibold text-text-primary">{p.title}</p>
                <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{p.description}</p>
              </div>
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer"
                  className="text-text-muted hover:text-text-primary flex-shrink-0 text-sm">
                  🐙
                </a>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {p.tags.map((tag) => (
                <span key={tag} className="text-[10px] font-mono bg-accent/10 text-accent px-2 py-0.5 rounded-full">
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
