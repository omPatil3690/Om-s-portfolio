import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { appIcons } from '@/data/apps'

interface SectionPageProps {
  params: {
    section: string
  }
}

export function generateStaticParams() {
  return appIcons.map((app) => ({
    section: app.section,
  }))
}

export function generateMetadata({ params }: SectionPageProps): Metadata {
  const app = appIcons.find((a) => a.section === params.section)
  if (!app) {
    return {
      title: 'Not Found — Om Patil Portfolio',
    }
  }

  const title = `${app.label} | Om Patil — CSE-AIML, IIIT Nagpur`
  const description = `${app.description} — Interactive Portfolio of Om Patil (CSE-AIML, IIIT Nagpur).`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default function SectionPage({ params }: SectionPageProps) {
  const exists = appIcons.some((a) => a.section === params.section)
  if (!exists) {
    notFound()
  }

  // Rendered inside persistent PortfolioShell -> DeviceFrame
  return null
}
