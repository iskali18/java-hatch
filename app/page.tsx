import Link from 'next/link'
import Image from 'next/image'
import { getDrinkBySlug } from '@/lib/content'
import DrinkCard from '@/components/DrinkCard'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What coffee drink should I try first?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A Latte or Mocha are often the easiest starting points. Both are milk-forward, mildly sweet, and widely available at most cafés.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I choose a café experience level?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Seeker drinks are mild and familiar. Navigator drinks highlight espresso flavor and texture. Adventurer drinks emphasize bold coffee flavor or distinctive brewing styles.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I customize the sweetness of café drinks?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Many café drinks are unsweetened by default. You can add syrups such as vanilla or caramel, or request half-sweet.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between a hot and iced version of the same drink?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The ingredients are often similar, but temperature changes the texture, balance, and overall drinking experience. Iced versions are often slightly stronger to account for dilution from ice.',
      },
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
  ],
}
export default async function HomePage() {
  const featuredSlugs = ['latte', 'chai-latte', 'flat-white', 'matcha-latte', 'cortado', 'cold-brew']
  const popularDrinks = (await Promise.all(featuredSlugs.map((s) => getDrinkBySlug(s)))).filter(Boolean)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
      {/* 1. Hero */}
      <section className="relative h-[500px] sm:h-[380px] overflow-hidden">
        <Image
          src="/images/modern-cafe-latte-art-microfoam.jpg"
          alt="Overhead view of a velvety caffe latte with microfoam art in a dark ceramic mug, illustrating a perfectly prepared espresso-based drink on a wooden café table."
          fill
          className="object-cover"
          priority
        />
        <p className="absolute bottom-3 right-4 z-10 text-xs text-white/50 hidden sm:block">
          Photo: Zoe on Unsplash
        </p>
        <div className="relative z-10 h-full flex items-center justify-center bg-espresso/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                Your Guide to the Modern Café Menu
            </h1>

            <p className="text-base sm:text-xl text-white mb-6 max-w-2xl mx-auto font-medium drop-shadow-[0_1px_5px_rgba(0,0,0,0.6)]">
              Understand coffee, tea, and specialty drinks. No snobbery required.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">

              <Link
                href="/cafe-journey"
                className="bg-roasted-gold text-stone-900 px-8 py-3 rounded-lg font-semibold hover:bg-stone-100 transition w-[220px]"
              >
                Browse Drinks
              </Link>

              <Link
                href="/compare"
                className="bg-transparent text-white px-8 py-3 rounded-lg font-semibold border-2 border-white hover:bg-white/10 transition w-[220px]"
              >
                Compare Drinks
              </Link>

              <Link
                href="/start-here"
                className="bg-transparent text-white px-8 py-3 rounded-lg font-semibold border-2 border-white hover:bg-white/10 transition w-[220px]"
              >
                Start Here
              </Link>

            </div>
            <p className="mt-6 text-sm text-white/60">
              Trending: {' '}
              <Link href="/drinks/latte" className="text-white/80 hover:text-white underline underline-offset-2 mx-1">Latte</Link>
              <span className="text-white/30">·</span>
              <Link href="/drinks/espresso" className="text-white/80 hover:text-white underline underline-offset-2 mx-1">Espresso</Link>
              <span className="text-white/30">·</span>
              <Link href="/drinks/matcha-latte" className="text-white/80 hover:text-white underline underline-offset-2 mx-1">Matcha Latte</Link>
            </p>
          </div>
        </div>
      </section>


      {/* 2. How JavaHatch Works */}
      <section className="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-espresso mb-4 text-center">
          How JavaHatch Works
        </h2>

        <p className="text-stone-600 text-center leading-relaxed max-w-2xl mx-auto">
          Café drinks follow simple patterns. JavaHatch groups them into three levels so you can start familiar and explore at your own pace.
        </p>
      </section>

      {/* 3. Choose Your Starting Point */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-espresso mb-2 text-center">
          Choose Your Starting Point
        </h2>
        <p className="text-stone-600 text-center mb-8">
          Choose where you are today — you can always move forward later.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">

          <Link href="/cafe-journey#seeker" className="group">
            <div className="w-56 h-56 rounded-full border-4 border-roasted-gold bg-white flex flex-col items-center justify-center text-center p-8 transition-all duration-200 hover:shadow-xl hover:scale-105">
              <span className="text-4xl mb-3">🌱</span>
              <span className="text-lg font-bold text-seeker mb-2">Seeker</span>
              <p className="text-xs text-stone-500 leading-relaxed">
                Comfortable, approachable drinks that build confidence ordering at cafés.
              </p>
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
              <p className="text-xs text-stone-500 leading-relaxed">
                Balanced drinks where ratio, preparation, and texture become easier to recognize.
              </p>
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
              <p className="text-xs text-stone-500 leading-relaxed">
                Bold or distinctive drinks that explore brewing methods and intensity.
              </p>
            </div>
          </Link>

        </div>
      </section>


      {/* 4. Drink Library */}
      <section className="py-10 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-3xl font-bold text-espresso mb-3 text-center">
            Drink Library
          </h2>

          <p className="text-stone-600 text-center mb-12 max-w-2xl mx-auto">
            Browse the drink guides to learn how each café drink is made, what it tastes like, and how to order it.
          </p>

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


      {/* 5. Not Sure Where to Start */}
      <section className="py-10 bg-cream/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h2 className="text-2xl font-bold text-espresso mb-2">
            Not Sure Where to Start?
          </h2>

          <p className="text-stone-600 mb-10">
            Choose what sounds most like you:
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">

            <div className="flex items-start gap-4 bg-white border border-stone-200 rounded-xl px-7 py-5 text-left flex-1">
              <span className="text-2xl shrink-0">☕</span>
              <div>
                <div className="text-lg font-semibold tracking-tight text-espresso mb-2">
                  I like smooth, comforting drinks
                </div>
                <div className="text-base text-stone-600 flex flex-wrap gap-x-2 gap-y-1">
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
                <div className="text-lg font-semibold tracking-tight text-espresso mb-2">
                  I want bolder, stronger flavor
                </div>
                <div className="text-base text-stone-600 flex flex-wrap gap-x-2 gap-y-1">
                  <Link href="/drinks/cappuccino" className="link-jh">Cappuccino</Link>
                  <span>·</span>
                  <Link href="/drinks/flat-white" className="link-jh">Flat White</Link>
                  <span>·</span>
                  <Link href="/drinks/americano" className="link-jh">Americano</Link>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white border border-stone-200 rounded-xl px-7 py-5 text-left flex-1">
              <span className="text-2xl shrink-0">🌿</span>
              <div>
                <div className="text-lg font-semibold tracking-tight text-espresso mb-2">
                  I want to try something more adventurous
                </div>
                <div className="text-base text-stone-600 flex flex-wrap gap-x-2 gap-y-1">
                  <Link href="/drinks/cold-brew" className="link-jh">Cold Brew</Link>
                  <span>·</span>
                  <Link href="/drinks/ristretto" className="link-jh">Ristretto</Link>
                  <span>·</span>
                  <Link href="/drinks/vietnamese-iced-coffee" className="link-jh">Vietnamese Iced Coffee</Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* 7. FAQs */}
      <section className="py-10 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="text-3xl font-bold text-espresso text-center mb-10">
            Frequently Asked Questions
          </h2>

          <div className="space-y-8">

            <div>
              <h3 className="text-xl font-semibold text-espresso mb-2">
                What coffee drink should I try first?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                A <Link href="/drinks/latte" className="link-jh">Latte</Link> or <Link href="/drinks/mocha" className="link-jh">Mocha</Link> are often the easiest starting points.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-espresso mb-2">
                How do I choose a café experience level?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Seeker drinks are mild and familiar. Navigator drinks highlight espresso flavor and texture. Adventurer drinks emphasize bold coffee flavor or distinctive brewing styles.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-espresso mb-2">
                Can I customize the sweetness of café drinks?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Yes. Many café drinks are unsweetened by default. You can add syrups such as vanilla or caramel, or request half-sweet.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-espresso mb-2">
                What is the difference between a hot and iced version of the same drink?
              </h3>
              <p className="text-stone-600 leading-relaxed">
                The ingredients are often similar, but temperature changes the texture, balance, and overall drinking experience. Iced versions are often slightly stronger to account for dilution from ice.</p>
            </div>

          </div>
        </div>
      </section>






      {/* 10. Final CTA */}
      <section className="py-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <h2 className="text-3xl font-bold text-espresso mb-4">
          Ready to explore?
        </h2>

        <p className="text-stone-600 mb-10">
          Start with a guided path or dive straight into the drink library.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">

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

          <Link
            href="/discovery"
            className="bg-white text-espresso px-8 py-3 rounded-lg font-semibold border-2 border-espresso hover:bg-stone-100 transition"
          >
            Discover Drinks
          </Link>

        </div>
      </section>

    </div>
    </>
  )
}