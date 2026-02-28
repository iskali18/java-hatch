import { getDrinkBySlug, getAllDrinks } from '@/lib/content'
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
    title: `${drink.title} - JavaHatch`,
    description: drink.seo_description || drink.summary_one_liner,
    openGraph: {
      title: `${drink.title} - JavaHatch`,
      description: drink.seo_description || drink.summary_one_liner,
      type: 'article',
    },
  }
}

export default async function DrinkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const drink = await getDrinkBySlug(slug) as any
  
  // Get try_next drinks data
  const tryNextDrinks = drink.try_next 
    ? await Promise.all(
        drink.try_next.map(async (s: string) => {
          const d = await getDrinkBySlug(s) as any
          return { slug: s, title: d.title }
        })
      )
    : []

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Single H1 for SEO */}
      <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-4">
        {drink.title}
      </h1>
      <p className="text-xl text-stone-600 mb-8">
        {drink.summary_one_liner}
      </p>
      
      {/* Consistent info block above the fold */}
      <DrinkQuickFacts 
        drinkSlug={slug}
        strength={drink.strength}
        texture={drink.texture}
        level={drink.level}
        served={drink.served}
        base={drink.base}
        ratioAlt={drink.ratio_alt}
      />

      {/* Main content */}
      <article 
        className="prose prose-stone prose-lg max-w-none
          prose-headings:text-espresso
          prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-3 prose-h2:border-stone-200
          prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-stone-700 prose-p:leading-relaxed prose-p:mb-4
          prose-strong:text-stone-900
          prose-ul:my-4 prose-li:text-stone-700 prose-li:my-1
          prose-a:text-roasted-gold prose-a:no-underline hover:prose-a:underline"
        dangerouslySetInnerHTML={{ __html: drink.contentHtml }}
      />

      {/* Regional notes if present */}
      {drink.regional_notes && (
        <div className="mt-8">
          <CalloutBox title="Regional Note" variant="note">
            <p className="text-sm">{drink.regional_notes}</p>
          </CalloutBox>
        </div>
      )}

      {/* Try next links */}
      {tryNextDrinks.length > 0 && (
        <div className="mt-12">
          <TryNextLinks drinks={tryNextDrinks} />
        </div>
      )}

      {/* Customize section */}
      <div className="mt-12 bg-stone-50 rounded-xl p-6 border border-stone-200">
        <h3 className="font-semibold text-espresso mb-4">Customize Your {drink.title}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a 
            href="/make-it-yours/sweetness"
            className="flex items-center gap-3 p-4 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold transition"
          >
            <span className="text-2xl">🍯</span>
            <div>
              <div className="font-medium text-stone-900">Sweetness</div>
              <div className="text-xs text-stone-600">Adjust sugar levels</div>
            </div>
          </a>
          
          <a 
            href="/make-it-yours/milk"
            className="flex items-center gap-3 p-4 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold transition"
          >
            <span className="text-2xl">🥛</span>
            <div>
              <div className="font-medium text-stone-900">Milk</div>
              <div className="text-xs text-stone-600">Dairy & alternatives</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
