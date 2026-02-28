import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How to Order & Customize Café Drinks: The Complete Guide | JavaHatch',
  description:
    'Learn how to customize any café drink — sweetness levels, dairy-free milk alternatives, syrups, and finishing touches. The complete guide to ordering with confidence.',
}

const spokes = [
  {
    emoji: '🍯',
    title: 'Sweetness',
    levelTag: 'Great for Seekers',
    levelColor: 'text-seeker',
    description:
      'From unsweetened to extra sweet — how to adjust coffee sweetness levels, understand pump counts, and order sugar-free alternatives with confidence.',
    href: '/make-it-yours/sweetness',
    status: 'live' as const,
    cta: 'Learn how to adjust coffee sweetness levels',
  },
  {
    emoji: '🥛',
    title: 'Milk Options',
    levelTag: 'Essential for Navigators',
    levelColor: 'text-navigator',
    description:
      'Dairy vs. oat vs. almond vs. soy — how each choice changes the taste, texture, and foam of your drink. Includes dairy-free ordering guidance.',
    href: '/make-it-yours/milk',
    status: 'live' as const,
    cta: 'Explore dairy and plant-based milk options',
  },
  {
    emoji: '✨',
    title: 'Finishing Touches',
    levelTag: 'Perfect for Adventurers',
    levelColor: 'text-adventurer',
    description:
      'Toppings, dusting, drizzles, and special requests — the small details that make a drink feel entirely like yours.',
    href: '/make-it-yours/finishing-touches',
    status: 'coming-soon' as const,
    cta: 'Coming Soon',
  },
  {
    emoji: '🍮',
    title: 'Flavored Syrups',
    levelTag: 'Perfect for Adventurers',
    levelColor: 'text-adventurer',
    description:
      'Vanilla, hazelnut, lavender, brown sugar — a guide to the most common café syrups and how to use them without overwhelming the drink.',
    href: '/make-it-yours/flavored-syrups',
    status: 'coming-soon' as const,
    cta: 'Coming Soon',
  },
]

const steps = [
  {
    number: '1',
    title: 'Hot or Iced',
    description: 'Decide your temperature first. "Iced" means cold brew or chilled over ice. "Hot" is the default at most cafés — you can skip saying it, but it helps to be explicit.',
  },
  {
    number: '2',
    title: 'Size',
    description: "Small, medium, or large — or the café's own names like tall, grande, or venti. When in doubt, \"medium\" works everywhere.",
  },
  {
    number: '3',
    title: 'Drink Name',
    description: 'Name what you want — "latte", "matcha latte", "chai latte", "cappuccino". This is the core of the order. Everything before and after supports it.',
  },
  {
    number: '4',
    title: 'Customization',
    description: "Milk type, sweetness level, syrups, toppings, or extra shots. Add only what you want changed — you don't need to specify everything.",
  },
]

export default function MakeItYoursPage() {
  return (
    <div>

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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Intro */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-lg text-stone-700 leading-relaxed">
            Café drinks aren't fixed recipes — they're starting points. Knowing how to adjust sweetness, milk, and
            finishing details turns ordering from guesswork into something you actually enjoy every time.
          </p>
        </div>

        {/* Spoke cards */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            Key Ways to Customize Your Drink
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-3" />
          <p className="text-stone-600 mb-8">
            Each guide below focuses on one dimension of customization — start with whichever feels most relevant to you.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {spokes.map((spoke) => {
              const isLive = spoke.status === 'live'
              const cardContent = (
                <div
                  className={`
                    h-full bg-white border rounded-xl p-8 flex flex-col transition
                    ${isLive
                      ? 'border-stone-200 hover:border-roasted-gold hover:shadow-lg cursor-pointer'
                      : 'border-stone-200 opacity-60 cursor-default'
                    }
                  `}
                >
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
                  <span
                    className={`text-base font-semibold transition ${
                      isLive
                        ? 'text-roasted-gold group-hover:text-espresso'
                        : 'text-stone-400'
                    }`}
                  >
                    {isLive ? `${spoke.cta} →` : spoke.cta}
                  </span>
                </div>
              )

              return isLive ? (
                <Link key={spoke.title} href={spoke.href} className="group h-full">
                  {cardContent}
                </Link>
              ) : (
                <div key={spoke.title}>
                  {cardContent}
                </div>
              )
            })}
          </div>
        </div>

        {/* The Universal Coffee Ordering Formula */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            The Universal Coffee Ordering Formula
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-3" />
          <p className="text-stone-600 mb-8">
            There's a simple formula that works at any café, anywhere in the world.
          </p>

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
              <div key={step.number} className="bg-white border border-stone-200 rounded-xl px-6 py-5 flex gap-5 items-start">
                <span className="text-roasted-gold font-bold text-lg shrink-0 w-5 mt-0.5">{step.number}.</span>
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
            <p className="font-bold text-espresso text-lg mb-1">"Iced medium oat milk latte, one pump vanilla."</p>
            <p className="text-stone-500">
              Hot/Iced → size → drink name → customization. Four parts, one sentence.
            </p>
          </div>
        </div>

        {/* Bottom dual CTA */}
        <div>
          <h2 className="text-2xl font-bold text-espresso text-center mb-8">
            Where would you like to go next?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="bg-cream rounded-xl p-8 flex flex-col">
              <div className="text-3xl mb-4">☕</div>
              <h3 className="text-xl font-bold text-espresso mb-3">
                Browse Drinks
              </h3>
              <p className="text-stone-700 leading-relaxed flex-1 mb-6">
                Explore café drinks organized by experience level — from easy and approachable to bold and adventurous.
              </p>
              <Link
                href="/cafe-journey"
                className="inline-block bg-roasted-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-espresso transition text-center"
              >
                View All Drinks →
              </Link>
            </div>

            <div className="bg-white border border-stone-200 rounded-xl p-8 flex flex-col">
              <div className="text-3xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-espresso mb-3">
                Curious to Try Something New?
              </h3>
              <p className="text-stone-700 leading-relaxed flex-1 mb-6">
                Explore emerging café drinks from around the world — and what makes them unique.
              </p>
              <Link
                href="/discovery"
                className="inline-block bg-white border-2 border-roasted-gold text-roasted-gold px-6 py-3 rounded-lg font-semibold hover:bg-roasted-gold hover:text-white transition text-center"
              >
                Visit Discovery →
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
