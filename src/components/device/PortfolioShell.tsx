'use client'

import { usePathname } from 'next/navigation'
import DeviceFrame from '@/components/device/DeviceFrame'
import { appIcons } from '@/data/apps'

const VALID_SECTIONS = new Set(appIcons.map((app) => app.section))

export default function PortfolioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/'
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
  const slug = normalizedPath === '/' ? null : normalizedPath.slice(1)
  const isPortfolioRoute = normalizedPath === '/' || (slug !== null && VALID_SECTIONS.has(slug))

  if (!isPortfolioRoute) {
    return <>{children}</>
  }

  return (
    <>
      <DeviceFrame />
      {children}
    </>
  )
}
