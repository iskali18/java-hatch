import Image from 'next/image'
import Link from 'next/link'
import ComparisonCard from '@/components/ComparisonCard'

export const metadata = {
  title: 'Compare Café Drinks — JavaHatch',
  description:
    'Not sure which drink to order? Explore the most commonly compared café drinks and see the differences side-by-side.',
}

const featuredComparisons = [
  {
    slugA: 'cold-brew',
    slugB: 'iced-coffee',
    labelA: 'Cold Brew',
    labelB: 'Iced Coffee',
    teaser: 'The difference between smooth slow extraction and bright, quick-chilled coffee.',
    href: '/compare/cold-brew-vs-iced-coffee',
  },
  {
    slugA: 'latte',
    slugB: 'cappuccino',
    labelA: 'Latte',
    labelB: 'Cappuccino',
    teaser: 'Same ingredients, very different textures — one creamy and smooth, one bold and foamy.',
    href: '/compare/latte-vs-cappuccino',
  },
  {
    slugA: 'flat-white',
    slugB: 'latte',
    labelA: 'Flat White',
    labelB: 'Latte',
    teaser: 'A smaller, stronger version versus a larger, milk-forward classic.',
    href: '/compare/flat-white-vs-latte',
  },
  {
    slugA: 'matcha-latte',
    slugB: 'latte',
    labelA: 'Matcha Latte',
    labelB: 'Coffee Latte',
    teaser: 'Earthy Japanese green tea versus roasted espresso — both creamy, completely different.',
    href: '/compare/matcha-vs-coffee',
  },
  {
    slugA: 'americano',
    slugB: 'iced-coffee',
    labelA: 'Americano',
    labelB: 'Drip Coffee',
    teaser: 'Espresso diluted with water versus traditionally brewed coffee — closer than you think.',
    href: '/compare/americano-vs-drip-coffee',
  },
]

const teaComparisons = [
  {
    slugA: 'chai-latte',
    slugB: 'dirty-chai',
    labelA: 'Chai Latte',
    labelB: 'Dirty Chai',
    teaser: 'Warming spiced tea milk versus the same drink with an espresso shot added.',
    href: '/compare/chai-latte-vs-dirty-chai',
  },
  {
    slugA: 'hojicha-latte',
    slugB: 'matcha-latte',
    labelA: 'Hojicha',
    labelB: 'Matcha',
    teaser: 'Roasted and toasty versus grassy and vibrant — both Japanese, both worth knowing.',
    href: '/compare/hojicha-vs-matcha',
  },
  {
    slugA: 'vietnamese-iced-coffee',
    slugB: 'thai-iced-tea',
    labelA: 'Vietnamese Coffee',
    labelB: 'Thai Coffee',
    teaser: 'Two Southeast Asian condensed milk drinks — one coffee-based, one tea-based.',
    href: '/compare/vietnamese-coffee-vs-thai-coffee',
  },
]

const allComparisons = [...featuredComparisons, ...teaComparisons]

export default function ComparePage() {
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
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Compare Café Drinks
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Not sure which drink to order? See the differences side-by-side.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Section 1 — Most Compared */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-espresso mb-1">Most Compared Drinks</h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-2" />
          <p className="text-base text-stone-500 mb-8">
            The questions people search most when deciding what to order.
          </p>

          {/* 3 + 2 grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {featuredComparisons.slice(0, 3).map((c) => (
              <ComparisonCard key={c.href} {...c} />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {featuredComparisons.slice(3).map((c) => (
              <ComparisonCard key={c.href} {...c} />
            ))}
          </div>
        </div>

        {/* Section 2 — Tea & Emerging */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-espresso mb-1">Tea & Emerging Comparisons</h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-2" />
          <p className="text-base text-stone-500 mb-8">
            For tea drinkers and curious explorers.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teaComparisons.map((c) => (
              <ComparisonCard key={c.href} {...c} />
            ))}
          </div>
        </div>

        {/* Section 3 — All Comparisons Directory */}
        <div>
          <h2 className="text-2xl font-bold text-espresso mb-1">All Comparisons</h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-2" />
          <p className="text-base text-stone-500 mb-8">
            Every comparison page on JavaHatch.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allComparisons.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="flex items-center justify-between bg-white border border-stone-200 rounded-xl px-5 py-4 hover:border-roasted-gold hover:shadow-md transition group"
              >
                <span className="text-base font-medium text-espresso group-hover:text-roasted-gold transition">
                  {c.labelA} vs {c.labelB}
                </span>
                <span className="text-stone-300 group-hover:text-roasted-gold transition text-base">→</span>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
