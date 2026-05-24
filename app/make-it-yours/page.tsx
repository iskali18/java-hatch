import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import BottomCTA from '@/components/BottomCTA'

export const metadata: Metadata = {
  title: 'How to Order & Customize Café Drinks: The Complete Guide',
  description:
    'Learn how to customize any café drink — sweetness levels, dairy-free milk alternatives, syrups, and finishing touches. The complete guide to ordering with confidence.',
  alternates: {
    canonical: '/make-it-yours',
  },
}

const spokes = [
  {
    emoji: '🥛',
    title: 'Milk Options',
    levelTag: 'Essential for Navigators',
    levelColor: 'text-navigator',
    description:
      'Dairy vs. oat vs. almond vs. soy — how each choice changes the taste, texture, and foam of your drink. Includes dairy-free ordering guidance.',
    href: '/make-it-yours/milk',
    cta: 'Explore dairy and plant-based milk options',
  },
  {
    emoji: '🍯',
    title: 'Sweetness',
    levelTag: 'Great for Seekers',
    levelColor: 'text-seeker',
    description:
      'From unsweetened to extra sweet — how to adjust coffee sweetness levels, understand pump counts, and order sugar-free alternatives with confidence.',
    href: '/make-it-yours/sweetness',
    cta: 'Learn how to adjust coffee sweetness levels',
  },
  {
    emoji: '🌿',
    title: 'Flavor Add-Ons',
    levelTag: 'Perfect for Adventurers',
    levelColor: 'text-adventurer',
    description:
      'Vanilla, hazelnut, lavender, brown sugar — a guide to the most common café syrups and how to use them without overwhelming the drink.',
    href: '/make-it-yours/flavor-add-ons',
    cta: 'Explore flavor add-ons',
  },
  {
    emoji: '✨',
    title: 'Finishing Touches',
    levelTag: 'Perfect for Adventurers',
    levelColor: 'text-adventurer',
    description:
      'Toppings, dusting, drizzles, and special requests — the small details that make a drink feel entirely like yours.',
    href: '/make-it-yours/finishing-touches',
    cta: 'Explore finishing touches',
  },
]

const steps = [
  {
    number: '1',
    title: 'Hot or Iced',
    description:
      'Decide your temperature first. "Iced" means cold brew or chilled over ice. "Hot" is the default at most cafés — you can skip saying it, but it helps to be explicit.',
  },
  {
    number: '2',
    title: 'Size',
    description:
      'Small, medium, or large — or the café\'s own names like tall, grande, or venti. When in doubt, "medium" works everywhere.',
  },
  {
    number: '3',
    title: 'Drink Name',
    description:
      'Name what you want — "latte", "matcha latte", "chai latte", "cappuccino". This is the core of the order. Everything before and after supports it.',
  },
  {
    number: '4',
    title: 'Customization',
    description:
      "Milk type, sweetness level, syrups, toppings, or extra shots. Add only what you want changed — you don't need to specify everything.",
  },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Make It Yours', item: 'https://javahatch.com/make-it-yours' },
  ],
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-bold text-espresso">{title}</h2>
      <div className="w-14 h-0.5 bg-roasted-gold/50 mt-3 mb-3" />
      {subtitle ? <p className="text-stone-600">{subtitle}</p> : null}
    </div>
  )
}

export default function MakeItYoursPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div id="top">
      {/* Hero */}
      <section className="relative h-[300px] overflow-hidden">
        <Image
          src="/images/make-it-yours-hero.jpg"
          alt="Customizing a café drink with syrups and milk options on a counter"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Make It Yours
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Every café drink can be adjusted to fit your taste — here's how.
            </p>
          </div>
        </div>
      </section>

      {/* Intro + editorial content: max-w-4xl */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Intro — centered per style guide */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-espresso mb-4">
            Customize Your Drink with Confidence
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            Café drinks aren't fixed recipes — they're starting points. Knowing how to adjust sweetness, milk, and
            finishing details turns ordering from guesswork into something you actually enjoy every time.
          </p>
        </div>
      </div>

      {/* Spoke cards: standard section (wider) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionHeader
            title="Key Ways to Customize Your Drink"
            subtitle="Each guide focuses on one dimension of customization — start with whichever feels most relevant to you."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {spokes.map((spoke) => (
              <Link key={spoke.title} href={spoke.href} className="group h-full">
                <div className="h-full bg-white border border-stone-200 rounded-xl p-7 flex flex-col transition hover:border-roasted-gold hover:shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl">{spoke.emoji}</span>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${spoke.levelColor}`}>
                      {spoke.levelTag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-espresso mb-3">{spoke.title}</h3>
                  <p className="text-stone-600 leading-relaxed flex-1 mb-6">
                    {spoke.description}
                  </p>
                  <span className="text-base font-semibold text-roasted-gold group-hover:text-espresso transition">
                    {spoke.cta} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Universal formula: back to max-w-4xl for readability */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionHeader
            title="The Universal Coffee Ordering Formula"
            subtitle="There's a simple formula that works at any café, anywhere in the world."
          />

          {/* Formula box */}
          <div className="bg-espresso rounded-xl px-8 py-7 mb-8 text-center">
            <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-3">
              The Ordering Formula
            </p>
            <p className="text-xl md:text-2xl font-bold text-white leading-snug">
              [Hot / Iced] + [Size] + [Drink Name] + [Customization]
            </p>
          </div>

          {/* Steps */}
          <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-4">
            Breaking It Down
          </p>
          <div className="flex flex-col gap-3 mb-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white border border-stone-200 rounded-xl px-6 py-5 flex gap-5 items-start"
              >
                <span className="text-roasted-gold font-bold text-lg shrink-0 w-5 mt-0.5">
                  {step.number}.
                </span>
                <div>
                  <p className="font-bold text-espresso mb-1">{step.title}</p>
                  <p className="text-stone-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Example order */}
          <div className="bg-white border border-stone-200 rounded-xl px-6 py-5">
            <p className="text-xs font-semibold tracking-widest text-stone-400 uppercase mb-3">
              Example Order — Ready to Use
            </p>
            <p className="font-bold text-espresso text-lg mb-1">
              "Iced medium oat milk latte, one pump vanilla."
            </p>
            <p className="text-stone-500">
              Hot/Iced → size → drink name → customization. Four parts, one sentence.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <BottomCTA
          subtext="Continue building your café confidence."
          topAnchor="#top"
          cards={[
            {
              href: '/cafe-journey',
              icon: '☕',
              title: 'Browse Drinks',
              description:
                'Explore café drinks organized by experience level — from easy and approachable to bold and adventurous.',
            },
            {
              href: '/discovery',
              icon: '🌍',
              title: 'Discover Something New',
              description:
                'Explore emerging café drinks from around the world — and what makes them unique.',
            },
          ]}
        />
      </div>
    </div>
    </>
  )
}