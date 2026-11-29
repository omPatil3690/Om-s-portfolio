'use client'

const educationTimeline = [
  {
    institution: 'Indian Institute of Information Technology, Nagpur',
    degree: 'B.Tech in Computer Science and Engineering (AIML)',
    period: '2023 – 2027',
    highlight: 'CGPA: 9.35 / 10 · Ranked in Top 1% of the batch',
    details: [
      'Core coursework: Deep Learning, Natural Language Processing, Computer Vision, Optimization in ML, Reinforcement Learning, High-Performance Computing (CUDA/OpenMP).',
      'Core Team Member (AI/ML) at Google Developer Groups (GDG), IIIT Nagpur.',
    ],
  },
  {
    institution: 'Dr. D.Y. Patil Shantiniketan School, Kolhapur',
    degree: 'AISSE (Class X)',
    period: '2021',
    highlight: 'Percentage: 98.6% · District Rank 1 (Kolhapur) · Top 1% in State',
    details: [
      'Two-time Gold Medalist in International Mathematics Olympiad.',
      'Active participant in debates and Model UN (Best Delegate Award, IIMUN).',
    ],
  },
]

export default function SectionAcademic() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-6 space-y-6">
      {/* Education Timeline */}
      <section>
        <h2 className="text-xs font-mono font-semibold text-text-muted uppercase tracking-widest mb-3.5">
          Academic Timeline
        </h2>
        <div className="relative pl-5 space-y-5">
          <div className="absolute left-1.5 top-2 bottom-2 w-px bg-black/10" />

          {educationTimeline.map((item, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[13px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-2 ring-white" />
              <div className="bg-content-alt rounded-2xl p-4 border border-black/5 space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-text-primary leading-tight">
                      {item.institution}
                    </h3>
                    <p className="text-xs text-text-secondary font-mono mt-0.5">{item.degree}</p>
                  </div>
                  <span className="text-[10px] font-mono text-text-muted bg-black/5 px-2 py-0.5 rounded-full flex-shrink-0">
                    {item.period}
                  </span>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-xl px-2.5 py-1.5">
                  <p className="text-xs font-semibold text-accent font-mono">{item.highlight}</p>
                </div>

                <ul className="space-y-1 pt-1">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-2 text-xs text-text-secondary leading-relaxed">
                      <span className="text-accent flex-shrink-0 mt-0.5">▸</span>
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
        <h2 className="text-xs font-mono font-semibold text-text-muted uppercase tracking-widest mb-2.5">
          Academic Distinction
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-content-alt rounded-2xl p-3 border border-black/5">
            <span className="text-xl">🥇</span>
            <p className="text-xs font-bold text-text-primary mt-1">Math Olympiad</p>
            <p className="text-[10px] text-text-muted mt-0.5">2x International Gold Medalist</p>
          </div>
          <div className="bg-content-alt rounded-2xl p-3 border border-black/5">
            <span className="text-xl">🎯</span>
            <p className="text-xs font-bold text-text-primary mt-1">Batch Standing</p>
            <p className="text-[10px] text-text-muted mt-0.5">Consistent Top 1% (9.35 CGPA)</p>
          </div>
        </div>
      </section>
    </div>
  )
}
