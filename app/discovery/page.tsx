import Link from 'next/link'
import Image from 'next/image'
import LevelBadge from '@/components/LevelBadge'
import PageHero from '@/components/PageHero'
import PageIntro from '@/components/PageIntro'
import BottomCTA from '@/components/BottomCTA'

// --- Global Discoveries ---
// FIFO rotation -- always keep 3. Each month add 1-2 new entries at the TOP,
// remove the same number from the BOTTOM, and move removed entries to `archive`.

const discoveries = [
  {
    title: 'Ube Latte',
    description: 'A strikingly purple latte made with Filipino purple yam -- naturally sweet with a vanilla-like warmth.',
    image: '/images/discover/ube-latte.jpg',
    tag: 'Filipino Specialty',
    href: '/discovery',
    isNew: true,
  },
  {
    title: 'Vietnamese Egg Coffee',
    description: 'Strong Vietnamese coffee crowned with a cloud of whipped egg yolk foam. Rich and surprisingly dessert-like.',
    image: '/images/discover/vietnamese-egg-coffee.jpg',
    tag: 'Vietnamese Classic',
    href: '/discovery',
    isNew: false,
  },
  {
    title: 'Cascara Tea',
    description: 'Brewed from dried coffee cherry husks -- fruity, hibiscus-like, and lightly caffeinated.',
    image: '/images/discover/cascara-tea.jpg',
    tag: 'Coffee Fruit Beverage',
    href: '/discovery',
    isNew: false,
  },
]

// --- Cafe Passport ---
// Update monthly. Will eventually be pulled from /content/discover/passport/*.md

const cafePassport = {
  month: 'February 2026',
  country: 'Australia',
  flag: '🇦🇺',
  hero_image: '/images/passport/australia.jpg',
  headline: 'Where the Flat White was born -- and perfected',
  body: "Australia takes coffee seriously -- and has for decades. Postwar Italian and Greek immigrants planted the seeds of a cafe culture that grew into something uniquely its own: independent, skilled, and deeply social. Here, the neighbourhood cafe is a local institution, and a well-made espresso is simply expected.",
  bullets: [
    "The Flat White -- Australia's gift to the world. Espresso with silky microfoam, no frills, nothing to hide behind.",
    "The Magic -- an order you won't always see on the menu. A double ristretto with just enough milk to round the sweetness. Ask for it.",
    'The Long Black -- hot water with a double espresso poured over it. Crema intact, stronger than an Americano, and the everyday choice for purists.',
  ],
  featured_drink: 'Flat White',
  featured_drink_slug: 'flat-white',
  also_try: 'Long Black',
  also_try_slug: null as string | null,
}

// --- Global Search Data ---
// Updated monthly. Source: Global search volume insights (Google/Gemini).
// As of: 2/25/26. Data period: Nov 1, 2025 - Jan 31, 2026.

const mostSearchedTop3 = [
  { title: 'Cappuccino', searches: '~2.4M', image: '/images/drinks/cappuccino.jpg', href: '/drinks/cappuccino' },
  { title: 'Latte', searches: '~1.8M', image: '/images/drinks/latte.jpg', href: '/drinks/latte' },
  { title: 'Espresso', searches: '~1.5M', image: '/images/drinks/espresso.jpg', href: '/drinks/espresso' },
]

const mostSearchedTable = [
  { rank: 1, drink: 'Cappuccino', level: 'Seeker', volume: '~2.4M', slug: 'cappuccino', marketDriver: 'The to-go standard for commuters and morning rituals.' },
  { rank: 2, drink: 'Latte', level: 'Seeker', volume: '~1.8M', slug: 'latte', marketDriver: 'The canvas drink -- plant milks and seasonal syrups keep it trending.' },
  { rank: 3, drink: 'Espresso', level: 'Seeker', volume: '~1.5M', slug: 'espresso', marketDriver: 'Home espresso machines and curiosity about pure flavor.' },
  { rank: 4, drink: 'Americano', level: 'Seeker', volume: '~950K', slug: 'americano', marketDriver: 'A clean, zero-sugar option when people want simple caffeine.' },
  { rank: 5, drink: 'Matcha Latte', level: 'Navigator', volume: '~880K', slug: 'matcha-latte', marketDriver: 'Steady coffee alternative energy with a wellness halo.' },
  { rank: 6, drink: 'Mocha', level: 'Seeker', volume: '~720K', slug: 'mocha', marketDriver: 'A comfort bridge for dessert-leaning coffee drinkers.' },
  { rank: 7, drink: 'Iced Coffee', level: 'Seeker', volume: '~650K', slug: 'iced-coffee', marketDriver: 'Seasonal warm-weather spike and easy ordering.' },
  { rank: 8, drink: 'Flat White', level: 'Navigator', volume: '~580K', slug: 'flat-white', marketDriver: 'Third-wave status drink -- milk texture and strength cues.' },
  { rank: 9, drink: 'Macchiato', level: 'Navigator', volume: '~440K', slug: 'macchiato', marketDriver: 'Correction interest: traditional vs. chain interpretations.' },
  { rank: 10, drink: 'Cold Brew', level: 'Seeker', volume: '~410K', slug: 'cold-brew', marketDriver: 'Smoother perceived acidity -- popular with sensitive stomachs.' },
]

