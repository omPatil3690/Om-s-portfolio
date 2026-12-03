import { MetadataRoute } from 'next'
import { appIcons } from '@/data/apps'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ompatil.dev'
  const lastModified = new Date()

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...appIcons.map((app) => ({
      url: `${baseUrl}/${app.section}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
