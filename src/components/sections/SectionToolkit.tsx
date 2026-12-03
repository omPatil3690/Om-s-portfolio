'use client'

import { toolkit } from '@/data/content'

export default function SectionToolkit() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-4 text-slate-200">
      <p className="text-xs text-amber-400/80 font-mono">
        Out [Technical Stack]: Core tools, libraries, and deep learning frameworks.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {toolkit.map((cat) => (
          <div key={cat.category} className="bg-[#131722]/80 rounded-2xl p-5 border border-amber-500/20 space-y-3 shadow-md hover:border-amber-400/40 transition-colors">
            <h3 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>{cat.category}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-mono font-medium px-2.5 py-1 rounded-lg bg-[#1a2130] text-amber-200 border border-amber-400/25 hover:border-amber-400/60 transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
