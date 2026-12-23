'use client'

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
    description:
      'A strikingly purple latte made with Filipino purple yam -- naturally sweet with a vanilla-like warmth.',
    image: '/images/discover/ube-latte.jpg',
    tag: 'Filipino Specialty',
    href: null,
    isNew: true,
  },
  {
    title: 'Vietnamese Egg Coffee',
    description:
      'Strong Vietnamese coffee crowned with a cloud of whipped egg yolk foam. Rich and surprisingly dessert-like.',
    image: '/images/discover/vietnamese-egg-coffee.jpg',
    tag: 'Vietnamese Classic',
    href: '/drinks/vietnamese-egg-coffee',
    isNew: false,
  },
  {
    title: 'Cascara Tea',
    description: 'Brewed from dried coffee cherry husks -- fruity, hibiscus-like, and lightly caffeinated.',
    image: '/images/discover/cascara-tea.jpg',
    tag: 'Coffee Fruit Beverage',
    href: '/drinks/cascara-tea',
    isNew: false,
  },
]

// --- Cafe Passport ---
// Update monthly. Will eventually be pulled from /content/discover/passport/*.md

const cafePassport = {
  month: 'July 2026',
  country: 'Australia',
  flag: '🇦🇺',
  hero_image: '/images/passport/australia.jpg',
  alt: 'A view of a narrow laneway in Melbourne filled with outdoor tables and patrons, representing the city’s independent espresso culture.',
  caption: 'Melbourne’s famous café laneways — where small independent cafés helped shape Australia’s modern espresso culture.',
  photo_credit: 'Photo: Thomas Pavitte / Unsplash',
  headline: 'Australia: The Espresso Standard',
  body: "Australia’s café culture developed around independent espresso bars — particularly in Melbourne, where narrow laneways are lined with small coffee shops serving carefully prepared espresso drinks. Rather than large or heavily flavored drinks, the focus is on balanced espresso and properly textured milk.",
  bullets: [
    'The Flat White — a double espresso topped with finely textured micro-foam. Smaller and more coffee-forward than a typical latte.',
    'Micro-foam Milk — milk is steamed into a glossy, pourable texture so it blends smoothly with espresso rather than sitting as a thick layer of foam.',
    'Laneway Cafés — Melbourne’s narrow laneways concentrate many small cafés into a few blocks, making espresso part of the city’s daily routine.',
    'The Magic — a Melbourne café order made with a double ristretto and milk in a smaller cup for a more concentrated espresso-to-milk balance.',
    'Independent Coffee Culture — Australia’s coffee scene is shaped more by neighborhood cafés and specialty roasters than by large international chains.',
  ],
  featured_drink: 'Flat White',
  featured_drink_slug: 'flat-white',
}

// --- Global Search Data ---
// Updated monthly. Source: Semrush (estimated global search volume).
// As of: Feb 2026. Rising = month-over-month increase vs. January 2026.

const mostSearchedTop3 = [
  { title: 'Latte', searches: '12.8M+', ratio_image: '/images/ratios/latte-ratio-diagram.svg', href: '/drinks/latte' },
  { title: 'Iced Coffee', searches: '11.4M+', ratio_image: '/images/ratios/iced-coffee-ratio-diagram.svg', href: '/drinks/iced-coffee' },
  { title: 'Espresso', searches: '9.7M+', ratio_image: '/images/ratios/espresso-ratio-diagram.svg', href: '/drinks/espresso' },
]