const risingTop3 = [
  { title: 'Pistachio Latte', image: '/images/drinks/pistachio-latte.jpg', href: '/discovery', meta: '+112K / mo', level: 'Navigator' as const },
  { title: 'Protein Coffee', image: '/images/drinks/protein-coffee.jpg', href: '/discovery', meta: '+64K / mo', level: 'Navigator' as const },
  { title: 'Hojicha Latte', image: '/images/drinks/hojicha-latte.jpg', href: '/drinks/hojicha-latte', meta: '+56K / mo', level: 'Navigator' as const },
]

const risingTable = [
  { rank: 1, drink: 'Pistachio Latte', level: 'Navigator', increase: '+112K', total: '165K', slug: null, marketDriver: 'Riding the nut-butter flavor trend.' },
  { rank: 2, drink: 'Protein Coffee', level: 'Navigator', increase: '+64K', total: '180K', slug: null, marketDriver: 'High-protein diet and coffee-as-fuel searches.' },
  { rank: 3, drink: 'Hojicha Latte', level: 'Navigator', increase: '+56K', total: '95K', slug: 'hojicha-latte', marketDriver: 'A roasted, low-caffeine alternative for people moving off matcha.' },
  { rank: 4, drink: 'Lavender Latte', level: 'Navigator', increase: '+40K', total: '75K', slug: null, marketDriver: 'Spring menu seasonality and floral flavor curiosity.' },
  { rank: 5, drink: 'Mushroom Coffee', level: 'Navigator', increase: '+21K', total: '92K', slug: null, marketDriver: 'Functional beverage growth -- focus and calm energy.' },
  { rank: 6, drink: 'Einspanner', level: 'Adventurer', increase: '+26K', total: '55K', slug: null, marketDriver: 'K-cafe aesthetics and whipped cream photo drinks.' },
  { rank: 7, drink: 'Ube Latte', level: 'Adventurer', increase: '+22K', total: '48K', slug: null, marketDriver: 'Viral interest in naturally vibrant SE Asian flavors.' },
  { rank: 8, drink: 'Dirty Matcha', level: 'Adventurer', increase: '+17K', total: '42K', slug: null, marketDriver: 'High-productivity energy hack searches.' },
  { rank: 9, drink: 'Dirty Coffee', level: 'Navigator', increase: '+15K', total: '38K', slug: null, marketDriver: 'Short-form video performance.' },
  { rank: 10, drink: 'Cortado', level: 'Navigator', increase: '+12K', total: '350K', slug: 'cortado', marketDriver: 'Steady professionalization of the average order.' },
]

// --- Tag color helper ---

function tagStyle(tag: string) {
  switch (tag) {
    case 'Filipino Specialty':    return 'bg-sky-100 text-sky-800'
    case 'Vietnamese Classic':    return 'bg-amber-100 text-amber-800'
    case 'Coffee Fruit Beverage': return 'bg-emerald-100 text-emerald-800'
    case 'Local Cafe Tradition':  return 'bg-rose-100 text-rose-800'
    case 'Seasonal Menu Item':    return 'bg-violet-100 text-violet-800'
    default:                      return 'bg-stone-100 text-stone-600'
  }
}

// ---------------------------------------------------------------------------

