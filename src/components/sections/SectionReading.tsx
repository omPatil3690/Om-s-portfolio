'use client'

import { readings } from '@/data/content'

const TYPE_EMOJI: Record<string, string> = {
  paper: '📄',
  book: '📗',
  article: '🔗',
}

export default function SectionReading() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      <p className="text-xs text-text-muted font-mono">
        Papers & books I&apos;ve read — and what they actually changed for me.
      </p>
      <div className="space-y-3">
        {readings.map((r, i) => (
          <div key={i} className="bg-content-alt rounded-2xl p-4 border border-black/5">
            <div className="flex gap-3 items-start">
              <span className="text-xl flex-shrink-0">{TYPE_EMOJI[r.type]}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary leading-snug">{r.title}</p>
                <p className="text-[10px] text-text-muted font-mono mt-0.5">{r.author}{r.year ? ` · ${r.year}` : ''}</p>
                {/* Opinionated takeaway */}
                <div className="mt-2 pl-2 border-l-2 border-accent">
                  <p className="text-xs text-text-secondary italic leading-relaxed">{r.takeaway}</p>
                </div>
                {r.link && (
                  <a href={r.link} target="_blank" rel="noopener noreferrer"
                    className="inline-block text-[10px] text-accent font-mono font-semibold mt-2 hover:underline">
                    Read ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
