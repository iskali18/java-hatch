import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import PageIntro from '@/components/PageIntro'
import BottomCTA from '@/components/BottomCTA'

export const metadata = {
  title: 'Start Here: How to Order at a Café',
  description:
    'New to café drinks? Learn the difference between espresso and drip coffee, how to read a café menu, and simple ordering scripts you can use anywhere.',
  alternates: {
    canonical: '/start-here',
  },
}

const seekerDrinks = [
  {
    slug: 'latte',
    name: 'Latte',
    emoji: '☕',
    why: 'Milk-forward with a mild espresso base. A reliable first order that is easy to customize. Hot or iced.',
  },
  {
    slug: 'mocha',
    name: 'Mocha',
    emoji: '🍫',
    why: 'Espresso with chocolate and steamed milk. Similar to hot chocolate with espresso added. Hot or iced.',
  },
  {
    slug: 'iced-coffee',
    name: 'Iced Coffee',
    emoji: '🧊',
    why: 'Cold and simple. Easy to adjust with milk or syrup.',
  },
  {
    slug: 'chai-latte',
    name: 'Chai Latte',
    emoji: '🫖',
    why: 'A spiced tea drink with milk and no espresso. A solid option if you don’t want coffee. Hot or iced.',
  },
]

const levels = [
  {
    emoji: '🌱',
    name: 'Seeker',
    color: 'text-seeker',
    desc: 'Approachable, forgiving drinks. The best place to start.',
  },
  {
    emoji: '🧭',
    name: 'Navigator',
    color: 'text-navigator',
    desc: 'Building confidence with more varied flavors and preparations.',
  },
  {
    emoji: '🚀',
    name: 'Adventurer',
    color: 'text-adventurer',
    desc: 'Bold, distinctive, or unusual drinks for the curious.',
  },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Start Here', item: 'https://javahatch.com/start-here' },
  ],
}

