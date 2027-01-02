'use client'

import Link from 'next/link'
import Image from 'next/image'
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
        body="A rotating set of new drinks to try and one monthly cafe culture deep dive."
        links={[
          { label: 'Global Discoveries', href: '#global-discoveries' },
          { label: 'Cafe Passport', href: '#cafe-passport' },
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
            🌍 Cafe Passport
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
        </div>
      </section>

      {/* 4. Discovery Archive -- commented out, no content yet */}
      {/*
      <section className="py-12 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-espresso mb-2">Discovery Archive</h2>
          <p className="text-base text-stone-500 mb-10">Every drink we&apos;ve featured -- tagged by month.</p>
        </div>
      </section>
      */}

      {/* 5. Bottom CTAs */}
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