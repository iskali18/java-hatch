import Link from 'next/link'
import Image from 'next/image'
import { getAllDrinks } from '@/lib/content'
import DrinkCard from '@/components/DrinkCard'


const mostSearched = [
  {
    slug: 'cappuccino',
    title: 'Cappuccino',
    searches: '~2.4M global searches per month',
    searchVolume: '~2.4M',
    growth: null,
    insight: 'Equal parts espresso, steamed milk, and foam — the drink that defined café culture.',
    image: '/images/drinks/cappuccino.jpg',
  },
  {
    slug: 'latte',
    title: 'Latte',
    searches: '~1.8M global searches per month',
    searchVolume: '~1.8M',
    growth: null,
    insight: 'Espresso with steamed milk — smooth, customizable, and the most ordered café drink worldwide.',
    image: '/images/drinks/latte.jpg',
  },
  {
    slug: 'espresso',
    title: 'Espresso',
    searches: '~1.5M global searches per month',
    searchVolume: '~1.5M',
    growth: null,
    insight: 'The foundation of almost every café drink. Small, strong, and endlessly versatile.',
    image: '/images/drinks/espresso.jpg',
  },
]

const risingDrinks = [
  {
    slug: null,
    title: 'Mushroom Coffee',
    searches: '~205K global searches per month',
    searchVolume: '~205K',
    growth: '↑ Rising fast',
    insight: 'Functional coffee blended with adaptogenic mushrooms. Gaining interest as a smoother, wellness-focused alternative to regular coffee.',
    image: '/images/drinks/mushroom-coffee.jpg',
    href: '/discovery',
  },
  {
    slug: null,
    title: 'Vietnamese Salt Coffee',
    searches: '~142K global searches per month',
    searchVolume: '~142K',
    growth: '↑ Trending',
    insight: 'A Vietnamese specialty — strong coffee balanced with a lightly salted cream layer. Unusually addictive.',
    image: '/images/drinks/vietnamese-salt-coffee.jpg',
    href: '/discovery',
  },
  {
    slug: 'flat-white',
    title: 'Flat White',
    searches: '~128K global searches per month',
    searchVolume: '~128K',
    growth: '↑ Growing',
    insight: 'An espresso drink with velvety microfoam and a stronger coffee-to-milk ratio than a latte. A café staple spreading globally.',
    image: '/images/drinks/flat-white.jpg',
    href: '/drinks/flat-white',
  },
]

