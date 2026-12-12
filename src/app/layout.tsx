import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import PortfolioShell from '@/components/device/PortfolioShell'
import './globals.css'

export const metadata: Metadata = {
  title: 'Om Patil — CSE-AIML, IIIT Nagpur | Portfolio',
  description:
    'Portfolio of Om Patil — B.Tech in CSE (AIML) at IIIT Nagpur (CGPA 9.35/10, Top 1%). Specializing in Deep Learning, Foundation Models, Multimodal AI, and Autonomous Agentic Systems. Published researcher & SIH 2025 ISRO Special Mention Awardee.',
  keywords: [
    'Om Patil',
    'IIIT Nagpur',
    'CSE AIML',
    'Deep Learning',
    'Foundation Models',
    'Multimodal AI',
    'Vision Transformers',
    'BLIP',
    'AI Engineer',
    'Agentic AI',
    'PyTorch',
  ],
  authors: [{ name: 'Om Patil', url: 'https://github.com/omPatil3690' }],
  creator: 'Om Patil',
  openGraph: {
    title: 'Om Patil — CSE-AIML, IIIT Nagpur',
    description: 'Applied AI & Multimodal Vision-Language Research · CGPA 9.35 · IIIT Nagpur',
    type: 'website',
    locale: 'en_US',
    siteName: 'Om Patil Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Om Patil — CSE-AIML, IIIT Nagpur',
    description: 'Applied AI & Multimodal Vision-Language Research · CGPA 9.35 · IIIT Nagpur',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>👨‍💻</text></svg>" />
      </head>
      <body>
        <PortfolioShell>{children}</PortfolioShell>
        <Analytics />
      </body>
    </html>
  )
}
