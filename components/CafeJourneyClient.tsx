'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { Suspense, useState, useEffect } from 'react'
import Link from 'next/link'
import { LADDER } from '@/lib/ladder'
import DrinkCard from '@/components/DrinkCard'
import BottomCTA from '@/components/BottomCTA'

// ─── Filter config ────────────────────────────────────────────────────────────

export const BASE_FILTERS = [
  { label: 'All',          value: null,     bases: [] as string[] },
  { label: 'Coffee',       value: 'coffee', bases: ['Coffee'] },
  { label: 'Tea',          value: 'tea',    bases: ['Tea'] },
  { label: 'Milk & Other', value: 'milk',   bases: ['Milk'] },
] as const

type FilterValue = 'coffee' | 'tea' | 'milk' | null

function parseBaseParam(raw: string | null): FilterValue {
  if (!raw) return null
  const requested = raw.toLowerCase().split(',').map((s) => s.trim())
  const valid = BASE_FILTERS.filter((f) => f.value !== null).map((f) => f.value!)
  const matched = requested.filter((v) => valid.includes(v as FilterValue))
  if (matched.length === 0) return null
  return matched[0] as FilterValue
}

function getBasesForFilter(value: FilterValue): string[] {
  if (!value) return []
  const filter = BASE_FILTERS.find((f) => f.value === value)
  return filter ? [...filter.bases] : []
}

