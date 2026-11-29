'use client'

import { toolkit } from '@/data/content'

const CAT_COLORS: Record<string, string> = {
  Languages: 'bg-blue-100 text-blue-700',
  'ML / DL': 'bg-orange-100 text-orange-700',
  'GenAI / LLM': 'bg-violet-100 text-violet-700',
  MLOps: 'bg-emerald-100 text-emerald-700',
  Web: 'bg-sky-100 text-sky-700',
}

export default function SectionToolkit() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-6 space-y-4">
      <p className="text-xs text-text-muted font-mono">Tools I reach for — by category.</p>
      {toolkit.map((cat) => (
        <div key={cat.category} className="bg-content-alt rounded-2xl p-4 border border-black/5">
          <h3 className="text-xs font-mono font-semibold text-text-muted uppercase tracking-widest mb-2.5">
            {cat.category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {cat.tools.map((tool) => (
              <span
                key={tool}
                className={`text-xs font-mono font-medium px-2.5 py-1 rounded-full ${
                  CAT_COLORS[cat.category] || 'bg-black/8 text-text-secondary'
                }`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
