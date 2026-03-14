import Link from 'next/link'
import type { Metadata } from 'next'
import BottomCTA from '@/components/BottomCTA'

export const metadata: Metadata = {
  title: 'Our Mission | JavaHatch',
  description:
    'JavaHatch exists to make café menus less intimidating. Our mission is straightforward: help people understand what they are ordering and order with confidence.',
}

export default function MissionPage() {
  return (
    <div id="top">

      {/* Header */}
      <section className="py-16 bg-cream/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-4">
            Our Mission
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            Café menus shouldn't require a glossary. We made one anyway.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="space-y-8 text-stone-700 leading-relaxed text-base">

          <p>
            JavaHatch exists because café menus can be unnecessarily intimidating. Cortado, ristretto, hojicha, cascara — these are real drinks with real histories, but most people encounter them for the first time on a chalkboard behind a counter, with a line forming behind them.
          </p>

          <p>
            Our goal is simple: give people the context they need to understand what they're ordering, enjoy it more, and feel comfortable exploring something new next time.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            What we believe
          </h2>

          <p>
            Coffee literacy isn't about gatekeeping or memorizing jargon. It's about understanding patterns — and most café drinks follow simple ones. Espresso and milk in different ratios. Tea steeped or concentrated. A handful of preparation methods that change how a drink tastes and feels.
          </p>

          <p>
            Once you see the patterns, the menu stops feeling overwhelming. That's the entire premise behind JavaHatch's three-level system: Seeker, Navigator, and Adventurer. Not a ranking of sophistication — just a map of familiarity that lets you start where you are and move forward when you're ready.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Why we built this
          </h2>

          <p>
            Good coffee culture exists in cities and neighborhoods all over the world. Turkish coffee, Vietnamese iced coffee, masala chai, hojicha — these aren't exotic outliers. They're the everyday drinks of billions of people. JavaHatch treats them that way.
          </p>

          <p>
            We're building a reference that's honest, educational, and free of snobbery — because understanding your drink should be accessible to everyone, not just people who already know the vocabulary.
          </p>

        </div>
      </section>

      <BottomCTA
        heading="Ready to start exploring?"
        subtext="Browse the drink library or find your starting point on the Café Journey."
        topAnchor="#top"
        cards={[
          {
            href: '/cafe-journey',
            icon: '☕',
            title: 'Browse Drinks',
            description: 'Explore the full drink library organized by experience level.',
          },
          {
            href: '/start-here',
            icon: '🌱',
            title: 'Start Here',
            description: 'Not sure where to begin? Find your starting point.',
          },
        ]}
      />

    </div>
  )
}
