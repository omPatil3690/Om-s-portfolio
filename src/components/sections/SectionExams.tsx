'use client'

import { exams } from '@/data/content'

export default function SectionExams() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      <p className="text-xs text-text-muted font-mono">
        Entrance exam results & competitive rankings.
      </p>
      <div className="space-y-3">
        {exams.map((exam, i) => (
          <div key={i} className="bg-content-alt rounded-2xl p-4 border border-black/5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-semibold text-text-primary">{exam.name}</p>
                <p className="text-xs text-text-muted font-mono mt-0.5">{exam.year}</p>
              </div>
              {exam.rank && (
                <div className="text-right">
                  <p className="text-lg font-bold text-accent font-mono">#{exam.rank}</p>
                  <p className="text-[10px] text-text-muted">rank</p>
                </div>
              )}
            </div>
            {exam.percentile && (
              <div className="mt-2.5">
                <div className="flex justify-between text-[10px] text-text-muted mb-1">
                  <span>Percentile</span>
                  <span className="font-mono font-semibold">{exam.percentile}%ile</span>
                </div>
                <div className="h-1.5 bg-black/8 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-orange-400 rounded-full"
                    style={{ width: `${exam.percentile}%` }}
                  />
                </div>
              </div>
            )}
            {exam.score && (
              <p className="text-xs text-text-secondary mt-1.5 font-mono">Score: {exam.score}</p>
            )}
            {exam.note === 'TODO' && (
              <p className="text-[10px] text-text-muted mt-1 italic">
                Fill in content.ts with your actual result
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