const mostSearchedTable = [
  { rank: 1, drink: 'Latte', level: 'Seeker', volume: '12.8M+', slug: 'latte', marketDriver: 'The universal standard; high search volume driven by oat/almond milk customization.' },
  { rank: 2, drink: 'Iced Coffee', level: 'Seeker', volume: '11.4M+', slug: 'iced-coffee', marketDriver: 'Sustains dominance as a year-round staple, even in cooler February climates.' },
  { rank: 3, drink: 'Espresso', level: 'Navigator', volume: '9.7M+', slug: 'espresso', marketDriver: 'Driven by the home barista movement and educational searches for technical brewing.' },
  { rank: 4, drink: 'Cappuccino', level: 'Navigator', volume: '8.1M+', slug: 'cappuccino', marketDriver: 'A traditional benchmark for café quality and texture-focused espresso drinks.' },
  { rank: 5, drink: 'Cold Brew', level: 'Adventurer', volume: '7.8M+', slug: 'cold-brew', marketDriver: 'Preferred for its smooth profile and frequent use as a base for functional boosters.' },
  { rank: 6, drink: 'Matcha Latte', level: 'Navigator', volume: '7.3M+', slug: 'matcha-latte', marketDriver: 'Rapid growth continues; search fueled by wellness trends and visual social appeal.' },
  { rank: 7, drink: 'Americano', level: 'Navigator', volume: '6.5M+', slug: 'americano', marketDriver: 'A steady, high-volume choice for those seeking a simple, low-calorie black coffee.' },
  { rank: 8, drink: 'Hot Chocolate', level: 'Seeker', volume: '5.7M+', slug: 'hot-chocolate', marketDriver: "Retains a strong seasonal foothold in the Northern Hemisphere's late winter." },
  { rank: 9, drink: 'Mocha', level: 'Seeker', volume: '5.2M+', slug: 'mocha', marketDriver: 'Functions as an affordable luxury, bridging the gap between coffee and dessert.' },
  { rank: 10, drink: 'Flat White', level: 'Navigator', volume: '4.8M+', slug: 'flat-white', marketDriver: 'Gaining traction as consumers move toward more refined, smaller-format espresso drinks.' },
]

const risingTop3 = [
  { title: 'Protein Coffee',  ratio_image: '/images/ratios/protein-coffee-ratio-diagram.svg',  href: '/drinks/protein-coffee',  meta: '+420K', level: 'Seeker' as const },
  { title: 'Pistachio Latte', ratio_image: '/images/ratios/pistachio-latte-ratio-diagram.svg', href: '/drinks/pistachio-latte', meta: '+185K', level: 'Seeker' as const },
  { title: 'Hojicha Latte',   ratio_image: '/images/ratios/hojicha-latte-ratio-diagram.svg',   href: '/drinks/hojicha-latte',   meta: '+155K', level: 'Navigator' as const },
]

const risingTable = [
  { rank: 1,  drink: 'Protein Coffee',     level: 'Seeker',    increase: '+420K', total: '2.7M',  slug: 'protein-coffee',  marketDriver: 'Driven by the \"Proffee\" trend and wellness-focused morning routines.' },
  { rank: 2,  drink: 'Pistachio Latte',    level: 'Seeker',    increase: '+185K', total: '1.1M',  slug: 'pistachio-latte', marketDriver: 'Fueled by seasonal LTOs and the popularity of nutty, creamy profiles.' },
  { rank: 3,  drink: 'Hojicha Latte',      level: 'Navigator', increase: '+155K', total: '950K',  slug: 'hojicha-latte',   marketDriver: 'Emerging as the preferred \"earthy\" alternative to matcha with lower caffeine.' },
  { rank: 4,  drink: 'Lavender Latte',     level: 'Seeker',    increase: '+130K', total: '880K',  slug: null,              marketDriver: 'Popular for its floral profile and associations with \"calming\" café moments.' },
  { rank: 5,  drink: 'Miso Caramel Latte', level: 'Navigator', increase: '+95K',  total: '440K',  slug: null,              marketDriver: 'Reflects the \"Global Flavor\" trend of adding umami depth to sweet drinks.' },
  { rank: 6,  drink: 'Espresso Con Hielo', level: 'Navigator', increase: '+82K',  total: '310K',  slug: null,              marketDriver: 'A minimalist trend focusing on the texture of espresso shaken over ice.' },
  { rank: 7,  drink: 'Salted Honey Latte', level: 'Seeker',    increase: '+75K',  total: '520K',  slug: null,              marketDriver: 'Driven by a move toward natural, botanical-based sweeteners.' },
  { rank: 8,  drink: 'Dirty Chai',         level: 'Navigator', increase: '+72K',  total: '1.5M',  slug: 'dirty-chai',      marketDriver: 'A resurgence of interest in high-caffeine \"espresso-tea\" hybrids.' },
  { rank: 9,  drink: 'Blue Pea Latte',     level: 'Seeker',    increase: '+68K',  total: '290K',  slug: null,              marketDriver: 'High visual appeal for social media and interest in caffeine-free herbals.' },
  { rank: 10, drink: 'Spanish Latte',      level: 'Seeker',    increase: '+62K',  total: '880K',  slug: 'spanish-latte',   marketDriver: 'Growing global curiosity for creamy, condensed-milk based espresso.' },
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

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Discovery', item: 'https://javahatch.com/discovery' },
  ],
}

