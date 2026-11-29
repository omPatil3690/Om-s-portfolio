'use client'

export default function SectionHome() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
      {/* Top Banner Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-content-alt rounded-2xl p-6 border border-black/5">
        {/* Profile Card */}
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-800 to-indigo-950 flex items-center justify-center text-3xl shadow-md border border-white/20">
            👨‍💻
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary tracking-tight">Om Patil</h1>
            <p className="text-xs text-text-secondary font-mono">B.Tech CSE (AIML) · IIIT Nagpur</p>
            <span className="inline-block mt-1 text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              CGPA 9.35 · Top 1% in Batch
            </span>
          </div>
        </div>

        {/* Narrative bio */}
        <div className="md:col-span-2 text-xs text-text-secondary leading-relaxed space-y-2 border-t md:border-t-0 md:border-l border-black/8 pt-4 md:pt-0 md:pl-6">
          <p>
            Building and researching at the frontier of{' '}
            <span className="font-semibold text-text-primary">Multimodal Vision-Language Models</span>,{' '}
            <span className="font-semibold text-text-primary">Federated AI</span>, and{' '}
            <span className="font-semibold text-text-primary">Agentic Systems</span>.
          </p>
          <p className="text-[11px] text-text-muted">
            Published author (*Journal of the European Association for Potato Research*), 2x International Math Olympiad Gold Medalist, and SIH 2025 National Finalist with an ISRO Special Mention Award.
          </p>
        </div>
      </div>

      {/* Key Metrics / Highlights 4-column row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'CGPA', value: '9.35', sub: 'Top 1% Batch', icon: '🎓' },
          { label: 'Olympiad', value: '2x Gold', sub: 'Math Olympiad', icon: '🥇' },
          { label: 'Class X', value: '98.6%', sub: 'District Rank 1', icon: '🎯' },
          { label: 'Hackathon', value: 'SIH 2025', sub: 'ISRO Award', icon: '🚀' },
        ].map((s) => (
          <div key={s.label} className="bg-content-alt rounded-2xl p-4 border border-black/5 flex items-center gap-3">
            <span className="text-2xl">{s.icon}</span>
            <div>
              <div className="text-base font-bold text-text-primary font-mono">{s.value}</div>
              <div className="text-[10px] text-text-muted">{s.sub}</div>
              <div className="text-[9px] font-semibold text-text-secondary uppercase tracking-wider">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Action / Social Link Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-black/5">
        <div className="flex gap-3">
          <a
            href="mailto:om.patil3690@gmail.com"
            className="bg-text-primary text-white text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-black/80 transition-colors shadow-sm"
          >
            Email Me
          </a>
          <a
            href="https://github.com/omPatil3690"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-text-primary text-text-primary text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-black/5 transition-colors"
          >
            GitHub Profile ↗
          </a>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-text-muted">
          <a href="https://linkedin.com/in/om-patil-3690" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary">
            LinkedIn ↗
          </a>
          <span>·</span>
          <a href="https://leetcode.com/u/ompatil3690/" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary">
            LeetCode ↗
          </a>
          <span>·</span>
          <span className="text-text-secondary">+91 9518774620</span>
        </div>
      </div>
    </div>
  )
}
