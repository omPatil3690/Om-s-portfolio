'use client'

export default function SectionHome() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-6 text-slate-200">
      {/* Top Banner: Jupyter Markdown Cell */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-center bg-[#131722]/80 rounded-2xl p-4 md:p-6 border border-amber-500/25 shadow-lg relative overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        {/* Profile Card */}
        <div className="flex flex-col items-center md:items-start gap-2.5 text-center md:text-left">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-yellow-600/10 flex items-center justify-center text-3xl sm:text-4xl shadow-md border border-amber-400/40 p-3">
            👨‍💻
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-amber-200 tracking-tight font-mono">Om Patil</h1>
            <p className="text-xs text-amber-400/70 font-mono mt-0.5">B.Tech CSE (AIML) · IIIT Nagpur</p>
            <span className="inline-block mt-1.5 text-[11px] font-mono font-semibold text-amber-300 bg-amber-400/15 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
              CGPA 9.35 · Top 1% in Batch
            </span>
          </div>
        </div>

        {/* Narrative bio */}
        <div className="md:col-span-2 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2.5 border-t md:border-t-0 md:border-l border-amber-500/15 pt-4 md:pt-0 md:pl-6">
          <p>
            Researching and engineering at the cutting edge of{' '}
            <span className="font-semibold text-amber-300">Multimodal Vision-Language Models</span>,{' '}
            <span className="font-semibold text-amber-300">Federated AI</span>, and{' '}
            <span className="font-semibold text-amber-300">Autonomous Agentic Systems</span>.
          </p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Published author (*Journal of the European Association for Potato Research*), 2x International Mathematics Olympiad Gold Medalist, and SIH 2025 National Finalist with an ISRO Special Mention Award.
          </p>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {[
          { label: 'CGPA', value: '9.35 / 10', sub: 'Top 1% Standing', icon: '🎓' },
          { label: 'Olympiad', value: '2x Gold', sub: 'Math Olympiads', icon: '🥇' },
          { label: 'Class X', value: '98.6%', sub: 'District Rank 1', icon: '🎯' },
          { label: 'Hackathon', value: 'SIH 2025', sub: 'ISRO Trophy', icon: '🚀' },
        ].map((s) => (
          <div key={s.label} className="bg-[#131722]/60 rounded-2xl p-3 sm:p-4 border border-amber-500/20 flex items-center gap-2.5 sm:gap-3.5 hover:border-amber-400/50 transition-colors">
            <span className="text-xl sm:text-2xl p-1.5 sm:p-2 rounded-xl bg-amber-400/10 border border-amber-400/20 flex-shrink-0">{s.icon}</span>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-amber-200 font-mono truncate">{s.value}</div>
              <div className="text-[9px] sm:text-[10px] text-amber-400/60 font-mono truncate">{s.sub}</div>
              <div className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Action / Social Link Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-amber-500/15">
        <div className="flex gap-3">
          <a
            href="mailto:om.patil3690@gmail.com"
            className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-xs font-bold px-5 py-2.5 rounded-xl hover:from-amber-300 hover:to-yellow-400 transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] active:scale-95"
          >
            Email Me →
          </a>
          <a
            href="https://github.com/omPatil3690"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-amber-400/40 text-amber-300 text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-amber-400/10 transition-colors"
          >
            GitHub Profile ↗
          </a>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-amber-400/60">
          <a href="https://www.linkedin.com/in/om-patil-a86ba6218" target="_blank" rel="noopener noreferrer" className="hover:text-amber-200">
            LinkedIn ↗
          </a>
          <span>·</span>
          <a href="https://leetcode.com/u/Om_Patil9966/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-200">
            LeetCode ↗
          </a>
          <span>·</span>
          <span className="text-amber-200/80">+91 9518774620</span>
        </div>
      </div>
    </div>
  )
}
