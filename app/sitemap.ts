export const dynamic = 'force-static'

import fs from 'fs'
import path from 'path'
import { getAllDrinks } from '@/lib/content'
import { getAllComparisons } from '@/lib/content'

const baseUrl = 'https://javahatch.com'

function getStaticAppRoutes(): string[] {
  const appDir = path.join(process.cwd(), 'app')
  const routes: string[] = []

  function scan(dir: string, routePath: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        // Skip Next.js internals and dynamic route folders
        if (entry.name.startsWith('_') || entry.name.startsWith('(') || entry.name.startsWith('[')) continue
        scan(path.join(dir, entry.name), `${routePath}/${entry.name}`)
      } else if (entry.name === 'page.tsx' || entry.name === 'page.ts') {
        routes.push(routePath || '/')
      }
    }
  }

  scan(appDir, '')
  return routes
}

export default function sitemap() {
  const staticRoutes = getStaticAppRoutes().map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.7,
  }))

  const drinks = getAllDrinks().map((drink: any) => ({
    url: `${baseUrl}/drinks/${drink.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const comparisons = getAllComparisons().map((comp: any) => ({
    url: `${baseUrl}/compare/${comp.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...drinks, ...comparisons]
}