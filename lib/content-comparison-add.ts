// ============================================================
// Add these functions to your existing lib/content.ts file
// ============================================================
// They follow the same pattern as getDrinkBySlug / getAllDrinks.
// Comparison markdown files live in: content/comparisons/[slug]/[slug].md
// ============================================================

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const comparisonsDirectory = path.join(process.cwd(), 'content/comparisons')

export interface ComparisonFrontmatter {
  title: string
  slug: string
  seo_description: string
  left_drink_slug: string
  right_drink_slug: string
  intro?: string
  prep_a: string
  prep_b: string
  flavor_a?: string
  flavor_b?: string
  best_for_a: string
  best_for_b: string
  key_difference: string
  choose_a?: string[]
  choose_b?: string[]
}

export interface Comparison extends ComparisonFrontmatter {
  contentHtml: string
}

export function getAllComparisons(): ComparisonFrontmatter[] {
  const slugs = fs.readdirSync(comparisonsDirectory)
  return slugs
    .filter((slug) => fs.statSync(path.join(comparisonsDirectory, slug)).isDirectory())
    .map((slug) => {
      const fullPath = path.join(comparisonsDirectory, slug, `${slug}.md`)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      return data as ComparisonFrontmatter
    })
}

export async function getComparisonBySlug(slug: string): Promise<Comparison> {
  const fullPath = path.join(comparisonsDirectory, slug, `${slug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await remark().use(html).process(content)
  const contentHtml = processedContent.toString()

  return {
    ...(data as ComparisonFrontmatter),
    contentHtml,
  }
}
