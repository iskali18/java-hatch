import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import slug from 'remark-slug'
import headingId from 'remark-heading-id'
import remarkGfm from 'remark-gfm'

const contentDirectory = path.join(process.cwd(), 'content')

// ─── Markdown processor ───────────────────────────────────────────────────────

async function processMarkdown(content: string) {
  const processedContent = await remark()
    .use(slug)
    .use(headingId)
    .use(remarkGfm)
    .use(html)
    .process(content)
  return processedContent.toString()
}

// ─── Drinks ───────────────────────────────────────────────────────────────────

export async function getDrinkBySlug(drinkSlug: string) {
  const fullPath = path.join(contentDirectory, 'drinks', `${drinkSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const contentHtml = await processMarkdown(content)
  return { slug: drinkSlug, contentHtml, ...data }
}

export function getAllDrinks() {
  const drinksDirectory = path.join(contentDirectory, 'drinks')
  if (!fs.existsSync(drinksDirectory)) return []
  const fileNames = fs.readdirSync(drinksDirectory)
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const drinkSlug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(drinksDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      return { slug: drinkSlug, ...data }
    })
}

export function getDrinksByLevel(level: 'seeker' | 'navigator' | 'adventurer') {
  return getAllDrinks().filter((drink: any) => drink.level === level)
}

// ─── Comparisons ─────────────────────────────────────────────────────────────
// Files live at: content/compare/[slug].md

const comparisonsDirectory = path.join(contentDirectory, 'compare')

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
  if (!fs.existsSync(comparisonsDirectory)) return []
  const fileNames = fs.readdirSync(comparisonsDirectory)
  return fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const fullPath = path.join(comparisonsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data } = matter(fileContents)
      return data as ComparisonFrontmatter
    })
}

export async function getComparisonBySlug(compSlug: string): Promise<Comparison> {
  const fullPath = path.join(comparisonsDirectory, `${compSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const contentHtml = await processMarkdown(content)
  return { ...(data as ComparisonFrontmatter), contentHtml }
}

// ─── Pages ────────────────────────────────────────────────────────────────────

export async function getPageBySlug(pageSlug: string, subdirectory?: string) {
  const dirPath = subdirectory
    ? path.join(contentDirectory, subdirectory)
    : path.join(contentDirectory, 'pages')
  const fullPath = path.join(dirPath, `${pageSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const contentHtml = await processMarkdown(content)
  return { slug: pageSlug, contentHtml, ...data }
}
