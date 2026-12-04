'use client'

import { useState } from 'react'

type ContactLogoType = 'email' | 'phone' | 'github' | 'linkedin' | 'leetcode'

function ContactLogo({ type, className = 'w-5 h-5' }: { type: ContactLogoType; className?: string }) {
  switch (type) {
    case 'email':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="3"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
          />
          <path
            d="M4.25 7l7.75 5.75L19.75 7"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'phone':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.6 4.2h2.7c.6 0 1.1.4 1.2 1l.6 2.8c.1.5-.1 1-.5 1.3l-1.5 1.1a11.5 11.5 0 0 0 4.5 4.5l1.1-1.5c.3-.4.8-.6 1.3-.5l2.8.6c.6.1 1 .6 1 1.2v2.7c0 .8-.7 1.5-1.5 1.4C10.5 19.3 4.7 13.5 5.2 5.7c-.1-.8.6-1.5 1.4-1.5z"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.25c-5.38 0-9.75 4.37-9.75 9.75 0 4.31 2.79 7.96 6.66 9.25.49.09.67-.21.67-.47 0-.23-.01-.99-.01-1.8-2.45.45-3.08-.6-3.28-1.15-.11-.28-.59-1.15-1-1.38-.34-.18-.83-.63-.01-.64.77-.01 1.32.71 1.5 1 .88 1.48 2.29 1.06 2.85.81.09-.63.34-1.06.62-1.3-2.17-.25-4.44-1.09-4.44-4.82 0-1.06.38-1.94 1-2.62-.1-.25-.44-1.25.1-2.6 0 0 .82-.26 2.68 1a9.2 9.2 0 0 1 4.88 0c1.86-1.26 2.68-1 2.68-1 .54 1.35.2 2.35.1 2.6.62.68 1 1.55 1 2.62 0 3.74-2.28 4.57-4.46 4.81.35.3.66.89.66 1.8 0 1.3-.01 2.35-.01 2.68 0 .26.18.57.68.47A9.76 9.76 0 0 0 21.75 12c0-5.38-4.37-9.75-9.75-9.75z"
          />
        </svg>
      )

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.25"
            y="3.25"
            width="17.5"
            height="17.5"
            rx="4"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
          />
          <circle cx="8" cy="8.25" r="1.15" fill="currentColor" />
          <path
            d="M8 11.25v5.5M12 16.75v-5.5m0 2c0-1.35 1-2 2.25-2 1.35 0 2.25.75 2.25 2.25v3.25"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M14.75 4.25L8.25 10.75a3.75 3.75 0 0 0 0 5.3l2.25 2.25a3.75 3.75 0 0 0 5.3 0l2.7-2.7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.25 13.25h6.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M11 7.9l3.75-3.65L17.5 7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
        </svg>
      )
  }
}

function GoldenLogoTile({ type, size = 'md' }: { type: ContactLogoType; size?: 'sm' | 'md' }) {
  const dims = size === 'sm' ? 'w-10 h-10 rounded-xl' : 'w-11 h-11 md:w-12 md:h-12 rounded-2xl'
  const iconDims = size === 'sm' ? 'w-5 h-5' : 'w-5 h-5 md:w-6 md:h-6'

  return (
    <div
      className={`
        ${dims} flex-shrink-0 relative overflow-hidden flex items-center justify-center
        bg-gradient-to-b from-[#262015] via-[#171410] to-[#0c0a08]
        text-amber-400 group-hover:text-yellow-300
        border border-amber-400/35 group-hover:border-amber-300/90
        ring-1 ring-inset ring-amber-300/15
        shadow-[0_4px_14px_rgba(0,0,0,0.45),inset_0_1px_10px_rgba(245,158,11,0.12)]
        group-hover:shadow-[0_0_24px_rgba(245,158,11,0.45),inset_0_1px_12px_rgba(251,191,36,0.22)]
        transition-all duration-200 group-hover:scale-110
      `}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-60 group-hover:opacity-90 transition-opacity"
        style={{
          background: 'radial-gradient(circle at 50% 35%, rgba(245, 158, 11, 0.22) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-2 right-2 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
      <ContactLogo
        type={type}
        className={`relative z-10 ${iconDims} drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]`}
      />
    </div>
  )
}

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
        <div className="group bg-[#131722]/80 rounded-2xl p-3.5 md:p-4 border border-amber-500/25 hover:border-amber-400/75 hover:shadow-[0_0_24px_rgba(245,158,11,0.22)] transition-all duration-200 flex flex-wrap items-center justify-between gap-2.5 shadow-md">
          <div className="flex items-center gap-3 min-w-0">
            <GoldenLogoTile type="email" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] font-mono text-amber-400/70 uppercase">Email Address</p>
              <a href="mailto:om.patil3690@gmail.com" className="text-xs md:text-sm font-semibold text-amber-200 hover:text-yellow-200 font-mono break-all transition-colors">
                om.patil3690@gmail.com
              </a>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard('om.patil3690@gmail.com', 'email')}
            className="text-[11px] font-mono bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 hover:border-amber-300/70 px-3 py-1.5 rounded-lg text-amber-300 transition-colors cursor-pointer flex-shrink-0"
          >
            {copied === 'email' ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        <div className="group bg-[#131722]/80 rounded-2xl p-3.5 md:p-4 border border-amber-500/25 hover:border-amber-400/75 hover:shadow-[0_0_24px_rgba(245,158,11,0.22)] transition-all duration-200 flex flex-wrap items-center justify-between gap-2.5 shadow-md">
          <div className="flex items-center gap-3 min-w-0">
            <GoldenLogoTile type="phone" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] font-mono text-amber-400/70 uppercase">Direct Phone</p>
              <a href="tel:+919518774620" className="text-xs md:text-sm font-semibold text-amber-200 hover:text-yellow-200 font-mono transition-colors">
                +91 9518774620
              </a>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard('+919518774620', 'phone')}
            className="text-[11px] font-mono bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 hover:border-amber-300/70 px-3 py-1.5 rounded-lg text-amber-300 transition-colors cursor-pointer flex-shrink-0"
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
        <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-2.5 md:gap-3">
          {(
            [
              { label: 'GitHub', href: 'https://github.com/omPatil3690', type: 'github', handle: '@omPatil3690' },
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/om-patil-a86ba6218', type: 'linkedin', handle: 'in/om-patil-a86ba6218' },
              { label: 'LeetCode', href: 'https://leetcode.com/u/Om_Patil9966/', type: 'leetcode', handle: 'Om_Patil9966' },
            ] as const
          ).map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#131722]/80 rounded-2xl p-4 border border-amber-500/25 flex flex-col items-center gap-2 hover:border-amber-300/85 hover:shadow-[0_0_28px_rgba(245,158,11,0.3)] hover:bg-[#181c28]/90 transition-all duration-200"
            >
              <GoldenLogoTile type={item.type} size="md" />
              <span className="text-xs font-semibold text-amber-200 group-hover:text-yellow-300 font-mono transition-colors">
                {item.label}
              </span>
              <span className="text-[9px] text-amber-400/65 group-hover:text-amber-300/90 font-mono truncate max-w-full transition-colors">
                {item.handle}
              </span>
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
