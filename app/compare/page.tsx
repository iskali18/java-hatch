import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getComparisonBySlug } from '@/lib/content'
import { getDrinkDrawing } from '@/lib/drink-visuals'
import BottomCTA from '@/components/BottomCTA'
import { FittedDrinkDrawing } from '@/components/DrinkDrawing'

export const metadata: Metadata = {
  title: 'Compare Café Drinks',
  description:
    'Not sure which drink to order? Explore the most commonly compared café drinks and see the differences side-by-side.',
  alternates: {
    canonical: '/compare',
  },
}

const sections = [
  {
    id: 'coffee-drinks',
    emoji: '☕',
    title: 'Coffee Drinks',
    helper: 'Many café drinks use espresso and milk — these are the ones people mix up most often.',
    slugs: [
      'latte-vs-cappuccino',
      'flat-white-vs-latte',
      'cortado-vs-flat-white',
      'cafe-au-lait-vs-latte',
      'spanish-latte-vs-latte',
      'spanish-latte-vs-vietnamese-iced-coffee',
      'vietnamese-egg-coffee-vs-vietnamese-iced-coffee',
      'mocha-vs-hot-chocolate',
      'ristretto-vs-espresso',
      'macchiato-vs-latte-macchiato',
    ],
  },
  {
    id: 'brewing-methods',
    emoji: '⚗️',
    title: 'Brewing Methods',
    helper: 'Different brewing methods change how coffee tastes and feels in the cup.',
    slugs: [
      'americano-vs-drip-coffee',
      'pour-over-vs-drip-coffee',
      'turkish-coffee-vs-espresso',
    ],
  },
  {
    id: 'iced-cold-drinks',
    emoji: '🧊',
    title: 'Iced & Cold Drinks',
    helper: 'Cold coffee drinks often look similar — but they\u2019re made differently.',
    slugs: [
      'cold-brew-vs-iced-coffee',
      'iced-latte-vs-iced-coffee',
      'vietnamese-iced-coffee-vs-thai-iced-tea',
    ],
  },
  {
    id: 'tea-drinks',
    emoji: '🍵',
    title: 'Tea Drinks',
    helper: 'Café tea drinks come in several styles — here\u2019s how they differ.',
    slugs: [
      'matcha-latte-vs-hojicha-latte',
      'chai-latte-vs-dirty-chai',
      'chai-latte-vs-matcha-latte',
      'milk-tea-vs-bubble-tea',
    ],
  },
  {
    id: 'coffee-vs-tea',
    emoji: '🔀',
    title: 'Coffee vs Tea',
    helper: 'Side-by-side comparisons for choosing between coffee and tea drinks.',
    slugs: [
      'matcha-vs-coffee',
    ],
  },
]

const jumpLinks = [
  { href: '#coffee-drinks', label: 'Coffee Drinks' },
  { href: '#brewing-methods', label: 'Brewing Methods' },
  { href: '#iced-cold-drinks', label: 'Iced & Cold Drinks' },
  { href: '#tea-drinks', label: 'Tea Drinks' },
  { href: '#coffee-vs-tea', label: 'Coffee vs Tea' },
]

// Cards that show another drink than the one their comparison page uses.
const CARD_DRINKS: Record<string, [string, string]> = {
  'matcha-vs-coffee': ['matcha-latte', 'drip-coffee'],
}

// Canvas width in pixels, the same for every drawing, so glass sizes stay relative across cards.
const CARD_DRAWING_SIZE = 205

/** Drawings of the two drinks, or null until both exist. */
function getCardDrawings(comp: { slug: string; left_drink_slug: string; right_drink_slug: string }) {
  const [left, right] = CARD_DRINKS[comp.slug] ?? [comp.left_drink_slug, comp.right_drink_slug]
  const drawings = [getDrinkDrawing(left), getDrinkDrawing(right)]
  return drawings.every(Boolean) ? (drawings as string[]) : null
}

