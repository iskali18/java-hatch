import Image from 'next/image'
import Link from 'next/link'
import { getPageBySlug } from '@/lib/content'
import type { Metadata } from 'next'
import BottomCTA from '@/components/BottomCTA'

export const metadata: Metadata = {
  title: 'Café Flavor Add-Ons: Syrups & Flavor Boosters Guide',
  description:
    'Vanilla, hazelnut, lavender, brown sugar — learn how flavored syrups work, how many pumps to ask for, and how to combine flavors with confidence.',
  alternates: {
    canonical: '/make-it-yours/flavor-add-ons',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Make It Yours', item: 'https://javahatch.com/make-it-yours' },
    { '@type': 'ListItem', position: 3, name: 'Flavor Add-Ons' },
  ],
}

export default async function FlavorAddOnsPage() {
  const page = await getPageBySlug('flavor-add-ons', 'make-it-yours') as any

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
          src="/images/flavor-add-ons-hero.jpg"
          alt="Flavored syrup bottles lined up on a café counter including vanilla, caramel, and hazelnut"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Flavor Add-Ons
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Syrups and flavor boosters — how to customize taste without guesswork.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-400 mb-6">
          <Link href="/make-it-yours" className="hover:text-roasted-gold transition">
            Make It Yours
          </Link>
          <span>›</span>
          <span className="text-stone-600">Flavor Add-Ons</span>
        </nav>

        {/* Intro — centered per style guide */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-espresso mb-4">
            Adding Flavor Without Guesswork
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            Flavored syrups transform a drink before the first sip. This guide explains the most common options, how many pumps to ask for, and how to combine flavors with confidence.
          </p>
        </div>

        {/* Article content from markdown */}
        <article
          className="prose prose-stone max-w-none mb-14
            [&_h1]:hidden

            prose-h2:text-2xl prose-h2:font-bold prose-h2:text-espresso prose-h2:mt-10 prose-h2:mb-4
            prose-h2:after:block prose-h2:after:w-16 prose-h2:after:h-[2px] prose-h2:after:bg-roasted-gold/40 prose-h2:after:mt-3

            prose-h3:text-xl prose-h3:font-semibold prose-h3:text-espresso prose-h3:mt-8 prose-h3:mb-3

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
              href: '/make-it-yours/finishing-touches',
              icon: '✨',
              title: 'Finishing Touches',
              description: 'Once you have the right syrup, learn about whipped cream, cold foam, drizzles, and dustings.',
            },
            {
              href: '/make-it-yours/sweetness',
              icon: '🍯',
              title: 'Sweetness Guide',
              description: 'Syrups add sweetness as well as flavor. Learn how to control sweetness levels more broadly.',
            },
          ]}
        />
      </div>
    </div>
    </>
  )
}