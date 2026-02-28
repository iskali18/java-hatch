import Image from 'next/image'
import { getDrinksByLevel } from '@/lib/content'
import { LADDER } from '@/lib/ladder'
import DrinkCard from '@/components/DrinkCard'
import JourneyHint from '@/components/JourneyHint'

export const metadata = {
  title: 'Café Journey - JavaHatch',
  description: 'Explore café drinks organized by experience level. Start with comfortable drinks, then branch out when you\'re ready.',
}

export default function CafeJourneyPage() {
  const seekerDrinks = getDrinksByLevel('seeker')
  const navigatorDrinks = getDrinksByLevel('navigator')
  const adventurerDrinks = getDrinksByLevel('adventurer')

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[340px] overflow-hidden">
        <Image
          src="/images/cafe-journey-hero.jpg"
          alt="An arrangement of café drinks at different levels"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Your Café Journey
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Explore café drinks organized by experience level. Start with comfortable flavors, then branch out when you're ready.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <JourneyHint />
        </div>

        {/* Level Key Map */}
        <div className="mb-14">
          <h2 className="text-2xl font-bold text-espresso text-center mb-2">
            Start with what feels familiar, then explore at your own pace.
          </h2>
          <p className="text-center text-stone-500 text-sm mb-10">
            Click a level to jump to that section
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">

            {/* Seeker Circle */}
            <a href="#seeker" className="group">
              <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
                <span className="text-4xl mb-3">{LADDER.seeker.emoji}</span>
                <span className="text-lg font-bold text-seeker mb-2">{LADDER.seeker.label}</span>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {LADDER.seeker.description}
                </p>
              </div>
            </a>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center w-8 shrink-0">
              <svg className="w-6 h-6 text-roasted-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Navigator Circle */}
            <a href="#navigator" className="group">
              <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
                <span className="text-4xl mb-3">{LADDER.navigator.emoji}</span>
                <span className="text-lg font-bold text-navigator mb-2">{LADDER.navigator.label}</span>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {LADDER.navigator.description}
                </p>
              </div>
            </a>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center w-8 shrink-0">
              <svg className="w-6 h-6 text-roasted-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Adventurer Circle */}
            <a href="#adventurer" className="group">
              <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
                <span className="text-4xl mb-3">{LADDER.adventurer.emoji}</span>
                <span className="text-lg font-bold text-adventurer mb-2">{LADDER.adventurer.label}</span>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {LADDER.adventurer.description}
                </p>
              </div>
            </a>

          </div>
        </div>

        {/* Seeker Section */}
        <section id="seeker" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-3 h-3 rounded-full bg-seeker"></div>
            <h2 className="text-3xl font-bold text-espresso">{LADDER.seeker.label}</h2>
            <span className="text-2xl">{LADDER.seeker.emoji}</span>
          </div>
          <p className="text-stone-600 mb-6">
            {LADDER.seeker.description}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seekerDrinks.map((drink: any) => (
              <DrinkCard
                key={drink.slug}
                slug={drink.slug}
                title={drink.title}
                summary_one_liner={drink.summary_one_liner}
                level={drink.level}
                ratio_image={drink.ratio_image}
                strength={drink.strength}
                served={drink.served}
                base={drink.base}
              />
            ))}
          </div>
        </section>

        {/* Navigator Section */}
        <section id="navigator" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-3 h-3 rounded-full bg-navigator"></div>
            <h2 className="text-3xl font-bold text-espresso">{LADDER.navigator.label}</h2>
            <span className="text-2xl">{LADDER.navigator.emoji}</span>
          </div>
          <p className="text-stone-600 mb-6">
            {LADDER.navigator.description}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {navigatorDrinks.map((drink: any) => (
              <DrinkCard
                key={drink.slug}
                slug={drink.slug}
                title={drink.title}
                summary_one_liner={drink.summary_one_liner}
                level={drink.level}
                ratio_image={drink.ratio_image}
                strength={drink.strength}
                served={drink.served}
                base={drink.base}
              />
            ))}
          </div>
        </section>

        {/* Adventurer Section */}
        <section id="adventurer" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-3 h-3 rounded-full bg-adventurer"></div>
            <h2 className="text-3xl font-bold text-espresso">{LADDER.adventurer.label}</h2>
            <span className="text-2xl">{LADDER.adventurer.emoji}</span>
          </div>
          <p className="text-stone-600 mb-6">
            {LADDER.adventurer.description}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adventurerDrinks.map((drink: any) => (
              <DrinkCard
                key={drink.slug}
                slug={drink.slug}
                title={drink.title}
                summary_one_liner={drink.summary_one_liner}
                level={drink.level}
                ratio_image={drink.ratio_image}
                strength={drink.strength}
                served={drink.served}
                base={drink.base}
              />
            ))}
          </div>
        </section>

        {/* Next steps — dual CTA */}
        <div>
          <h2 className="text-2xl font-bold text-espresso text-center mb-8">
            Where would you like to go next?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Card 1 — Customize */}
            <div className="bg-cream rounded-xl p-8 flex flex-col">
              <div className="text-3xl mb-4">🍯</div>
              <h3 className="text-xl font-bold text-espresso mb-3">
                Ready to Customize?
              </h3>
              <p className="text-stone-700 leading-relaxed flex-1 mb-6">
                Learn how sweetness, milk, and finishing touches change the drink you already enjoy.
              </p>
              <a
                href="/make-it-yours"
                className="inline-block bg-roasted-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-espresso transition text-center"
              >
                Customize Your Drink →
              </a>
            </div>

            {/* Card 2 — Discovery */}
            <div className="bg-white border border-stone-200 rounded-xl p-8 flex flex-col">
              <div className="text-3xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-espresso mb-3">
                Curious to Try Something New?
              </h3>
              <p className="text-stone-700 leading-relaxed flex-1 mb-6">
                Explore emerging café drinks from around the world — and what makes them unique.
              </p>
              <a
                href="/discovery"
                className="inline-block bg-white border-2 border-roasted-gold text-roasted-gold px-6 py-3 rounded-lg font-semibold hover:bg-roasted-gold hover:text-white transition text-center"
              >
                Visit Discovery →
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