/**
 * Server-side: fetch all comparisons for each section.
 * Silently skips any slug that fails to load (missing file, etc).
 */
async function loadSections() {
  return Promise.all(
    sections.map(async (section) => {
      const comparisons = (
        await Promise.all(
          section.slugs.map(async (slug) => {
            try {
              const comparison = await getComparisonBySlug(slug)
              return { ...comparison, drawings: getCardDrawings(comparison) }
            } catch {
              return null
            }
          })
        )
      ).filter(Boolean) as any[]
      return { ...section, comparisons }
    })
  )
}

export default async function ComparePage() {
  const loadedSections = await loadSections()

  return (
    <div>

      {/* Hero */}
      <section className="relative h-[280px] overflow-hidden">
        <Image
          src="/images/compare-hero.jpg"
          alt="Two café drinks side by side"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/55" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
              Compare Café Drinks
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Not sure which drink to order? See the differences side-by-side.
            </p>
          </div>
        </div>
      </section>

      {/* Page intro + jump links — full width */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-xl font-bold text-espresso mb-2">What you&apos;ll find on this page</h2>
        <p className="text-stone-600 leading-relaxed max-w-3xl">
          Every comparison on JavaHatch, organized by drink category. Jump to a section or scroll through — each card takes you to a full side-by-side breakdown.
        </p>
        <p className="text-stone-600 leading-relaxed mt-4 max-w-3xl">
          Want to compare drinks by caffeine instead? Use the{' '}
          <Link
            href="/caffeine"
            className="text-espresso font-semibold underline decoration-roasted-gold decoration-2 underline-offset-2 hover:text-roasted-gold transition"
          >
            Caffeine Comparison Guide
          </Link>
          {' '}to see common café drinks ranked by caffeine level.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {jumpLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm font-semibold rounded-full bg-stone-100 text-espresso hover:bg-stone-200 transition"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

      {/* Sections — full width */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="space-y-16">
          {loadedSections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
            >
              {/* Section heading */}
              <h2 className="font-display text-2xl font-bold text-espresso mb-1">
                {section.emoji} {section.title}
              </h2>
              <div className="w-12 h-0.5 bg-roasted-gold mb-3" />
              <p className="text-base text-stone-500 mb-6">{section.helper}</p>

              {/* Comparison cards: 1, 2, 3, then 4 columns. Each card spans two grid rows, drawings and
                  text, so the drawings of a row share one height and its titles line up. */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 -mb-6">
                {section.comparisons.map((comp: any) => (
                  <Link
                    key={comp.slug}
                    href={`/compare/${comp.slug}`}
                    className="group row-span-2 grid grid-cols-1 grid-rows-subgrid mb-6 bg-white rounded-lg overflow-hidden border border-stone-200 hover:border-roasted-gold hover:shadow-md transition-all p-5"
                  >
                    {/* The title names both drinks, so the drawings need no alt text */}
                    <div className={comp.drawings ? 'flex items-end justify-center gap-10 -mx-2.5 pt-2.5 pb-5' : ''}>
                      {comp.drawings?.map((src: string) => (
                        <FittedDrinkDrawing key={src} src={src} alt="" canvas={CARD_DRAWING_SIZE} />
                      ))}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-espresso group-hover:text-roasted-gold transition-colors mb-2">
                        {comp.title.replace(/: What's the Difference\?.*$/, '')}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
                        {comp.card_description || comp.key_difference || comp.seo_description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomCTA
        heading="Ready to keep exploring?"
        subtext="Learn how to customize drinks or discover something new."
        topAnchor="#coffee-drinks"
        cards={[
          {
            href: '/make-it-yours',
            icon: '🍯',
            title: 'Customize Your Drink',
            description: 'Learn how sweetness, milk, and finishing touches change the drink you already enjoy.',
          },
          {
            href: '/discovery',
            icon: '🌍',
            title: 'Discover Something New',
            description: 'Explore emerging café drinks from around the world — and what makes them unique.',
          },
        ]}
      />

    </div>
  )
}
