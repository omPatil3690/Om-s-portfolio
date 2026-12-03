'use client'

import { certifications } from '@/data/content'

export default function SectionCertifications() {
  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
      <p className="text-xs text-text-muted font-mono">Verified credentials & courses completed.</p>
      <div className="space-y-3">
        {certifications.map((cert, i) => (
          <div key={i} className="bg-content-alt rounded-2xl p-4 border border-black/5">
            <div className="flex justify-between items-start gap-2">
              <div className="flex-1">
                <p className="text-sm font-semibold text-text-primary leading-snug">{cert.title}</p>
                <p className="text-xs text-text-secondary font-mono mt-0.5">{cert.issuer}</p>
                <p className="text-[10px] text-text-muted mt-0.5">{cert.date}</p>
              </div>
              <span className="text-2xl flex-shrink-0">🏆</span>
            </div>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-accent font-semibold font-mono mt-2 hover:underline"
              >
                Verify ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
