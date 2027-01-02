import { getDrinkBySlug, getDrinkBySlugOptional, getAllDrinks } from '@/lib/content'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import DrinkQuickFacts from '@/components/DrinkQuickFacts'
import RatioGraphic from '@/components/RatioGraphic'
import LabeledRatioDiagram from '@/components/LabeledRatioDiagram'
import { getDrinkPhoto, getRatioDiagram } from '@/lib/drink-visuals'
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
  const drink = await getDrinkBySlugOptional(slug) as any

  if (!drink) {
    return { title: 'Drink not found' }
  }

  return {
    title: drink.seo_title || drink.title,
    description: drink.seo_description || drink.summary_one_liner,
    alternates: {
      canonical: `/drinks/${slug}`,
    },
    openGraph: {
      title: drink.seo_title || drink.title,
      description: drink.seo_description || drink.summary_one_liner,
      type: 'article',
      url: `https://javahatch.com/drinks/${slug}`,
    },
  }
}

export default async function DrinkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const drink = await getDrinkBySlugOptional(slug) as any

  // Guard: missing drink file → 404 instead of crash
  if (!drink) {
    notFound()
  }

  // Defensive defaults — protects against YAML errors or missing fields
  const title = drink.title || 'Untitled Drink'
  const contentHtml = drink.contentHtml || ''
  const faqItems = Array.isArray(drink.faq) ? drink.faq : []
  const tryNextSlugs = Array.isArray(drink.try_next) ? drink.try_next : []

  // Real photo first, then the drink's drawing, then a generated photo; labeled diagram first, else the SVG
  const photo = getDrinkPhoto(slug, drink)
  const ratio = getRatioDiagram(slug, drink)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: drink.seo_title || title,
    description: drink.seo_description || drink.summary_one_liner,
    image: photo ? `https://javahatch.com${photo.src}` : undefined,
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
      { '@type': 'ListItem', position: 3, name: title },
    ],
  }

  const faqSchema = faqItems.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }
    : null

  const tryNextDrinks = tryNextSlugs.length
    ? (await Promise.all(
        tryNextSlugs.map(async (s: string) => {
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
          {title}
        </h1>
        <p className="text-lg text-stone-600 mb-8 leading-relaxed">
          {drink.summary_one_liner || ''}
        </p>

        {/* Quick facts block */}
        <DrinkQuickFacts
          strength={drink.strength}
          texture={drink.texture}
          level={drink.level}
          served={drink.served}
          base={drink.base}
          heroImage={photo?.src}
          heroAlt={photo?.alt || title}
          heroCaption={drink.hero_caption}
          heroCredit={photo?.canonical ? undefined : drink.hero_credit}
          heroIsDrawing={photo?.drawing}
          heroIsCutout={photo?.canonical}
        />

        {/* Ratio diagram — floats right inside article on desktop, full-width above article on mobile.
            Left out when the drink has no diagram yet.
            No top margin on desktop: the quick facts block's bottom margin already aligns it with the article. */}
        {ratio?.canonical ? (
          <div className="mt-10 md:mt-0 max-w-sm mx-auto md:mx-0 md:float-right md:ml-8 md:mb-4 md:w-80">
            <LabeledRatioDiagram src={ratio.src} alt={ratio.alt ?? `${title} ratio diagram`} />
            <p className="mt-3 text-sm text-stone-500 italic text-center">
              {drink.ratio_caption ?? `${title} proportions`}
            </p>
          </div>
        ) : ratio && (
          <div className="mt-10 md:mt-0 md:float-right md:ml-8 md:mb-4 md:w-64 bg-white rounded-xl border border-stone-200 p-6 flex flex-col items-center">
            <RatioGraphic drink={slug} alt={drink.ratio_alt} size="md" />
            <p className="mt-3 text-sm text-stone-500 italic text-center">
              {drink.ratio_caption ?? `${title} proportions`}
            </p>
          </div>
        )}

        {/* Main article content
            - prose-stone handles color
            - No prose-lg: font sizing handled globally
            - H2: divider below, generous top margin; flow-root stops the divider short of the floated ratio diagram
            - H3: no divider, moderate top margin
            - Left-aligned throughout (prose default)
        */}
        <article
          className="prose prose-stone max-w-none mt-10
            prose-headings:text-espresso
            prose-h2:flow-root prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-3 prose-h2:border-stone-200
            prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-stone-700 prose-p:leading-relaxed prose-p:mb-5
            prose-strong:text-stone-900
            prose-ul:my-4 prose-li:text-stone-700 prose-li:my-1.5
            prose-img:rounded-xl prose-img:my-8 prose-img:mx-auto"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* Regional callout */}
        {drink.regional_notes && (
          <div className="mt-10 clear-both">
            <CalloutBox title="Regional Note" variant="note">
              <p className="text-sm">{drink.regional_notes}</p>
            </CalloutBox>
          </div>
        )}

        {/* Try next */}
        {tryNextDrinks.length > 0 && (
          <div className="mt-12 pt-8 border-t border-stone-200 clear-both">
            <TryNextLinks drinks={tryNextDrinks} />
          </div>
        )}

        {/* Customize section */}
        <div className="mt-12 bg-stone-50 rounded-xl p-6 border border-stone-200">
          <h3 className="text-base font-semibold text-espresso mb-4">
            Customize Your {title}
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