export default function DiscoveryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
      {/* 1. Hero */}
      <PageHero
        src="/images/discover-hero.jpg"
        alt="Window seating in a quiet café overlooking a street with parked motorbikes, representing the global discovery of local coffee culture."
        credit="Photo: Huỳnh Đạt / Pexels"
        title="Discover"
        subtitle="New drinks, global cafe traditions, and rising trends."
      />

      {/* 1B. Page intro + jump links */}
      <PageIntro
        body="A rotating set of new drinks to try, one monthly cafe culture deep dive, and the Top&#160;10 lists showing what the world is searching for right now."
        links={[
          { label: 'Global Discoveries', href: '#global-discoveries' },
          { label: 'Cafe Passport', href: '#cafe-passport' },
          { label: 'Most Searched Top\u00a010', href: '#most-searched' },
          { label: 'Rising Top\u00a010', href: '#rising' },
        ]}
      />

      {/* 2. Global Discoveries */}
      <section id="global-discoveries" className="scroll-mt-24 pt-6 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-espresso mb-1">Global Discoveries</h2>
        <p className="text-base text-stone-500 mb-6">Emerging café drinks gaining global attention.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
{discoveries.map((drink) => {
  const cardContent = (
    <>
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
    </>
  )

  return drink.href ? (
    <Link
      key={drink.title}
      href={drink.href}
      className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-lg transition-all duration-200"
    >
      {cardContent}
    </Link>
  ) : (
    <div
      key={drink.title}
      className="group bg-white border border-stone-200 rounded-xl overflow-hidden"
    >
      {cardContent}
    </div>
  )
})}
        </div>
      </section>

      {/* 3. Cafe Passport */}
      <section id="cafe-passport" className="scroll-mt-24 py-14 bg-cream/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-roasted-gold mb-5">
            🌍 Cafe Passport &mdash; {cafePassport.month}
          </p>
          <div className="mb-8">
            <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-stone-200">
              <Image
                src={cafePassport.hero_image}
                alt={cafePassport.alt}
                fill
                className="object-cover"
              />
            </div>

            <p className="text-xs text-stone-500 italic mt-2 leading-snug">
              {cafePassport.caption}
              <br />
              {cafePassport.photo_credit}
            </p>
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
          </div>

          <div className="mt-10 pt-6 border-t border-stone-200">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-1">Up next</p>
            <p className="text-base font-semibold text-espresso">Global Search Trends: the Top&#160;10 lists</p>
          </div>
        </div>
      </section>

      {/* 4. Global Search Trends */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section A -- Most Searched */}
        <div id="most-searched" className="scroll-mt-24 mb-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-espresso mb-1">Most Searched Worldwide</h2>
            <p className="text-base text-stone-500 mb-5">The top 10 most searched café drinks globally.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {mostSearchedTop3.map((drink) => (
                <Link
                  key={drink.title}
                  href={drink.href}
                  className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-md transition"
                >
                  <div className="flex justify-center items-center bg-stone-100 py-5 border-b border-stone-200">
                    <Image src={drink.ratio_image} alt={drink.title} width={112} height={112} className="h-28 w-auto object-contain" />
                  </div>
                  <div className="p-4">
                    <h4 className="text-base font-semibold tracking-tight text-espresso mb-1">{drink.title}</h4>
                    <p className="text-sm text-stone-500">{drink.searches} searches/mo</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
              <table className="w-full text-[15px] md:text-[16px] leading-snug">
                <thead>
                  <tr className="bg-stone-50/60 border-b border-stone-200">
                    <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-10">#</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide">Drink</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-28">Level</th>
                    <th className="text-right px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-32">Est. Global Searches/mo</th>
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

            <p className="text-sm text-stone-500 mt-5 leading-relaxed">
              Search demand in February 2026 remains dominated by foundational espresso drinks such as Latte, Iced Coffee, and Espresso, with Matcha Latte continuing to grow as a tea-based alternative.
            </p>
            <p className="text-xs text-stone-400 mt-4">
              Data source: Semrush keyword data (estimated global search volume, February 2026).
            </p>
          </div>
        </div>

        {/* Section B -- Rising */}
        <div id="rising" className="scroll-mt-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-espresso mb-1">Rising in Search</h2>
            <p className="text-base text-stone-500 mb-6">Drinks gaining global curiosity right now.</p>

            <div className="mb-8">
              <Link
                href="/drinks/protein-coffee"
                className="group bg-white border border-stone-200 rounded-2xl overflow-hidden block hover:border-roasted-gold hover:shadow-md transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative w-full aspect-[3/2] bg-stone-100">
                    <Image
                      src="/images/drinks/protein-coffee.jpg"
                      alt="Protein coffee over ice"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-espresso/10" />
                  </div>

                  <div className="p-5 flex flex-col justify-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 mb-2">
                      Featured Rising Drink
                    </p>

                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-espresso">Protein Coffee</h3>
                      <LevelBadge level="seeker" size="sm" />
                    </div>

                    <p className="text-stone-600 text-base leading-relaxed mb-3">
                      Coffee blended with a protein shake or protein milk — a fast-growing café order that looks like an iced latte.
                    </p>

                    <p className="text-sm text-stone-500 tabular-nums mb-4">+420K searches</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-roasted-gold group-hover:text-espresso transition">Learn what it is →</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {risingTop3.map((drink) => (
                <Link
                  key={drink.title}
                  href={drink.href}
                  className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-md transition"
                >
                  <div className="flex justify-center items-center bg-stone-100 py-5 border-b border-stone-200">
                    <Image src={drink.ratio_image} alt={drink.title} width={112} height={112} className="h-28 w-auto object-contain" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-base font-semibold tracking-tight text-espresso">{drink.title}</h4>
                      <LevelBadge level={drink.level.toLowerCase() as 'seeker' | 'navigator' | 'adventurer'} size="sm" />
                    </div>
                    <p className="text-sm text-stone-500">{drink.meta} searches</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
              <table className="w-full text-[15px] md:text-[16px] leading-snug">
                <thead>
                  <tr className="bg-stone-50/60 border-b border-stone-200">
                    <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-10">#</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide">Drink</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-28">Level</th>
                    <th className="text-right px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-32">Increase</th>
                    <th className="text-right px-4 py-3 text-sm font-semibold text-stone-700 tracking-wide w-32 hidden md:table-cell">
                      Est. Global Searches/mo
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

            <p className="text-sm text-stone-500 mt-5 leading-relaxed">
              The rising list points to growing interest in functional ingredients, global flavor influences, and more distinctive espresso-based drinks, with Protein Coffee and Pistachio Latte leading the strongest gains among drinks that fit clearly within café culture.
            </p>
            <p className="text-xs text-stone-400 mt-4">
              Data source: Semrush keyword data (estimated month-over-month search growth, February 2026). &ldquo;Rising&rdquo; reflects the largest increase vs. January 2026.
            </p>
          </div>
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
        subtext="Continue learning with guided drink exploration."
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
    </>
  )
}