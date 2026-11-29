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
    <div className="app-screen flex-1 overflow-y-auto p-6 space-y-5">
      <div className="text-center pt-2">
        <h2 className="text-base font-bold text-text-primary">Let&apos;s Connect</h2>
        <p className="text-xs text-text-secondary mt-1 max-w-[260px] mx-auto">
          Open to research collaborations, AI engineering roles, and discussions on multimodal / distributed AI.
        </p>
      </div>

      {/* Direct Contact Cards */}
      <div className="space-y-2.5">
        <div className="bg-content-alt rounded-2xl p-3.5 border border-black/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✉️</span>
            <div>
              <p className="text-[10px] font-mono text-text-muted uppercase">Email</p>
              <a href="mailto:om.patil3690@gmail.com" className="text-xs font-semibold text-text-primary hover:text-accent font-mono">
                om.patil3690@gmail.com
              </a>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard('om.patil3690@gmail.com', 'email')}
            className="text-[10px] font-mono bg-black/5 hover:bg-black/10 px-2 py-1 rounded-lg text-text-secondary transition-colors"
          >
            {copied === 'email' ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        <div className="bg-content-alt rounded-2xl p-3.5 border border-black/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📞</span>
            <div>
              <p className="text-[10px] font-mono text-text-muted uppercase">Phone</p>
              <a href="tel:+919518774620" className="text-xs font-semibold text-text-primary hover:text-accent font-mono">
                +91 9518774620
              </a>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard('+919518774620', 'phone')}
            className="text-[10px] font-mono bg-black/5 hover:bg-black/10 px-2 py-1 rounded-lg text-text-secondary transition-colors"
          >
            {copied === 'phone' ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Online Profiles */}
      <div>
        <p className="text-[10px] font-mono font-semibold text-text-muted uppercase tracking-widest mb-2.5">
          Profiles & Links
        </p>
        <div className="grid grid-cols-3 gap-2.5">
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
              className="bg-content-alt rounded-2xl p-3 border border-black/5 flex flex-col items-center gap-1 hover:border-accent/30 hover:shadow-sm transition-all"
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[11px] font-semibold text-text-primary">{item.label}</span>
              <span className="text-[8px] text-text-muted font-mono truncate max-w-full">{item.handle}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Direct Email Action Button */}
      <div className="pt-2">
        <a
          href="mailto:om.patil3690@gmail.com?subject=Hello%20Om%20-%20From%20Portfolio"
          className="w-full bg-text-primary text-white text-xs font-semibold py-3 rounded-xl block text-center hover:bg-black/85 active:scale-[0.98] transition-all shadow-sm"
        >
          Send Email via Client →
        </a>
      </div>
    </div>
  )
}