function getStatusLabel(value: FilterValue, query: string): string {
  const filterLabel = !value
    ? 'All drinks'
    : `${BASE_FILTERS.find((f) => f.value === value)?.label ?? 'All'} drinks`

  if (!query.trim()) return filterLabel
  return `${filterLabel} matching “${query.trim()}”`
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface Drink {
  slug: string
  title: string
  summary_one_liner: string
  level: string
  ratio_image?: string
  card_image?: string
  strength: string
  served: string
  base: string
}

interface Props {
  seekerDrinks: Drink[]
  navigatorDrinks: Drink[]
  adventurerDrinks: Drink[]
}

// ─── Inner component (uses useSearchParams) ───────────────────────────────────

function CafeJourneyInner({ seekerDrinks, navigatorDrinks, adventurerDrinks }: Props) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const activeFilter = parseBaseParam(searchParams.get('base'))
  const activeBases = getBasesForFilter(activeFilter)
  const activeQuery = (searchParams.get('q') ?? '').trim().toLowerCase()

  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '')
  const [sortMode, setSortMode] = useState<'level' | 'alphabetical'>('alphabetical')

  // Keep input in sync if URL changes externally (e.g. footer link, back/forward)
  useEffect(() => {
    setSearchInput(searchParams.get('q') ?? '')
  }, [searchParams])

  function matchesSearch(drink: Drink) {
    if (!activeQuery) return true

    const haystack = [
      drink.title,
      drink.summary_one_liner,
      drink.base,
      drink.strength,
      drink.served,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    return haystack.includes(activeQuery)
  }

  function filterDrinks(drinks: Drink[]) {
    return drinks.filter((d) => {
      const matchesBase =
        activeBases.length === 0 ||
        activeBases.map((b) => b.toLowerCase()).includes((d.base ?? '').toLowerCase())

      const matchesText = matchesSearch(d)

      return matchesBase && matchesText
    })
  }

  function updateParams(next: { base?: FilterValue; q?: string }) {
    const params = new URLSearchParams(searchParams.toString())

    if (next.base !== undefined) {
      if (next.base) params.set('base', next.base)
      else params.delete('base')
    }

    if (next.q !== undefined) {
      const trimmed = next.q.trim()
      if (trimmed) params.set('q', trimmed)
      else params.delete('q')
    }

    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  function handleFilterSelect(value: FilterValue) {
    updateParams({ base: value })
  }

  function handleSearchChange(value: string) {
    updateParams({ q: value })
  }

  const filtered = {
    seeker: filterDrinks(seekerDrinks),
    navigator: filterDrinks(navigatorDrinks),
    adventurer: filterDrinks(adventurerDrinks),
  }

  return (
    <>
      {/* Search */}
      <div className="mb-4 max-w-xl">
        <label htmlFor="drink-search" className="sr-only">
          Search drinks
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 103.47 9.77l3.63 3.63a.75.75 0 101.06-1.06l-3.63-3.63A5.5 5.5 0 009 3.5zM5 9a4 4 0 118 0 4 4 0 01-8 0z"
              clipRule="evenodd"
            />
          </svg>
          <input
            id="drink-search"
            type="search"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value)
              handleSearchChange(e.target.value)
            }}
            placeholder="Search drinks (latte, chai, golden milk...)"
            className="w-full rounded-full border border-stone-300 bg-white py-3 pl-11 pr-4 text-sm text-espresso placeholder:text-stone-400 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
          />
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-sm text-stone-500 mr-1">Show drinks made with</span>
        {BASE_FILTERS.map((filter) => {
          const isActive = filter.value === activeFilter
          return (
            <button
              key={filter.label}
              onClick={() => handleFilterSelect(filter.value as FilterValue)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-150 ${
                isActive
                  ? 'bg-espresso text-white'
                  : 'bg-stone-100 text-espresso hover:bg-stone-200'
              }`}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      {/* Sort bar + Jump links */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-sm text-stone-500 mr-1">Sort by</span>
        <button
          onClick={() => setSortMode('level')}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-150 ${
            sortMode === 'level'
              ? 'bg-espresso text-white'
              : 'bg-stone-100 text-espresso hover:bg-stone-200'
          }`}
        >
          Level
        </button>
        <button
          onClick={() => setSortMode('alphabetical')}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-150 ${
            sortMode === 'alphabetical'
              ? 'bg-espresso text-white'
              : 'bg-stone-100 text-espresso hover:bg-stone-200'
          }`}
        >
          A–Z
        </button>

        {/* Jump-to links — only shown in Level mode */}
        {sortMode === 'level' && (
          <>
            <span className="mx-2 text-stone-400" aria-hidden="true">•</span>
            <span className="text-sm text-stone-500 mr-1">Jump to</span>
            {filtered.seeker.length > 0 && (
              <a
                href="#seeker"
                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-stone-100 text-espresso hover:bg-stone-200 transition-colors duration-150"
              >
                {LADDER.seeker.emoji} {LADDER.seeker.label}
              </a>
            )}
            {filtered.navigator.length > 0 && (
              <a
                href="#navigator"
                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-stone-100 text-espresso hover:bg-stone-200 transition-colors duration-150"
              >
                {LADDER.navigator.emoji} {LADDER.navigator.label}
              </a>
            )}
            {filtered.adventurer.length > 0 && (
              <a
                href="#adventurer"
                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-stone-100 text-espresso hover:bg-stone-200 transition-colors duration-150"
              >
                {LADDER.adventurer.emoji} {LADDER.adventurer.label}
              </a>
            )}
          </>
        )}
      </div>

      {/* Status line */}
      <p className="text-sm text-stone-400 mb-10">
        Showing: {getStatusLabel(activeFilter, searchParams.get('q') ?? '')}
      </p>

      {sortMode === 'level' ? (
        <>
          {/* Seeker */}
          {filtered.seeker.length > 0 && (
            <section id="seeker" className="mb-20 scroll-mt-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-seeker shrink-0"></div>
                <h2 className="text-3xl font-bold text-espresso">{LADDER.seeker.label}</h2>
                <span className="text-2xl">{LADDER.seeker.emoji}</span>
              </div>
              <p className="text-stone-600 mb-8 max-w-2xl">{LADDER.seeker.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.seeker.map((drink) => (
                  <DrinkCard
                    key={drink.slug}
                    slug={drink.slug}
                    title={drink.title}
                    summary_one_liner={drink.summary_one_liner}
                    level={drink.level}
                    ratio_image={drink.ratio_image}
                    card_image={drink.card_image}
                    strength={drink.strength}
                    served={drink.served}
                    base={drink.base}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Navigator */}
          {filtered.navigator.length > 0 && (
            <section id="navigator" className="mb-20 scroll-mt-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-navigator shrink-0"></div>
                <h2 className="text-3xl font-bold text-espresso">{LADDER.navigator.label}</h2>
                <span className="text-2xl">{LADDER.navigator.emoji}</span>
              </div>
              <p className="text-stone-600 mb-8 max-w-2xl">{LADDER.navigator.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.navigator.map((drink) => (
                  <DrinkCard
                    key={drink.slug}
                    slug={drink.slug}
                    title={drink.title}
                    summary_one_liner={drink.summary_one_liner}
                    level={drink.level}
                    ratio_image={drink.ratio_image}
                    card_image={drink.card_image}
                    strength={drink.strength}
                    served={drink.served}
                    base={drink.base}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Adventurer */}
          {filtered.adventurer.length > 0 && (
            <section id="adventurer" className="mb-20 scroll-mt-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-adventurer shrink-0"></div>
                <h2 className="text-3xl font-bold text-espresso">{LADDER.adventurer.label}</h2>
                <span className="text-2xl">{LADDER.adventurer.emoji}</span>
              </div>
              <p className="text-stone-600 mb-8 max-w-2xl">{LADDER.adventurer.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.adventurer.map((drink) => (
                  <DrinkCard
                    key={drink.slug}
                    slug={drink.slug}
                    title={drink.title}
                    summary_one_liner={drink.summary_one_liner}
                    level={drink.level}
                    ratio_image={drink.ratio_image}
                    card_image={drink.card_image}
                    strength={drink.strength}
                    served={drink.served}
                    base={drink.base}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        /* Alphabetical: one merged grid, no section headings */
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...filtered.seeker, ...filtered.navigator, ...filtered.adventurer]
              .sort((a, b) => a.title.localeCompare(b.title))
              .map((drink) => (
                <DrinkCard
                  key={drink.slug}
                  slug={drink.slug}
                  title={drink.title}
                  summary_one_liner={drink.summary_one_liner}
                  level={drink.level}
                  ratio_image={drink.ratio_image}
                  card_image={drink.card_image}
                  strength={drink.strength}
                  served={drink.served}
                  base={drink.base}
                />
              ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <BottomCTA
        subtext="Continue exploring drinks and comparisons."
        topAnchor="#seeker"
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
    </>
  )
}

// ─── Exported component (wraps inner in Suspense) ────────────────────────────

export default function CafeJourneyClient(props: Props) {
  return (
    <Suspense fallback={null}>
      <CafeJourneyInner {...props} />
    </Suspense>
  )
}