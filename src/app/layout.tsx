import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Om Patil — CSE-AIML, IIIT Nagpur',
  description:
    'Portfolio of Om Patil — 4th-year CSE-AIML student at IIIT Nagpur. Applied & Generative AI, GPA 9.35.',
  openGraph: {
    title: 'Om Patil — CSE-AIML, IIIT Nagpur',
    description: 'Applied & Generative AI · GPA 9.35 · IIIT Nagpur',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
