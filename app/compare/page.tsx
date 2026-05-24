import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import BottomCTA from '@/components/BottomCTA'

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
    comparisons: [
      { labelA: 'Latte', labelB: 'Cappuccino', href: '/compare/latte-vs-cappuccino' },
      { labelA: 'Flat White', labelB: 'Latte', href: '/compare/flat-white-vs-latte' },
      { labelA: 'Cortado', labelB: 'Flat White', href: '/compare/cortado-vs-flat-white' },
      { labelA: 'Café au Lait', labelB: 'Latte', href: '/compare/cafe-au-lait-vs-latte' },
      { labelA: 'Spanish Latte', labelB: 'Latte', href: '/compare/spanish-latte-vs-latte' },
      { labelA: 'Spanish Latte', labelB: 'Vietnamese Iced Coffee', href: '/compare/spanish-latte-vs-vietnamese-iced-coffee' },      
      { labelA: 'Mocha', labelB: 'Hot Chocolate', href: '/compare/mocha-vs-hot-chocolate' },
      { labelA: 'Ristretto', labelB: 'Espresso', href: '/compare/ristretto-vs-espresso' },
      { labelA: 'Macchiato', labelB: 'Latte Macchiato', href: '/compare/macchiato-vs-latte-macchiato' },
    ],
  },
  {
    id: 'brewing-methods',
    emoji: '⚗️',
    title: 'Brewing Methods',
    helper: 'Different brewing methods change how coffee tastes and feels in the cup.',
    comparisons: [
      { labelA: 'Americano', labelB: 'Drip Coffee', href: '/compare/americano-vs-drip-coffee' },
      { labelA: 'Pour Over', labelB: 'Drip Coffee', href: '/compare/pour-over-vs-drip-coffee' },
      { labelA: 'Turkish Coffee', labelB: 'Espresso', href: '/compare/turkish-coffee-vs-espresso' },
    ],
  },
  {
    id: 'iced-cold-drinks',
    emoji: '🧊',
    title: 'Iced & Cold Drinks',
    helper: 'Cold coffee drinks often look similar — but they’re made differently.',
    comparisons: [
      { labelA: 'Cold Brew', labelB: 'Iced Coffee', href: '/compare/cold-brew-vs-iced-coffee' },
      { labelA: 'Iced Latte', labelB: 'Iced Coffee', href: '/compare/iced-latte-vs-iced-coffee' },
      { labelA: 'Vietnamese Iced Coffee', labelB: 'Thai Iced Tea', href: '/compare/vietnamese-iced-coffee-vs-thai-iced-tea' },
    ],
  },
  {
    id: 'tea-drinks',
    emoji: '🍵',
    title: 'Tea Drinks',
    helper: 'Café tea drinks come in several styles — here’s how they differ.',
    comparisons: [
      { labelA: 'Matcha Latte', labelB: 'Hojicha Latte', href: '/compare/matcha-latte-vs-hojicha-latte' },
      { labelA: 'Chai Latte', labelB: 'Dirty Chai', href: '/compare/chai-latte-vs-dirty-chai' },
      { labelA: 'Chai Latte', labelB: 'Matcha Latte', href: '/compare/chai-latte-vs-matcha-latte' },
      { labelA: 'Milk Tea', labelB: 'Bubble Tea (Boba)', href: '/compare/milk-tea-vs-bubble-tea' },
    ],
  },
  {
    id: 'coffee-vs-tea',
    emoji: '🔀',
    title: 'Coffee vs Tea',
    helper: 'Side-by-side comparisons for choosing between coffee and tea drinks.',
    comparisons: [
      { labelA: 'Matcha Latte', labelB: 'Coffee Latte', href: '/compare/matcha-vs-coffee' },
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
        <div className="absolute inset-0 bg-espresso/55" />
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

      {/* Page intro + jump links */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-espresso mb-2">What you'll find on this page</h2>
          <p className="text-stone-600 leading-relaxed">
            Every comparison on JavaHatch, organized by drink category. Jump to a section or scroll through — each link takes you to a full side-by-side breakdown.
          </p>
          <p className="text-stone-600 leading-relaxed mt-4">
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
        </div>
      </section>

      {/* Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mx-auto space-y-16">
          {sections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="scroll-mt-24"
            >
              {/* Section heading */}
              <h2 className="text-2xl font-bold text-espresso mb-1">
                {section.emoji} {section.title}
              </h2>
              <div className="w-12 h-0.5 bg-roasted-gold mb-3" />
              <p className="text-base text-stone-500 mb-6">{section.helper}</p>

              {/* Comparison links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.comparisons.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="flex items-center justify-between bg-white border border-stone-200 rounded-xl px-5 py-4 hover:border-roasted-gold hover:shadow-md transition group"
                  >
                    <span className="text-base font-medium text-espresso group-hover:text-roasted-gold transition">
                      {c.labelA} vs {c.labelB}
                    </span>
                    <span className="text-stone-300 group-hover:text-roasted-gold transition text-base shrink-0 ml-3">→</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomCTA
        heading="Ready to keep exploring?"
        subtext="Continue your café journey with guided drink exploration."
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