export default function DiscoveryPage() {
  return (
    <div>
      {/* 1. Hero */}
      <PageHero
        src="/images/discover-hero.jpg"
        alt="A variety of cafe drinks from around the world"
        title="Discover"
        subtitle="New drinks, global cafe traditions, and rising trends."
      />

      {/* 1B. Page intro + jump links */}
      <PageIntro
        body="A rotating set of new drinks to try, one monthly cafe culture deep dive, and the Top&#160;10 lists showing what the world is searching for right now."
        links={[
          { label: 'Global Discoveries',    href: '#global-discoveries' },
          { label: 'Cafe Passport',          href: '#cafe-passport' },
          { label: 'Most Searched Top\u00a010', href: '#most-searched' },
          { label: 'Rising Top\u00a010',        href: '#rising' },
        ]}
      />

      {/* 2. Global Discoveries */}
      {/* FIFO: add new entries at the top, remove from the bottom, move removed to archive */}
      <section id="global-discoveries" className="scroll-mt-24 pt-6 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-espresso mb-1">Global Discoveries</h2>
        <p className="text-base text-stone-500 mb-6">New flavors gaining attention around the world.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {discoveries.map((drink) => (
            <Link
              key={drink.title}
              href={drink.href}
              className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-lg transition-all duration-200"
            >
              <div className="relative w-full aspect-[3/2] bg-stone-100 overflow-hidden">
                <Image
                  src={drink.image}
                  alt={drink.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tagStyle(drink.tag)}`}>
                    {drink.tag}
                  </span>
                  {drink.isNew && (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-roasted-gold text-white">
                      New
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-espresso mb-2">{drink.title}</h3>
                <p className="text-base text-stone-600 leading-relaxed">{drink.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Cafe Passport */}
      <section id="cafe-passport" className="scroll-mt-24 py-14 bg-cream/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-roasted-gold mb-5">
            🌍 Cafe Passport &mdash; {cafePassport.month}
          </p>

          <div className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden bg-stone-200 mb-8">
            <Image
              src={cafePassport.hero_image}
              alt={`Cafe culture in ${cafePassport.country}`}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{cafePassport.flag}</span>
            <h2 className="text-3xl font-semibold text-espresso">{cafePassport.headline}</h2>
          </div>

          <p className="text-stone-600 text-base leading-relaxed mb-4">{cafePassport.body}</p>

          <ul className="mb-8 space-y-2">
            {cafePassport.bullets.map((bullet, i) => (
              <li key={i} className="text-stone-600 text-base leading-relaxed flex gap-2">
                <span className="text-roasted-gold mt-1">&#8226;</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Passport CTAs (kept) */}
          <div className="flex flex-col sm:flex-row gap-6">
            {cafePassport.featured_drink && (
              <div className="border-l-4 border-roasted-gold pl-5">
                <p className="text-sm text-stone-400 mb-1">Signature drink</p>
                {cafePassport.featured_drink_slug ? (
                  <Link href={`/drinks/${cafePassport.featured_drink_slug}`} className="text-lg font-semibold link-jh">
                    {cafePassport.featured_drink} &rarr;
                  </Link>
                ) : (
                  <span className="text-lg font-semibold text-espresso">
                    {cafePassport.featured_drink}
                    <span className="text-sm font-normal text-stone-400 ml-2">(coming soon)</span>
                  </span>
                )}
              </div>
            )}
            {cafePassport.also_try && (
              <div className="border-l-4 border-stone-200 pl-5">
                <p className="text-sm text-stone-400 mb-1">Also try</p>
                {cafePassport.also_try_slug ? (
                  <Link href={`/drinks/${cafePassport.also_try_slug}`} className="text-lg font-semibold link-jh">
                    {cafePassport.also_try} &rarr;
                  </Link>
                ) : (
                  <span className="text-lg font-semibold text-espresso">
                    {cafePassport.also_try}
                    <span className="text-sm font-normal text-stone-400 ml-2">(coming soon)</span>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Bridge — editorial transition to next section */}
          <div className="mt-10 pt-6 border-t border-stone-200">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-1">
              Up next
            </p>
            <p className="text-base font-semibold text-espresso">
              Global Search Trends: the Top&#160;10 lists
            </p>
          </div>
        </div>
      </section>

      {/* 4. Global Search Trends */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section A -- Most Searched */}
        <div id="most-searched" className="scroll-mt-24 mb-12">
          <h2 className="text-2xl font-bold text-espresso mb-1">Most Searched Worldwide</h2>
          <p className="text-base text-stone-500 mb-5">The cafe classics people search for again and again.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {mostSearchedTop3.map((drink) => (
              <Link
                key={drink.title}
                href={drink.href}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-lg transition"
              >
                <div className="relative w-full aspect-[3/2] bg-stone-100 overflow-hidden">
                  <Image
                    src={drink.image}
                    alt={drink.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-xl font-semibold tracking-tight text-espresso mb-2">{drink.title}</h4>
                  <p className="text-sm text-stone-500">{drink.searches} global searches/mo</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-stone-200 rounded-xl overflow-hidden">
            <table className="w-full text-[15px] md:text-[16px] leading-snug">
              <thead>
                <tr className="bg-stone-50/60 border-b border-stone-200">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-10">#</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide">Drink</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-28">Level</th>
                  <th className="text-right px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-32">Global Searches/mo</th>
                </tr>
              </thead>
              <tbody>
                {mostSearchedTable.map((row, i) => (
                  <tr
                    key={row.rank}
                    className={`border-b border-stone-100 last:border-0 hover:bg-stone-50/70 transition-colors ${i < 3 ? 'bg-amber-50/30' : ''}`}
                  >
                    <td className="px-4 py-2.5 text-stone-400 text-sm">{row.rank}</td>
                    <td className="px-4 py-2.5 font-medium text-espresso">
                      <div className="flex flex-col gap-0.5">
                        <div>
                          {row.slug ? (
                            <Link href={`/drinks/${row.slug}`} className="link-jh">
                              {row.drink}
                            </Link>
                          ) : (
                            row.drink
                          )}
                        </div>
                        <div className="text-stone-600 font-normal text-[13px] leading-snug">{row.marketDriver}</div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <LevelBadge level={row.level.toLowerCase() as 'seeker' | 'navigator' | 'adventurer'} size="sm" />
                    </td>
                    <td className="px-4 py-2.5 text-right text-stone-700 font-medium whitespace-nowrap tabular-nums">{row.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section B -- Rising */}
        <div id="rising" className="scroll-mt-24">
          <h2 className="text-2xl font-bold text-espresso mb-1">Rising in Search</h2>
          <p className="text-base text-stone-500 mb-6">Drinks gaining global curiosity right now.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {risingTop3.map((drink) => (
              <Link
                key={drink.title}
                href={drink.href}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-lg transition"
              >
                <div className="relative w-full aspect-[3/2] bg-stone-100 overflow-hidden">
                  <Image
                    src={drink.image}
                    alt={drink.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xl font-semibold tracking-tight text-espresso mb-0.5">{drink.title}</h4>
                    <p className="text-sm text-stone-400">{drink.meta}</p>
                  </div>
                  <div className="shrink-0">
                    <LevelBadge level={drink.level.toLowerCase() as 'seeker' | 'navigator' | 'adventurer'} size="sm" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-stone-200 rounded-xl overflow-hidden">
            <table className="w-full text-[15px] md:text-[16px] leading-snug">
              <thead>
                <tr className="bg-stone-50/60 border-b border-stone-200">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-10">#</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide">Drink</th>
                  <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-28">Level</th>
                  <th className="text-right px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-32">Increase</th>
                  <th className="text-right px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-32 hidden md:table-cell">
                    Global Searches/mo
                  </th>
                </tr>
              </thead>
              <tbody>
                {risingTable.map((row, i) => (
                  <tr
                    key={row.rank}
                    className={`border-b border-stone-100 last:border-0 hover:bg-stone-50/70 transition-colors ${i < 3 ? 'bg-emerald-50/30' : ''}`}
                  >
                    <td className="px-4 py-2.5 text-stone-400 text-sm">{row.rank}</td>
                    <td className="px-4 py-2.5 font-medium text-espresso">
                      <div className="flex flex-col gap-0.5">
                        <div>
                          {row.slug ? (
                            <Link href={`/drinks/${row.slug}`} className="link-jh">
                              {row.drink}
                            </Link>
                          ) : (
                            row.drink
                          )}
                        </div>
                        <div className="text-stone-600 font-normal text-[13px] leading-snug">{row.marketDriver}</div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <LevelBadge level={row.level.toLowerCase() as 'seeker' | 'navigator' | 'adventurer'} size="sm" />
                    </td>
                    <td className="px-4 py-2.5 text-right text-stone-700 font-medium whitespace-nowrap tabular-nums">{row.increase}</td>
                    <td className="px-4 py-2.5 text-right text-stone-700 font-medium whitespace-nowrap tabular-nums hidden md:table-cell">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-stone-400 mt-4 text-center max-w-4xl mx-auto">
            As of 2/25/26. Data period: Nov 1, 2025 &ndash; Jan 31, 2026. Source: Global search volume insights (Google/Gemini).
            &ldquo;Most Searched&rdquo; reflects highest overall volume. &ldquo;Rising&rdquo; reflects the largest increase in global search interest during this period.
          </p>
        </div>
      </section>

      {/* 5. Discovery Archive -- commented out, no content yet */}
      {/*
      <section className="py-12 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-espresso mb-2">Discovery Archive</h2>
          <p className="text-base text-stone-500 mb-10">Every drink we&apos;ve featured -- tagged by month.</p>
        </div>
      </section>
      */}

      {/* 6. Bottom CTAs */}
      <BottomCTA
        subtext="Continue your cafe journey with guided drink exploration."
        topAnchor="#global-discoveries"
        cards={[
          {
            href: '/cafe-journey',
            icon: '☕',
            title: 'Browse Drinks',
            description: 'Explore cafe classics organized by experience level.',
          },
          {
            href: '/compare',
            icon: '⚖️',
            title: 'Compare Drinks',
            description: 'See side-by-side guides to help you choose what to order.',
          },
        ]}
      />
    </div>
  )
}