'use client'

import { useState } from 'react'

export default function SectionContact() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="app-screen flex-1 overflow-y-auto p-4 md:p-8 space-y-4 md:space-y-5 text-slate-200">
      <div className="text-center pt-1 md:pt-2 max-w-md mx-auto">
        <h2 className="text-base md:text-xl font-bold font-mono text-amber-200">In [Contact]: Let&apos;s Connect</h2>
        <p className="text-xs text-slate-300 mt-1 font-mono leading-relaxed">
          Open to research collaborations, AI engineering roles, and discussions on multimodal / distributed AI systems.
        </p>
      </div>

      {/* Direct Contact Cards */}
      <div className="space-y-3 max-w-2xl mx-auto">
        <div className="bg-[#131722]/80 rounded-2xl p-3.5 sm:p-4 border border-amber-500/25 flex flex-wrap items-center justify-between gap-2.5 shadow-md">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xl sm:text-2xl p-2 rounded-xl bg-amber-400/10 border border-amber-400/20 flex-shrink-0">✉️</span>
            <div className="min-w-0">
              <p className="text-[10px] font-mono text-amber-400/70 uppercase">Email Address</p>
              <a href="mailto:om.patil3690@gmail.com" className="text-xs sm:text-sm font-semibold text-amber-200 hover:text-white font-mono break-all">
                om.patil3690@gmail.com
              </a>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard('om.patil3690@gmail.com', 'email')}
            className="text-[11px] font-mono bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-3 py-1.5 rounded-lg text-amber-300 transition-colors cursor-pointer flex-shrink-0"
          >
            {copied === 'email' ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        <div className="bg-[#131722]/80 rounded-2xl p-3.5 sm:p-4 border border-amber-500/25 flex flex-wrap items-center justify-between gap-2.5 shadow-md">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xl sm:text-2xl p-2 rounded-xl bg-amber-400/10 border border-amber-400/20 flex-shrink-0">📞</span>
            <div className="min-w-0">
              <p className="text-[10px] font-mono text-amber-400/70 uppercase">Direct Phone</p>
              <a href="tel:+919518774620" className="text-xs sm:text-sm font-semibold text-amber-200 hover:text-white font-mono">
                +91 9518774620
              </a>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard('+919518774620', 'phone')}
            className="text-[11px] font-mono bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 px-3 py-1.5 rounded-lg text-amber-300 transition-colors cursor-pointer flex-shrink-0"
          >
            {copied === 'phone' ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Online Profiles */}
      <div className="max-w-2xl mx-auto pt-2">
        <p className="text-[10px] font-mono font-semibold text-amber-400/80 uppercase tracking-widest mb-3">
          Developer Profiles &amp; Repositories
        </p>
        <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-2.5 sm:gap-3">
          {[
            { label: 'GitHub', href: 'https://github.com/omPatil3690', icon: '🐙', handle: '@omPatil3690' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/om-patil-3690', icon: '💼', handle: 'in/om-patil-3690' },
            { label: 'LeetCode', href: 'https://leetcode.com/u/ompatil3690/', icon: '💻', handle: 'ompatil3690' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#131722]/80 rounded-2xl p-3.5 border border-amber-500/25 flex flex-col items-center gap-1.5 hover:border-amber-400/60 hover:shadow-[0_0_15px_rgba(234,179,8,0.2)] transition-all group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="text-xs font-semibold text-amber-200 font-mono">{item.label}</span>
              <span className="text-[9px] text-amber-400/60 font-mono truncate max-w-full">{item.handle}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Direct Email Action Button */}
      <div className="max-w-2xl mx-auto pt-2">
        <a
          href="mailto:om.patil3690@gmail.com?subject=Hello%20Om%20-%20From%20Portfolio"
          className="w-full bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-xs font-bold py-3.5 rounded-xl block text-center hover:from-amber-300 hover:to-yellow-400 transition-all shadow-[0_0_20px_rgba(234,179,8,0.35)] active:scale-98"
        >
          Send Email via Client →
        </a>
      </div>
    </div>
  )
}