export default function HomePage() {
  const allDrinks = getAllDrinks()
  const popularDrinks = allDrinks.slice(0, 6)
  
  return (
    <div>

      {/* 1. Hero */}
      <section className="relative h-[500px] overflow-hidden">
        <Image
          src="/images/hero-banner.jpg"
          alt="Café drinks arranged on a table"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-10 h-full flex items-center justify-center bg-espresso/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              Decode the Café Menu
            </h1>
            <p className="text-xl text-white mb-8 max-w-2xl mx-auto font-medium drop-shadow-[0_1px_5px_rgba(0,0,0,0.6)]">
              Learn what café drinks actually are, how they taste, and order with confidence — no snobbery required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/start-here" className="bg-roasted-gold text-white px-8 py-3 rounded-lg font-semibold hover:bg-espresso transition">
                Start Here
              </Link>
              <Link href="/cafe-journey" className="bg-white text-espresso px-8 py-3 rounded-lg font-semibold border-2 border-white hover:bg-stone-50 transition">
                Browse Drinks
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Start Your Café Journey */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-espresso mb-2 text-center">
          Start Your Café Journey
        </h2>
        <p className="text-stone-600 text-center mb-12">
          Choose where you are today — you can always move forward later.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">

          <Link href="/cafe-journey#seeker" className="group">
            <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
              <span className="text-4xl mb-3">🌱</span>
              <span className="text-lg font-bold text-seeker mb-2">Seeker</span>
              <p className="text-xs text-stone-500 leading-relaxed">Comfortable, approachable drinks that build confidence ordering at cafés.</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center justify-center w-8 shrink-0">
            <svg className="w-6 h-6 text-roasted-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <Link href="/cafe-journey#navigator" className="group">
            <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
              <span className="text-4xl mb-3">🧭</span>
              <span className="text-lg font-bold text-navigator mb-2">Navigator</span>
              <p className="text-xs text-stone-500 leading-relaxed">Balanced drinks where ratio, preparation, and texture become easier to recognize.</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center justify-center w-8 shrink-0">
            <svg className="w-6 h-6 text-roasted-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <Link href="/cafe-journey#adventurer" className="group">
            <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
              <span className="text-4xl mb-3">🚀</span>
              <span className="text-lg font-bold text-adventurer mb-2">Adventurer</span>
              <p className="text-xs text-stone-500 leading-relaxed">Bold or distinctive drinks that explore brewing methods and intensity.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* 3. Popular Drinks */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-espresso mb-8 text-center">Popular Drinks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDrinks.map((drink: any) => (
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
          <div className="text-center mt-8">
            <Link href="/cafe-journey" className="link-jh font-semibold">
              View All Drinks →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Not Sure Where to Start */}
      <section className="py-14 bg-cream/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-espresso mb-2">Not Sure Where to Start?</h2>
          <p className="text-stone-600 mb-10">Choose what sounds most like you:</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <div className="flex items-start gap-4 bg-white border border-stone-200 rounded-xl px-7 py-5 text-left flex-1">
              <span className="text-2xl shrink-0">☕</span>
              <div>
                <div className="text-lg font-semibold tracking-tight text-espresso mb-2">I like smooth, comforting drinks</div>
                <div className="text-base text-stone-500 flex flex-wrap gap-x-2 gap-y-1">
                  <Link href="/drinks/latte" className="link-jh">Latte</Link>
                  <span>·</span>
                  <Link href="/drinks/vanilla-latte" className="link-jh">Vanilla Latte</Link>
                  <span>·</span>
                  <Link href="/drinks/chai-latte" className="link-jh">Chai Latte</Link>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white border border-stone-200 rounded-xl px-7 py-5 text-left flex-1">
              <span className="text-2xl shrink-0">🔥</span>
              <div>
                <div className="text-lg font-semibold tracking-tight text-espresso mb-2">I want bolder, stronger flavor</div>
                <div className="text-base text-stone-500 flex flex-wrap gap-x-2 gap-y-1">
                  <Link href="/drinks/cappuccino" className="link-jh">Cappuccino</Link>
                  <span>·</span>
                  <Link href="/drinks/americano" className="link-jh">Americano</Link>
                  <span>·</span>
                  <Link href="/drinks/matcha-latte" className="link-jh">Matcha Latte</Link>
                </div>
              </div>
            </div>

            <Link href="/discovery" className="flex items-start gap-4 bg-white border border-stone-200 rounded-xl px-7 py-5 hover:border-roasted-gold hover:shadow-md transition text-left flex-1">
              <span className="text-2xl shrink-0">🌿</span>
              <div>
                <div className="text-lg font-semibold tracking-tight text-espresso mb-2">I'm curious to try something new</div>
                <div className="text-base text-stone-500">Explore trending drinks</div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* 5. Global Café Searches */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-espresso mb-2 text-center">Global Café Searches</h2>
        <p className="text-stone-500 text-center mb-12">
          What people around the world are searching for right now.
        </p>

        {/* Row 1 — Most Searched */}
        <div className="mb-10">
          <h3 className="text-2xl font-semibold text-espresso mb-1">Most Searched Worldwide</h3>
          <p className="text-base text-stone-500 mb-5">The café classics people search for again and again.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {mostSearched.map((drink) => (
              <Link
                key={drink.slug}
                href={`/drinks/${drink.slug}`}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-lg transition"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-stone-100">
                  <Image src={drink.image} alt={drink.title} fill className="object-cover group-hover:scale-103 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <h4 className="text-xl font-semibold tracking-tight text-espresso mb-2">{drink.title}</h4>
                  <p className="text-sm text-stone-600/70 mb-2">{drink.searchVolume} global monthly searches</p>
                  <p className="text-base text-stone-600 leading-relaxed">{drink.insight}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Row 2 — Rising */}
        <div>
          <h3 className="text-2xl font-semibold text-espresso mb-1">Rising in Global Search</h3>
          <p className="text-base text-stone-500 mb-5">Drinks seeing the fastest growth in global search interest.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {risingDrinks.map((drink) => (
              <Link
                key={drink.title}
                href={drink.href ?? '/discovery'}
                className="group bg-white border border-stone-200 rounded-xl overflow-hidden hover:border-roasted-gold hover:shadow-lg transition"
              >
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-stone-100">
                  <Image src={drink.image} alt={drink.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <h4 className="text-xl font-semibold tracking-tight text-espresso mb-2">{drink.title}</h4>
                  <p className="text-sm text-stone-600/70 mb-2">{drink.searchVolume} global monthly searches</p>
                  <p className="text-base text-stone-600 leading-relaxed">{drink.insight}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Citation */}
        <div className="mt-10 pt-6 border-t border-stone-200">
          <p className="text-sm text-stone-400 leading-relaxed max-w-3xl mx-auto text-center">
            Data period: Nov 1, 2025 – Jan 31, 2026. Source: Global search volume insights (Google/Gemini). "Most Searched" reflects highest overall search volume. "Rising" reflects the largest increase in global search interest during this period.
          </p>
        </div>

        <div className="text-center mt-6">
          <Link href="/discovery" className="link-jh font-semibold">
            See emerging trends →
          </Link>
        </div>
      </section>

      {/* 6. Discover Something New */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-espresso mb-2 text-center">Discover Something New</h2>
          <p className="text-stone-500 text-center text-sm mb-8">Trending in cafés around the world.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-stone-200 hover:border-roasted-gold hover:shadow-lg transition">
              <div className="text-3xl mb-3">🟣</div>
              <h3 className="text-xl font-semibold text-espresso mb-2">Ube Latte</h3>
              <p className="text-stone-600 text-sm mb-3">A vibrant purple latte made with ube — a Filipino purple yam. Naturally sweet with a vanilla-like flavor.</p>
              <Link href="/discovery" className="link-jh font-medium text-sm">Learn more →</Link>
            </div>
            <div className="bg-white rounded-xl p-6 border border-stone-200 hover:border-roasted-gold hover:shadow-lg transition">
              <div className="text-3xl mb-3">🥚</div>
              <h3 className="text-xl font-semibold text-espresso mb-2">Vietnamese Egg Coffee</h3>
              <p className="text-stone-600 text-sm mb-3">Strong Vietnamese coffee topped with a creamy, whipped egg yolk foam. Rich and surprisingly dessert-like.</p>
              <Link href="/discovery" className="link-jh font-medium text-sm">Learn more →</Link>
            </div>
            <div className="bg-white rounded-xl p-6 border border-stone-200 hover:border-roasted-gold hover:shadow-lg transition">
              <div className="text-3xl mb-3">🌸</div>
              <h3 className="text-xl font-semibold text-espresso mb-2">Cascara Tea</h3>
              <p className="text-stone-600 text-sm mb-3">Brewed from dried coffee cherry husks — lightly caffeinated, with a fruity, hibiscus-like taste. Not quite coffee, not quite tea.</p>
              <Link href="/discovery" className="link-jh font-medium text-sm">Learn more →</Link>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link href="/discovery" className="link-jh font-semibold">Explore all →</Link>
          </div>
        </div>
      </section>

      {/* 7. Trust Builder */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-espresso mb-6">
          Café menus don't have to be confusing
        </h2>
        <p className="text-lg text-stone-700 mb-6 leading-relaxed">
          Most café drinks follow simple patterns — espresso or tea combined with milk, water, or flavor. Once you understand those patterns, menus become easier to read and ordering feels more natural wherever you go. JavaHatch breaks drinks down into clear, practical ideas so you can choose with confidence, not guesswork.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8 text-left">
          <div className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <p className="text-stone-600 text-sm">Clear explanations without jargon</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <p className="text-stone-600 text-sm">Coffee and tea, explained simply</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-xl">✓</span>
            <p className="text-stone-600 text-sm">Designed for real cafés around the world</p>
          </div>
        </div>
      </section>

      {/* 8. Cheat Sheet CTA */}
      <section className="py-16 bg-roasted-gold text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl mb-4">📄</div>
          <h2 className="text-3xl font-bold mb-4">Free Coffee Cheat Sheet</h2>
          <p className="text-lg mb-6 opacity-90">
            Quick reference guide to popular café drinks—perfect for your phone or wallet.
          </p>
          <button
            className="bg-white text-roasted-gold px-8 py-3 rounded-lg font-semibold hover:bg-stone-100 transition cursor-not-allowed opacity-60"
            disabled
          >
            Coming Soon
          </button>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-espresso mb-4">Ready to explore?</h2>
        <p className="text-stone-600 mb-10">
          Start with a guided path or dive straight into the drink library.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/cafe-journey"
            className="bg-roasted-gold text-white px-8 py-3 rounded-lg font-semibold hover:bg-espresso transition"
          >
            Browse Drinks
          </Link>
          <Link
            href="/compare"
            className="bg-white text-espresso px-8 py-3 rounded-lg font-semibold border-2 border-espresso hover:bg-stone-100 transition"
          >
            Compare Drinks
          </Link>
        </div>
      </section>

    </div>
  )
}
