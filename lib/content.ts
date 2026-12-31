import fs from 'fs'
import { DRINKS_META } from '@/lib/drinks-meta'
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

// Returns fields from drinks-meta.ts for a given slug.
// Used as authoritative source for level, strength, texture, served, base, ratio_image.
export function getDrinkMetaBySlug(drinkSlug: string) {
  return DRINKS_META.find((d) => d.slug === drinkSlug) ?? null
}

// Merges drinks-meta fields on top of .md frontmatter fields.
// drinks-meta.ts is the single source of truth for:
// level, strength, texture, served, base, ratio_image
// Illustration for drink cards. Picked up automatically once the file exists;
// until then the card shows the drink's simple ratio SVG.
// The drawings share one square canvas so glass sizes compare across drinks:
// never crop or scale one on its own.
function getCardImage(drinkSlug: string) {
  const src = `/images/cards/${drinkSlug}.webp`
  return fs.existsSync(path.join(process.cwd(), 'public', src)) ? src : undefined
}

function mergeMeta(drinkSlug: string, data: Record<string, any>) {
  const meta = getDrinkMetaBySlug(drinkSlug)
  if (!meta) return data
  return {
    ...data,
    level:       meta.level,
    strength:    meta.strength,
    texture:     meta.texture,
    served:      meta.served,
    base:        meta.base,
    ratio_image: meta.ratio_image,
    card_image:  getCardImage(drinkSlug),
  }
}

export async function getDrinkBySlug(drinkSlug: string) {
  const fullPath = path.join(contentDirectory, 'drinks', `${drinkSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const contentHtml = await processMarkdown(content)
  return { slug: drinkSlug, contentHtml, ...mergeMeta(drinkSlug, data) }
}

// Optional loader: returns null if the drink markdown file doesn't exist.
// Use this for comparisons where a drink page hasn't been authored yet.
export async function getDrinkBySlugOptional(drinkSlug: string) {
  const fullPath = path.join(contentDirectory, 'drinks', `${drinkSlug}.md`)
  if (!fs.existsSync(fullPath)) return null
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  const contentHtml = await processMarkdown(content)
  return { slug: drinkSlug, contentHtml, ...mergeMeta(drinkSlug, data) }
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
      return { slug: drinkSlug, ...mergeMeta(drinkSlug, data) }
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
  card_description?: string // compare hub card only: complete sentences, about 95 characters at most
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
  try_next?: string[]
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
