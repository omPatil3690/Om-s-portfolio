'use client'

import { useState } from 'react'
import { researchWorks, researchInterests } from '@/data/content'

export default function SectionResearch() {
  const [expandedId, setExpandedId] = useState<string | null>(researchWorks[0]?.id ?? null)

  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 md:p-8 space-y-6 text-slate-200">
      {/* ─── Section 1: Research Experience & Studies ─── */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-widest">
            Research Experience &amp; Experimental Studies
          </h2>
          <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-0.5 rounded-full">
            {researchWorks.length} Study
          </span>
        </div>

        {researchWorks.map((work) => {
          const isExpanded = expandedId === work.id

          return (
            <div
              key={work.id}
              className="bg-[#131722]/85 rounded-2xl p-4 md:p-6 border border-amber-500/25 shadow-lg space-y-4 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/70 to-transparent" />

              {/* Title Header + GitHub */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base md:text-lg font-bold font-mono text-amber-200 leading-tight">
                      {work.title}
                    </h3>
                    <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2 py-0.5 rounded-full">
                      {work.year}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-amber-400/80 mt-1 leading-snug">
                    {work.subtitle}
                  </p>
                </div>

                {work.github && (
                  <a
                    href={work.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-amber-200 hover:text-yellow-200 bg-[#1a2130] hover:bg-amber-400/15 border border-amber-400/35 hover:border-amber-300 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <span>GitHub ↗</span>
                  </a>
                )}
              </div>

              {/* Abstract / Summary */}
              <p className="text-xs md:text-[13px] text-slate-300 leading-relaxed">
                {work.summary}
              </p>

              {/* Highlight Benchmark Results Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {work.metrics.map((m) => (
                  <div
                    key={m.experiment}
                    className="bg-[#0b0e15]/90 rounded-xl p-3.5 border border-amber-500/20 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-amber-400/75 uppercase tracking-wider truncate">
                        {m.resolution}
                      </span>
                      <span className="text-sm md:text-base font-extrabold font-mono text-amber-300">
                        {m.result}
                      </span>
                    </div>
                    <p className="text-xs font-bold font-mono text-slate-100 leading-snug">
                      {m.experiment}
                    </p>
                    <p className="text-[10.5px] font-mono text-amber-300/70">
                      {m.scope}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-relaxed pt-0.5">
                      {m.takeaway}
                    </p>
                  </div>
                ))}
              </div>

              {/* Key Achievements */}
              <ul className="space-y-1.5 pt-1">
                {work.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2 text-xs text-slate-300 leading-relaxed">
                    <span className="text-amber-400 font-bold font-mono flex-shrink-0">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Toggle Detailed Architecture, Classes, XAI & Pipeline */}
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-amber-500/15">
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {work.stack.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/25 px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : work.id)}
                  className="mt-2 text-[11px] font-mono font-semibold text-amber-300 hover:text-yellow-200 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-3 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  {isExpanded ? 'Hide Technical Details ▴' : 'Inspect Pipeline, XAI & Classes ▾'}
                </button>
              </div>

              {isExpanded && (
                <div className="pt-3 border-t border-amber-500/15 space-y-4 animate-fade-in">
                  {/* 8 Diagnostic Categories */}
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-widest">
                      Diagnostic Categories (8 Classes)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {work.diagnosticClasses.map((cls) => (
                        <span
                          key={cls}
                          className="text-[10px] font-mono bg-[#0b0e15] text-slate-300 border border-white/10 px-2.5 py-1 rounded-lg"
                        >
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pipeline + Models + XAI Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-[#0b0e15]/80 rounded-xl p-3.5 border border-white/10 space-y-2">
                      <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-wider">
                        End-to-End Pipeline
                      </p>
                      <ul className="space-y-1.5">
                        {work.pipeline.map((step, idx) => (
                          <li key={idx} className="text-[11px] text-slate-300 leading-relaxed flex gap-1.5">
                            <span className="text-amber-400 font-mono">{idx + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0b0e15]/80 rounded-xl p-3.5 border border-white/10 space-y-2">
                      <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-wider">
                        Models &amp; Benchmarks
                      </p>
                      <ul className="space-y-1.5">
                        {work.modelsExplored.map((model, idx) => (
                          <li key={idx} className="text-[11px] text-slate-300 leading-relaxed flex gap-1.5">
                            <span className="text-amber-400">▸</span>
                            <span>{model}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0b0e15]/80 rounded-xl p-3.5 border border-white/10 space-y-2">
                      <p className="text-[10px] font-mono font-semibold text-amber-400 uppercase tracking-wider">
                        Explainable AI (XAI) &amp; NLG
                      </p>
                      <ul className="space-y-1.5">
                        {work.xaiAndNlg.map((xai, idx) => (
                          <li key={idx} className="text-[11px] text-slate-300 leading-relaxed flex gap-1.5">
                            <span className="text-amber-400">▸</span>
                            <span>{xai}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </section>

      {/* ─── Section 2: Active Research Directions ─── */}
      <section className="space-y-3">
        <h2 className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-widest">
          Active Research Directions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {researchInterests.map((r, i) => (
            <div
              key={i}
              className="bg-[#131722]/75 rounded-2xl p-4 border border-amber-500/20 hover:border-amber-400/50 transition-colors space-y-2"
            >
              <div className="w-8 h-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500" />
              <h3 className="text-sm font-bold font-mono text-amber-200 leading-snug">{r.theme}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{r.description}</p>
              {r.relatedProjects && r.relatedProjects.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {r.relatedProjects.map((p) => (
                    <span
                      key={p}
                      className="text-[10px] font-mono bg-amber-400/10 text-amber-300 border border-amber-400/25 px-2 py-0.5 rounded-full"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
