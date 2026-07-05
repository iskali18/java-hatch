import Image from 'next/image'
import { getDrinksByLevel } from '@/lib/content'
import CafeJourneyClient from '@/components/CafeJourneyClient'

export const metadata = {
  title: 'Learn Café Drinks: Explore by Experience Level',
  description:
    'Learn about café drinks by experience level. Start with familiar drinks, then explore more when you\u2019re ready.',
  alternates: {
    canonical: '/cafe-journey',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Learn', item: 'https://javahatch.com/cafe-journey' },
  ],
}

export default function CafeJourneyPage() {
  const HIDDEN_FROM_JOURNEY = ['vanilla-latte', 'oat-latte', 'iced-latte', 'iced-oat-latte', 'pistachio-latte']

  const seekerDrinks     = getDrinksByLevel('seeker').filter(d => !HIDDEN_FROM_JOURNEY.includes(d.slug))
  const navigatorDrinks  = getDrinksByLevel('navigator')
  const adventurerDrinks = getDrinksByLevel('adventurer')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>

      {/* Hero */}
      <section className="relative h-[340px] overflow-hidden">
        <Image
          src="/images/cafe-journey-hero.jpg"
          alt="Different café drinks arranged from mild milk drinks to bold espresso drinks"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
              Learn Café Drinks
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Explore café drinks by experience level.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-stone-600 leading-relaxed">
            Use the levels below to learn about drinks you may 
            want to try. There are three levels: 
            <strong>Seeker</strong> (beginner), <strong>Navigator</strong> (intermediate), and <strong>Adventurer</strong> (advanced).
          </p>
        </div>

        {/* Client component handles filter bar, level circles, drink cards */}
        <CafeJourneyClient
          seekerDrinks={seekerDrinks as any}
          navigatorDrinks={navigatorDrinks as any}
          adventurerDrinks={adventurerDrinks as any}
        />

      </div>
    </div>
    </>
  )
}
