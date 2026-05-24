import Image from 'next/image'
import Link from 'next/link'
import { getPageBySlug } from '@/lib/content'
import type { Metadata } from 'next'
import BottomCTA from '@/components/BottomCTA'

export const metadata: Metadata = {
  title: 'Café Finishing Touches: Foam, Drizzles & Dustings Guide',
  description:
    'Whipped cream, cold foam, caramel drizzle, cinnamon dusting — learn what finishing touches do to a drink and how to ask for them with confidence.',
  alternates: {
    canonical: '/make-it-yours/finishing-touches',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'Make It Yours', item: 'https://javahatch.com/make-it-yours' },
    { '@type': 'ListItem', position: 3, name: 'Finishing Touches' },
  ],
}

export default async function FinishingTouchesPage() {
  const page = await getPageBySlug('finishing-touches', 'make-it-yours') as any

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
          src="/images/finishing-touches-hero.jpg"
          alt="Close-up of whipped cream and caramel drizzle on a café drink"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Finishing Touches
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              The final layer — foam, drizzles, and dustings that make a drink feel like yours.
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
          <span className="text-stone-600">Finishing Touches</span>
        </nav>

        {/* Intro — centered per style guide */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-espresso mb-4">
            Small Changes That Make a Big Difference
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            The final layer of a café drink — foam, drizzles, dustings — can change how it looks, feels, and tastes. This guide explains what each finishing touch does and how to ask for it.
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
              href: '/make-it-yours/flavor-add-ons',
              icon: '🌿',
              title: 'Flavor Add-Ons',
              description: 'Learn how flavored syrups change the taste of your drink before the first sip.',
            },
            {
              href: '/make-it-yours',
              icon: '✨',
              title: 'Back to Make It Yours',
              description: 'Return to the customization hub to explore sweetness, milk options, and everything else you can adjust.',
            },
          ]}
        />
      </div>
    </div>
    </>
  )
}