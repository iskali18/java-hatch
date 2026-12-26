import Link from 'next/link'
import Image from 'next/image'
import { getDrinkBySlug, getComparisonBySlug } from '@/lib/content'
import DrinkCard from '@/components/DrinkCard'

// ─── FAQ schema — kept from previous homepage, refreshed content ─────────
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the difference between a latte and a cappuccino?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A latte uses more steamed milk and a thin foam layer, creating a smooth, milk-forward drink. A cappuccino uses less milk and a thick foam layer, making the espresso flavor more pronounced.',
      },
    },
    {
      '@type': 'Question',
      name: 'What coffee drink should I try first?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A latte or mocha are often the easiest starting points. Both are milk-forward, mildly sweet, and widely available at most cafés.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does a chai latte contain coffee?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. A chai latte is a spiced black tea drink combined with steamed milk. It contains no coffee. If you want a chai latte with espresso added, ask for a dirty chai.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between cold brew and iced coffee?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cold brew is coffee steeped in cold water for 12–24 hours, never heated. Iced coffee is brewed hot and then chilled. Cold brew is smoother and less acidic; iced coffee retains the brightness of hot-brewed coffee.',
      },
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
  ],
}

export default async function HomePage() {
  // ─── Popular Comparisons — highest impression comparison pages ─────────
  const compareSlugs = [
    'spanish-latte-vs-latte',
    'mocha-vs-hot-chocolate',
    'chai-latte-vs-dirty-chai',
    'latte-vs-cappuccino',
    'cold-brew-vs-iced-coffee',
    'turkish-coffee-vs-espresso',
  ]
  const popularComparisons = (
    await Promise.all(
      compareSlugs.map(async (slug) => {
        try {
          return await getComparisonBySlug(slug)
        } catch {
          return null
        }
      })
    )
  ).filter(Boolean) as any[]

  // ─── Popular Drinks — highest impression drink pages ─────────────────
  const drinkSlugs = ['chai-latte', 'latte', 'spanish-latte', 'mocha', 'matcha-latte', 'cappuccino']
  const popularDrinks = (await Promise.all(drinkSlugs.map((s) => getDrinkBySlug(s)))).filter(Boolean) as any[]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero — single column, compact (~380px) ──────────────────────── */}
      <section
        className="relative bg-stone-900 text-white overflow-hidden"
        style={{ minHeight: '380px' }}
      >
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Overhead view of a café latte with microfoam art in a ceramic mug"
            fill
            className="object-cover opacity-45"
            priority
            quality={60}
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-roasted-gold text-sm font-medium uppercase tracking-widest mb-3">
              Café Drinks, Explained
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Know Your Café Menu
            </h1>
            <p className="text-stone-300 text-base max-w-md mb-8 leading-relaxed">
              Clear{' '}
              <Link href="/compare" className="underline hover:no-underline">
                comparisons
              </Link>{' '}
              and{' '}
              <Link href="/cafe-journey" className="underline hover:no-underline">
                drink guides
              </Link>{' '}
              for coffee, tea, and everything in between.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/compare"
                className="bg-roasted-gold hover:bg-roasted-gold/90 text-espresso px-5 py-2.5 rounded font-medium transition-colors text-sm"
              >
                Compare Drinks
              </Link>
              <Link
                href="/cafe-journey"
                className="border border-white/40 hover:border-white text-white px-5 py-2.5 rounded font-medium transition-colors text-sm"
              >
                Browse Drinks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular pill row (Zionsville-style quick nav) ──────────────── */}
      <section className="border-b border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
            Popular:
          </span>
          {[
            { label: 'Latte', href: '/drinks/latte' },
            { label: 'Spanish Latte', href: '/drinks/spanish-latte' },
            { label: 'Mocha', href: '/drinks/mocha' },
            { label: 'Chai Latte', href: '/drinks/chai-latte' },
            { label: 'Matcha Latte', href: '/drinks/matcha-latte' },
            { label: 'Cold Brew', href: '/drinks/cold-brew' },
          ].map((chip) => (
            <Link
              key={chip.href}
              href={chip.href}
              className="px-3 py-1.5 text-sm text-stone-700 border border-stone-300 rounded-full hover:border-roasted-gold hover:text-roasted-gold transition"
            >
              {chip.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ── Popular Comparisons ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link
            href="/compare"
            className="group inline-flex items-center gap-2 text-stone-900 hover:text-roasted-gold transition-colors"
          >
            <h2 className="font-display text-3xl">Popular Comparisons</h2>
            <span
              className="text-2xl transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
          <p className="text-stone-500 mt-1">
            Side-by-side answers to café menu questions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularComparisons.map((comp) => (
            <Link
              key={comp.slug}
              href={`/compare/${comp.slug}`}
              className="group block bg-white rounded-lg overflow-hidden border border-stone-200 hover:border-roasted-gold hover:shadow-md transition-all p-5"
            >
              <p className="text-xs text-roasted-gold font-medium mb-2 uppercase tracking-wider">
                Comparison
              </p>
              <h3 className="font-display text-lg text-stone-900 group-hover:text-roasted-gold transition-colors mb-2">
                {comp.title.replace(/: What's the Difference\?.*$/, '')}
              </h3>
              <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed">
                {comp.key_difference || comp.seo_description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-6">
          <Link
            href="/compare"
            className="text-base text-roasted-gold hover:text-espresso font-medium"
          >
            View all comparisons →
          </Link>
        </div>
      </section>

      {/* ── Popular Drinks ─────────────────────────────────────────────── */}
      <section className="bg-stone-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <Link
              href="/cafe-journey"
              className="group inline-flex items-center gap-2 text-stone-900 hover:text-roasted-gold transition-colors"
            >
              <h2 className="font-display text-3xl">Popular Drinks</h2>
              <span
                className="text-2xl transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
            <p className="text-stone-500 mt-1">
              Drink guides with taste, caffeine, and how to order
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDrinks.map((drink) => (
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

          <div className="mt-6">
            <Link
              href="/cafe-journey"
              className="text-base text-roasted-gold hover:text-espresso font-medium"
            >
              Browse all drinks →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Learn — soft doorway to the ladder ──────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-cream/40 border border-cream rounded-xl p-8 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-xs text-roasted-gold font-medium mb-2 uppercase tracking-wider">
              Learn
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-espresso mb-3">
              New to café drinks? Start with the basics.
            </h2>
            <p className="text-stone-600 mb-6 leading-relaxed">
              JavaHatch groups café drinks into three levels, so you can start familiar and explore at your own pace. Each drink has its own tier, so you know what to expect before you order.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-stone-200 rounded-full text-sm text-stone-700">
                🌱 Seeker
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-stone-200 rounded-full text-sm text-stone-700">
                🧭 Navigator
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-stone-200 rounded-full text-sm text-stone-700">
                🚀 Adventurer
              </span>
            </div>
            <Link
              href="/cafe-journey"
              className="inline-block bg-espresso hover:bg-stone-900 text-white px-5 py-2.5 rounded font-medium transition-colors text-sm"
            >
              Start learning →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ section ─────────────────────────────────────────────────── */}
      <section className="bg-stone-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl text-stone-900 mb-2">
            Common questions
          </h2>
          <p className="text-stone-500 mb-8">
            Quick answers to what people ask most about café drinks
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="font-display text-lg text-stone-900 mb-2">
                What is the difference between a latte and a cappuccino?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                A <Link href="/drinks/latte" className="link-jh">latte</Link> uses more steamed milk and a thin foam layer, creating a smooth, milk-forward drink. A <Link href="/drinks/cappuccino" className="link-jh">cappuccino</Link> uses less milk and a thick foam layer, making the espresso flavor more pronounced. See the full <Link href="/compare/latte-vs-cappuccino" className="link-jh">latte vs cappuccino comparison</Link>.
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg text-stone-900 mb-2">
                What coffee drink should I try first?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                A <Link href="/drinks/latte" className="link-jh">latte</Link> or <Link href="/drinks/mocha" className="link-jh">mocha</Link> are often the easiest starting points. Both are milk-forward, mildly sweet, and widely available at most cafés.
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg text-stone-900 mb-2">
                Does a chai latte contain coffee?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                No. A <Link href="/drinks/chai-latte" className="link-jh">chai latte</Link> is a spiced black tea drink combined with steamed milk. It contains no coffee. If you want a chai latte with espresso added, ask for a <Link href="/drinks/dirty-chai" className="link-jh">dirty chai</Link>.
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg text-stone-900 mb-2">
                What is the difference between cold brew and iced coffee?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                <Link href="/drinks/cold-brew" className="link-jh">Cold brew</Link> is coffee steeped in cold water for 12–24 hours, never heated. <Link href="/drinks/iced-coffee" className="link-jh">Iced coffee</Link> is brewed hot and then chilled. Cold brew is smoother and less acidic; iced coffee retains the brightness of hot-brewed coffee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
