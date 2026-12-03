'use client'

const educationTimeline = [
  {
    institution: 'Indian Institute of Information Technology, Nagpur',
    degree: 'B.Tech in Computer Science and Engineering (AIML)',
    period: '2023 – 2027',
    highlight: 'CGPA: 9.35 / 10 · Ranked in Top 1% of the batch',
    details: [
      'Specialized Coursework: Deep Learning, Natural Language Processing, Computer Vision, Optimization in ML, Reinforcement Learning, High-Performance Computing (CUDA/OpenMP).',
      'Leadership: Core Team Member (AI/ML) at Google Developer Groups (GDG), IIIT Nagpur.',
    ],
  },
  {
    institution: 'Dr. D.Y. Patil Shantiniketan School, Kolhapur',
    degree: 'AISSE (Class X)',
    period: '2021',
    highlight: 'Percentage: 98.6% · District Rank 1 (Kolhapur) · Top 1% in State',
    details: [
      'Academic Honors: Two-time Gold Medalist in International Mathematics Olympiad.',
      'Extracurriculars: Best Delegate Award at IIMUN Model United Nations.',
    ],
  },
]

export default function SectionAcademic() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 text-slate-200">
      {/* Education Timeline */}
      <section>
        <h2 className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-widest mb-4">
          Academic Track Record
        </h2>
        <div className="relative pl-5 space-y-5">
          <div className="absolute left-1.5 top-2 bottom-2 w-[2px] bg-amber-500/20" />

          {educationTimeline.map((item, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[14px] top-2 w-3 h-3 rounded-full bg-amber-400 ring-4 ring-[#0b0e14] shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
              <div className="bg-[#131722]/80 rounded-2xl p-5 border border-amber-500/20 space-y-2.5 shadow-md">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-base font-bold text-amber-200 font-mono leading-tight">
                      {item.institution}
                    </h3>
                    <p className="text-xs text-amber-400/80 font-mono mt-0.5">{item.degree}</p>
                  </div>
                  <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 rounded-full flex-shrink-0">
                    {item.period}
                  </span>
                </div>

                <div className="bg-amber-400/10 border border-amber-400/30 rounded-xl px-3 py-1.5 inline-block">
                  <p className="text-xs font-semibold text-amber-300 font-mono">{item.highlight}</p>
                </div>

                <ul className="space-y-1.5 pt-1">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-slate-300 leading-relaxed">
                      <span className="text-amber-400 font-bold font-mono">▸</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Highlights */}
      <section>
        <h2 className="text-xs font-mono font-semibold text-amber-400 uppercase tracking-widest mb-3">
          Key Distinctions
        </h2>
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-[#131722]/60 rounded-2xl p-4 border border-amber-500/20 flex items-center gap-3">
            <span className="text-3xl p-2 rounded-xl bg-amber-400/10 border border-amber-400/20">🥇</span>
            <div>
              <p className="text-xs font-bold text-amber-200 font-mono">Math Olympiad</p>
              <p className="text-[11px] text-slate-400 mt-0.5">2x International Gold Medalist</p>
            </div>
          </div>
          <div className="bg-[#131722]/60 rounded-2xl p-4 border border-amber-500/20 flex items-center gap-3">
            <span className="text-3xl p-2 rounded-xl bg-amber-400/10 border border-amber-400/20">🎯</span>
            <div>
              <p className="text-xs font-bold text-amber-200 font-mono">Academic Standing</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Top 1% in Batch (9.35 CGPA)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