export default function StartHerePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>

      {/* Hero */}
      <PageHero
        src="/images/start-here-hero.jpg"
        alt="A brightly lit, modern café with drinks on the counter"
        title="Start Here: Your Café Ordering Guide"
        subtitle="New to café drinks? You're in the right place."
      />

      {/* Intro */}
      <PageIntro
        body="Simple ordering scripts, beginner-friendly drinks, and a quick guide to reading a café menu."
        links={[
          { label: 'How to Order', href: '#ordering-scripts' },
          { label: 'Best Drinks to Start', href: '#what-to-order-first' },
          { label: 'How Menus Work', href: '#how-menus-work' },
          { label: 'Espresso vs Coffee', href: '#espresso-vs-drip' },
          { label: 'Customize Your Drink', href: '#customize' },
          { label: 'Ratio Diagrams', href: '#drink-diagrams' },
        ]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Ordering Scripts */}
        <section className="mb-14 scroll-mt-24" id="ordering-scripts">

          <h2 className="text-2xl font-bold text-espresso mb-1">
            How to Order at a Café
          </h2>

          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-6">
            Most café orders follow a simple pattern.
          </p>

          <div className="bg-espresso text-white rounded-xl px-6 py-6 mb-8 text-center">

            <p className="text-base font-semibold uppercase tracking-widest text-stone-400 mb-3">
              The Ordering Formula
            </p>

            <p className="text-lg md:text-xl font-bold tracking-wide">
              [Hot / Iced] + [Size] + [Drink Name] + [Customization]
            </p>

          </div>

          <div className="mb-8">

            <p className="text-base font-semibold text-stone-400 uppercase tracking-wider mb-4">
              Beginner Orders — Ready to Use
            </p>

            <ol className="space-y-3 list-none">

              {[
                {
                  order: '"Can I get a medium latte, please?"',
                  note: 'Mild and milk-forward. One of the most common café drinks.',
                },
                {
                  order: `"I'd like a small mocha — hot."`,
                  note: 'Chocolate, espresso, and milk combined.',
                },
                {
                  order: '"A medium cappuccino, please."',
                  note: 'Less milk than a latte, so the espresso flavor is more noticeable.',
                },
              ].map((item, i) => (

                <li key={i} className="bg-white border border-stone-200 rounded-xl px-5 py-4">

                  <p className="font-semibold text-espresso text-base mb-2">
                    {item.order}
                  </p>

                  <p className="text-base text-stone-600">
                    {item.note}
                  </p>

                </li>

              ))}

            </ol>

          </div>

          <div className="mb-7">

            <p className="text-base font-semibold text-stone-400 uppercase tracking-wider mb-4">
              With Customizations
            </p>

            <ol className="space-y-3 list-none">

              {[
                {
                  order: '"A medium iced latte with oat milk, please."',
                  note: 'Milk substitutions are common at most cafés.',
                },
                {
                  order: '"Can I get a small hot mocha — not too sweet?"',
                  note: 'Many cafés can reduce syrup or sweetness if you ask.',
                },
                {
                  order: '"A large latte with vanilla syrup."',
                  note: 'Vanilla is one of the most common café syrups.',
                },
              ].map((item, i) => (

                <li key={i} className="bg-white border border-stone-200 rounded-xl px-5 py-4">

                  <p className="font-semibold text-espresso text-base mb-2">
                    {item.order}
                  </p>

                  <p className="text-base text-stone-600">
                    {item.note}
                  </p>

                </li>

              ))}

            </ol>

          </div>

          <div className="bg-cream/50 border border-roasted-gold/30 rounded-xl px-6 py-5">

            <p className="text-base text-stone-600 leading-relaxed">
              <span className="font-semibold text-espresso">Myth:</span> You need to know a
              “secret menu” to get a good drink. Most people order a standard drink and make
              one small change — like choosing a different milk or adding a flavor.
            </p>

          </div>

          <p className="text-base text-stone-600 leading-relaxed mt-6">
            If you want the simplest next step, start with one of the drinks below. They're
            common on café menus and easy to customize later.
          </p>

        </section>


        {/* Beginner Drinks */}
        <section className="mb-14 scroll-mt-24" id="what-to-order-first">

          <h2 className="text-2xl font-bold text-espresso mb-1">
            The Best Café Drinks for Beginners
          </h2>

          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-7">
            These drinks are widely available and make good starting points for someone new
            to café menus.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

            {seekerDrinks.map((drink) => (

              <Link
                key={drink.slug}
                href={`/drinks/${drink.slug}`}
                className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition flex gap-4"
              >

                <span className="text-3xl shrink-0">{drink.emoji}</span>

                <div>

                  <p className="font-bold text-espresso mb-1 group-hover:text-roasted-gold transition text-base">
                    {drink.name}
                  </p>

                  <p className="text-base text-stone-600 leading-relaxed">
                    {drink.why}
                  </p>

                  <span className="inline-block mt-2 text-base font-semibold text-roasted-gold">
                    Learn more →
                  </span>

                </div>

              </Link>

            ))}

          </div>

          <p className="text-center">

            <Link
              href="/cafe-journey#seeker"
              className="text-base font-semibold text-roasted-gold hover:text-espresso transition"
            >
              See more beginner-friendly drinks →
            </Link>

          </p>

        </section>


        {/* How Menus Work */}
        <section className="mb-14 scroll-mt-24" id="how-menus-work">

          <h2 className="text-2xl font-bold text-espresso mb-1">
            How Do Café Menus Work?
          </h2>

          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-7">
            Nearly every item fits into one of four categories.
          </p>

          <div className="space-y-4 mb-8">

            <div className="flex gap-4 bg-white border border-stone-200 rounded-xl p-5">
              <span className="text-2xl shrink-0">⚡</span>
              <p className="text-base text-stone-600">
                Latte, cappuccino, flat white, cortado, and more. Espresso drinks combine
                espresso with milk in different ratios.
              </p>
            </div>

            <div className="flex gap-4 bg-white border border-stone-200 rounded-xl p-5">
              <span className="text-2xl shrink-0">☕</span>
              <p className="text-base text-stone-600">
                Drip coffee, pour-over, Americano, cold brew, iced coffee. Brewed coffee drinks
                where milk is optional.
              </p>
            </div>

            <div className="flex gap-4 bg-white border border-stone-200 rounded-xl p-5">
              <span className="text-2xl shrink-0">🫖</span>
              <p className="text-base text-stone-600">
                Chai latte, matcha latte, hojicha, English breakfast tea. Tea drinks don’t
                contain espresso by default, though some variations add a shot — such as a
                dirty chai.
              </p>
            </div>

          </div>

        </section>



        {/* Espresso vs Coffee */}
        <section className="mb-14 scroll-mt-24" id="espresso-vs-drip">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            What Is the Difference Between Espresso and Regular Coffee?
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />
          <p className="text-base text-stone-600 leading-relaxed mb-6">
            Almost everything on a café menu is built from one of two things: brewed coffee
            or espresso. Understanding the difference makes the rest of the menu much easier
            to read.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <div className="text-2xl mb-2">☕</div>
              <h3 className="font-bold text-espresso mb-2 text-lg">
                Drip / Filter Coffee
              </h3>
              <p className="text-base text-stone-600 leading-relaxed">
                Coffee brewed by hot water passing through ground coffee in a filter.
                This produces the familiar cup most home coffee makers make.
                Café versions include{' '}
                <Link href="/drinks/pour-over" className="link-jh font-semibold">
                  pour-over
                </Link>.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-bold text-espresso mb-2 text-lg">
                Espresso
              </h3>
              <p className="text-base text-stone-600 leading-relaxed">
                A small, concentrated coffee shot made by pushing hot water through finely
                ground coffee under pressure. It's the base of most named café drinks —
                and also drinks like an{' '}
                <Link href="/drinks/americano" className="link-jh font-semibold">
                  americano
                </Link>.
              </p>
            </div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-xl px-6 py-5">
            <p className="text-base font-semibold text-espresso mb-3">
              Why it matters for ordering:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base text-stone-600">
                <span className="text-roasted-gold mt-0.5 shrink-0">→</span>
                Most named café drinks (latte, mocha, cappuccino, flat white) are espresso
                plus milk in different ratios.
              </li>
              <li className="flex items-start gap-2 text-base text-stone-600">
                <span className="text-roasted-gold mt-0.5 shrink-0">→</span>
                If a drink has a name, it's usually espresso plus milk — and sometimes syrup.
              </li>
              <li className="flex items-start gap-2 text-base text-stone-600">
                <span className="text-roasted-gold mt-0.5 shrink-0">→</span>
                Drip coffee and Americanos are good options when you want a less milky coffee.
              </li>
            </ul>
          </div>
        </section>

        {/* Customize */}
        <section className="mb-14 scroll-mt-24" id="customize">

          <h2 className="text-2xl font-bold text-espresso mb-1">
            Customize Your Drink
          </h2>

          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-7">
            Once you know what you like, small adjustments can change the flavor and texture
            of your drink.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <Link
              href="/make-it-yours/sweetness"
              className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition"
            >
              🍯 Sweetness Guide
              <p className="text-base text-stone-600 leading-relaxed mt-1">Learn how to control sweetness in café drinks — from unsweetened to extra sweet.</p>
            </Link>

            <Link
              href="/make-it-yours/milk"
              className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition"
            >
              🥛 Milk Options
              <p className="text-base text-stone-600 leading-relaxed mt-1">Learn how dairy and plant-based milks change flavor, texture, and foam.</p>
            </Link>

            <Link
              href="/make-it-yours/flavor-add-ons"
              className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition"
            >
              🌿 Flavor Add-Ons
              <p className="text-base text-stone-600 leading-relaxed mt-1">Learn about syrups and flavorings that add sweetness or change the taste of your drink.</p>
            </Link>

            <Link
              href="/make-it-yours/finishing-touches"
              className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition"
            >
              ✨ Finishing Touches
              <p className="text-base text-stone-600 leading-relaxed mt-1">Learn about toppings, drizzles, and foams added on top of the drink.</p>
            </Link>

          </div>

        </section>

        {/* Drink Diagrams */}
        <section className="mb-14 scroll-mt-24" id="drink-diagrams">

          <h2 className="text-2xl font-bold text-espresso mb-1">
            Understanding the Drink Diagrams
          </h2>

          <div className="w-12 h-0.5 bg-roasted-gold mb-6" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

            {/* Diagram Example */}
            <figure className="mx-auto w-[180px] sm:w-[200px] md:w-[220px] text-center">

              <Image
                src="/images/ratios/spanish-latte-ratio-diagram.svg"
                alt="Diagram showing the proportions of a Spanish latte with espresso, milk, and condensed milk"
                width={400}
                height={600}
                className="w-full h-auto"
              />

              <figcaption className="mt-3 text-sm text-stone-500 italic">
                Spanish Latte proportions — top to bottom: milk foam, milk, espresso, condensed milk
              </figcaption>

            </figure>

            {/* Explanation */}
            <div>

              <p className="text-base text-stone-600 leading-relaxed mb-4">
                Many JavaHatch drink pages include diagrams like the Spanish latte example shown here.
              </p>

              <p className="text-base text-stone-600 leading-relaxed mb-4">
                The colored sections represent how much of the drink is made up of espresso, milk, water, foam, tea, ice, or other components.
              </p>

              <p className="text-base text-stone-600 leading-relaxed mb-4">
                The overall glass size also reflects the typical serving size of the drink. Smaller diagrams usually represent drinks served in smaller cups.
              </p>

              <p className="text-base text-stone-600 leading-relaxed">
                These diagrams help you compare drinks quickly and understand how café drinks are built. Cafés may prepare drinks slightly differently, so the diagrams are visual guides rather than exact recipes.
              </p>

            </div>

          </div>

        </section>

        {/* Closing */}
        <section className="scroll-mt-24 border-t border-stone-200 pt-12 mb-4">

          <h2 className="text-2xl font-bold text-espresso mb-4">
            You Don’t Need Coffee Knowledge to Order Confidently
          </h2>

          <p className="text-base text-stone-600 leading-relaxed mb-4 max-w-2xl">
            Understanding a few patterns — espresso plus milk, hot or iced, sweet or not —
            is enough to navigate most café menus. You don’t need to memorize drink names.
          </p>

        </section>

      </div>

      <BottomCTA
        subtext="Continue your café journey with guided drink exploration."
        topAnchor="#ordering-scripts"
        cards={[
          {
            href: '/cafe-journey',
            icon: '☕',
            title: 'Browse Drinks',
            description: 'Explore café classics organized by experience level.',
          },
          {
            href: '/make-it-yours',
            icon: '🎛️',
            title: 'Make It Yours',
            description: 'Guides for customizing milk, sweetness, and flavor.',
          },
        ]}
      />

    </div>
    </>
  )
}