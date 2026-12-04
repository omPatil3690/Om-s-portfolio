'use client'

interface SectionIconProps {
  section: string
  className?: string
}

export default function SectionIcon({ section, className = 'w-6 h-6' }: SectionIconProps) {
  switch (section) {
    case 'home':
      // Precision terminal workspace badge
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="4"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
          />
          <path
            d="M7.5 10l2.75 2.25L7.5 14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 14.5h4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="17.25" cy="7.5" r="1" fill="currentColor" />
        </svg>
      )

    case 'academic':
      // Architectural mortarboard crest
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4.5L2.75 9.25 12 14l9.25-4.75L12 4.5z"
            className="fill-amber-400/28 stroke-current"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M6.25 11.25v4.5c0 1.65 2.57 3 5.75 3s5.75-1.35 5.75-3v-4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 9.5v5.25"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'exams':
      // Precision rank scorecard & delta check
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="4.5"
            y="3.5"
            width="15"
            height="17"
            rx="3"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
          />
          <path
            d="M8.5 8.75l1.5 1.5 3-3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 9.25h1.5M8.5 13.5h8M8.5 16.75h5.25"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'certifications':
      // Octagonal verified credential seal
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle
            cx="12"
            cy="9.5"
            r="5.5"
            className="fill-amber-400/28 stroke-current"
            strokeWidth="1.75"
          />
          <path
            d="M9.75 9.5l1.5 1.5 3-3"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 14.25L7.5 20.5l4.5-2.25 4.5 2.25-1.25-6.25"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'experience':
      // Crisp studio briefcase & structure
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.25"
            y="7.25"
            width="17.5"
            height="12.5"
            rx="3"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
          />
          <path
            d="M8.75 7.25V5.5A1.75 1.75 0 0 1 10.5 3.75h3A1.75 1.75 0 0 1 15.25 5.5v1.75"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M3.5 12.25h17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10.75 12.25h2.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'projects':
      // Isometric deployed architecture cube
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M4 7.5L12 12l8-4.5M12 12v9"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        </svg>
      )

    case 'mini-projects':
      // Precision high-voltage lab node / lightning geometry
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.25 3L5.75 13.25h5.5L10.5 21l7.75-10.5h-5.5L13.25 3z"
            className="fill-amber-400/30 stroke-current"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'reading':
      // Open architectural monograph
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.25c-2.25-1.5-5.5-1.75-8.25-.75v12.75c2.75-1 6-.75 8.25.75 2.25-1.5 5.5-1.75 8.25-.75V5.5c-2.75-1-6-.75-8.25.75z"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.25V19"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 9.25h2.75M6.5 12.25h2.75M14.75 9.25h2.75M14.75 12.25h2.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'research':
      // Precision orbital / neural atom reticle
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.75"
            transform="rotate(35 12 12)"
            className="fill-amber-400/25 stroke-current"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.75"
            transform="rotate(-35 12 12)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="2.25" className="fill-amber-400/30 stroke-current" strokeWidth="1.6" />
        </svg>
      )

    case 'toolkit':
      // Precision code brackets & modular hex
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 6.5L4 12l4.5 5.5M15.5 6.5L20 12l-4.5 5.5"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 5.25l-3 13.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'contact':
      // Crisp directional transmission plane
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.5 4.25L3.5 11.25l6.25 2.5L17.5 7l-5.25 8.75 4.5 3.75 3.75-15.25z"
            className="fill-amber-400/28 stroke-current"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9.75 13.75v4.5l2.5-2.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'settings':
    default:
      // Studio control sliders
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 7h15M4.5 12h15M4.5 17h15"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="9" cy="7" r="2.1" className="fill-[#0e131d] stroke-current" strokeWidth="1.75" />
          <circle cx="15.5" cy="12" r="2.1" className="fill-[#0e131d] stroke-current" strokeWidth="1.75" />
          <circle cx="10.5" cy="17" r="2.1" className="fill-[#0e131d] stroke-current" strokeWidth="1.75" />
        </svg>
      )
  }
}
