import { getDrinkBySlug, getDrinkBySlugOptional, getAllDrinks } from '@/lib/content'
import type { Metadata } from 'next'
import DrinkQuickFacts from '@/components/DrinkQuickFacts'
import TryNextLinks from '@/components/TryNextLinks'
import CalloutBox from '@/components/CalloutBox'

export async function generateStaticParams() {
  const drinks = getAllDrinks()
  return drinks.map((drink: any) => ({
    slug: drink.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const drink = await getDrinkBySlug(slug) as any
  
  return {
    title: drink.seo_title || drink.title,
    description: drink.seo_description || drink.summary_one_liner,
    openGraph: {
      title: drink.seo_title || drink.title,
      description: drink.seo_description || drink.summary_one_liner,
      type: 'article',
    },
  }
}

export default async function DrinkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const drink = await getDrinkBySlug(slug) as any

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: drink.seo_title || drink.title,
    description: drink.seo_description || drink.summary_one_liner,
    image: drink.hero_image ? `https://javahatch.com${drink.hero_image}` : undefined,
    author: {
      '@type': 'Organization',
      name: 'JavaHatch',
    },
    mainEntityOfPage: `https://javahatch.com/drinks/${drink.slug}`,
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
      { '@type': 'ListItem', position: 2, name: 'Drinks', item: 'https://javahatch.com/cafe-journey' },
      { '@type': 'ListItem', position: 3, name: drink.title },
    ],
  }

  const faqSchema = drink.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: drink.faq.map((item: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }
    : null

  const tryNextDrinks = drink.try_next 
    ? (await Promise.all(
        drink.try_next.map(async (s: string) => {
          const d = await getDrinkBySlugOptional(s) as any
          return d ? { slug: s, title: d.title } : null
        })
      )).filter(Boolean)
    : []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Page header — left-aligned per style guide */}
        <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-3">
          {drink.title}
        </h1>
        <p className="text-lg text-stone-600 mb-8 leading-relaxed">
          {drink.summary_one_liner}
        </p>

        {/* Quick facts block */}
        <DrinkQuickFacts
          drinkSlug={slug}
          strength={drink.strength}
          texture={drink.texture}
          level={drink.level}
          served={drink.served}
          base={drink.base}
          ratioAlt={drink.ratio_alt}
          ratioCaption={drink.ratio_caption}
        />

        {/* Main article content
            - prose-stone handles color
            - No prose-lg: font sizing handled globally
            - H2: divider below, generous top margin
            - H3: no divider, moderate top margin
            - Left-aligned throughout (prose default)
        */}
        <article
          className="prose prose-stone max-w-none mt-10
            prose-headings:text-espresso
            prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-3 prose-h2:border-stone-200
            prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-stone-700 prose-p:leading-relaxed prose-p:mb-5
            prose-strong:text-stone-900
            prose-ul:my-4 prose-li:text-stone-700 prose-li:my-1.5
            prose-img:rounded-xl prose-img:my-8 prose-img:mx-auto"
          dangerouslySetInnerHTML={{ __html: drink.contentHtml }}
        />

        {/* Regional callout */}
        {drink.regional_notes && (
          <div className="mt-10">
            <CalloutBox title="Regional Note" variant="note">
              <p className="text-sm">{drink.regional_notes}</p>
            </CalloutBox>
          </div>
        )}

        {/* Try next */}
        {tryNextDrinks.length > 0 && (
          <div className="mt-12 pt-8 border-t border-stone-200">
            <TryNextLinks drinks={tryNextDrinks} />
          </div>
        )}

        {/* Customize section */}
        <div className="mt-12 bg-stone-50 rounded-xl p-6 border border-stone-200">
          <h3 className="text-base font-semibold text-espresso mb-4">
            Customize Your {drink.title}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="/make-it-yours/sweetness"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold transition"
            >
              <span className="text-xl">🍯</span>
              <div>
                <div className="text-sm font-medium text-stone-900">Sweetness</div>
                <div className="text-xs text-stone-500">Adjust sugar levels</div>
              </div>
            </a>
            <a
              href="/make-it-yours/milk"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold transition"
            >
              <span className="text-xl">🥛</span>
              <div>
                <div className="text-sm font-medium text-stone-900">Milk Options</div>
                <div className="text-xs text-stone-500">Dairy &amp; alternatives</div>
              </div>
            </a>
            <a
              href="/make-it-yours/finishing-touches"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold transition"
            >
              <span className="text-xl">✨</span>
              <div>
                <div className="text-sm font-medium text-stone-900">Finishing Touches</div>
                <div className="text-xs text-stone-500">Foam, drizzles &amp; dustings</div>
              </div>
            </a>
            <a
              href="/make-it-yours/flavor-add-ons"
              className="flex items-center gap-3 p-4 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold transition"
            >
              <span className="text-xl">🌿</span>
              <div>
                <div className="text-sm font-medium text-stone-900">Flavor Add-Ons</div>
                <div className="text-xs text-stone-500">Syrups &amp; flavor boosters</div>
              </div>
            </a>
          </div>
        </div>

      </div>
    </>
  )
}
