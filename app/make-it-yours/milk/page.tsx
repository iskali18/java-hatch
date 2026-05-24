import Image from 'next/image'
import Link from 'next/link'
import { getPageBySlug } from '@/lib/content'
import type { Metadata } from 'next'
import BottomCTA from '@/components/BottomCTA'
import MilkCreaminessChart from '@/components/MilkCreaminessChart'

export const metadata: Metadata = {
  title: 'Coffee Milk Guide: Dairy vs. Plant-Based Alternatives',
  description:
    'Oat, almond, soy, or whole milk? Learn how each milk option changes the taste, texture, and foam of your café drink — and how to order dairy-free with confidence.',
  alternates: {
    canonical: '/make-it-yours/milk',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Make It Yours', item: 'https://javahatch.com/make-it-yours' },
    { '@type': 'ListItem', position: 3, name: 'Milk Options' },
  ],
}

export default async function MilkPage() {
  const page = await getPageBySlug('milk', 'make-it-yours') as any

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div id="top">

      {/* Hero */}
      <section className="relative h-[300px] overflow-hidden">
        <Image
          src="/images/milk-hero.jpg"
          alt="Comparison of oat milk, almond milk, and dairy milk for café lattes and cappuccinos"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Milk Options
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Dairy vs. plant-based — how milk choice changes the taste, texture, and foam of your drink.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
          <Link href="/make-it-yours" className="hover:text-roasted-gold transition">Make It Yours</Link>
          <span>›</span>
          <span className="text-stone-600">Milk Options</span>
        </nav>

        {/* Intro */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-2xl font-bold text-espresso mb-4">How Milk Shapes Taste and Texture</h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            Milk isn't just a filler — it shapes the flavor, texture, and foam of your drink. Whether you're dairy-free or just curious about the difference between oat and whole, this guide explains what matters and how to order with confidence.
          </p>
        </div>

        {/* Milk Creaminess Chart */}
        <MilkCreaminessChart />

        {/* Article content from markdown */}
        <article
          className="prose prose-stone max-w-none mb-16
            [&_h1]:hidden
            prose-h2:text-2xl prose-h2:font-bold prose-h2:text-espresso prose-h2:mt-10 prose-h2:mb-4
            prose-h2:after:block prose-h2:after:w-16 prose-h2:after:h-[2px] prose-h2:after:bg-roasted-gold/40 prose-h2:after:mt-3
            prose-h3:text-lg prose-h3:font-semibold prose-h3:text-espresso prose-h3:mt-7 prose-h3:mb-3
            prose-p:text-base prose-p:text-stone-700 prose-p:leading-relaxed prose-p:mb-4
            prose-strong:text-stone-900
            prose-ul:my-4 prose-li:text-base prose-li:text-stone-700 prose-li:my-1
            prose-img:rounded-xl prose-img:my-8 prose-img:w-full"
          dangerouslySetInnerHTML={{ __html: page.contentHtml }}
        />

        {/* Bottom CTA */}
        <BottomCTA
          subtext="Keep building your perfect café order."
          topAnchor="#top"
          cards={[
            {
              href: '/make-it-yours/sweetness',
              icon: '🍯',
              title: 'Sweetness',
              description: 'A creamier milk like oat can add natural sweetness without any syrup. Learn how sweetness levels work.',
            },
            {
              href: '/make-it-yours',
              icon: '✨',
              title: 'Back to Make It Yours',
              description: 'Return to the customization hub to explore finishing touches, flavor add-ons, and everything else you can adjust.',
            },
          ]}
        />

      </div>
    </div>
    </>
  )
}