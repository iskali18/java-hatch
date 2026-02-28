import { getComparisonBySlug, getAllComparisons, getDrinkBySlug } from '@/lib/content'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export async function generateStaticParams() {
  const comparisons = getAllComparisons()
  return comparisons.map((comp: any) => ({ slug: comp.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const comparison = await getComparisonBySlug(slug) as any
  return {
    title: `${comparison.title} | JavaHatch`,
    description: comparison.seo_description,
  }
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const comparison = await getComparisonBySlug(slug) as any
  const leftDrink = await getDrinkBySlug(comparison.left_drink_slug) as any
  const rightDrink = await getDrinkBySlug(comparison.right_drink_slug) as any

  const levelLabel: Record<string, string> = {
    seeker: '🌱 Seeker',
    navigator: '🧭 Navigator',
    adventurer: '🚀 Adventurer',
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* H1 */}
      <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-4">
        {comparison.title}
      </h1>
      {comparison.intro && (
        <p className="text-lg text-stone-600 mb-10 leading-relaxed">
          {comparison.intro}
        </p>
      )}

      {/* Side-by-side SVG diagrams */}
      <div className="flex items-end justify-center gap-8 mb-12">
        <div className="flex flex-col items-center gap-3">
          <div className="w-24 h-36">
            <img
              src={leftDrink.ratio_image}
              alt={`${leftDrink.title} ratio diagram`}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-base font-bold text-espresso">{leftDrink.title}</span>
        </div>

        <span className="text-2xl font-light text-stone-300 pb-8">vs</span>

        <div className="flex flex-col items-center gap-3">
          <div className="w-24 h-36">
            <img
              src={rightDrink.ratio_image}
              alt={`${rightDrink.title} ratio diagram`}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-base font-bold text-espresso">{rightDrink.title}</span>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="mb-12 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-stone-200">
              <th className="text-left py-3 pr-4 text-sm font-semibold text-stone-400 uppercase tracking-wider w-1/3"></th>
              <th className="text-left py-3 px-4 text-base font-bold text-espresso w-1/3">{leftDrink.title}</th>
              <th className="text-left py-3 px-4 text-base font-bold text-espresso w-1/3">{rightDrink.title}</th>
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Preparation', keyA: comparison.prep_a, keyB: comparison.prep_b },
              { label: 'Flavor Profile', keyA: comparison.flavor_a, keyB: comparison.flavor_b },
              { label: 'Strength', keyA: leftDrink.strength, keyB: rightDrink.strength },
              { label: 'Texture', keyA: leftDrink.texture, keyB: rightDrink.texture },
              { label: 'Best For', keyA: comparison.best_for_a, keyB: comparison.best_for_b },
              { label: 'JavaHatch Level', keyA: levelLabel[leftDrink.level], keyB: levelLabel[rightDrink.level] },
            ].map((row, i) => (
              <tr key={row.label} className={`border-b border-stone-100 ${i % 2 === 0 ? 'bg-stone-50/50' : 'bg-white'}`}>
                <td className="py-3 pr-4 text-sm font-semibold text-stone-500">{row.label}</td>
                <td className="py-3 px-4 text-sm text-stone-700 capitalize">{row.keyA}</td>
                <td className="py-3 px-4 text-sm text-stone-700 capitalize">{row.keyB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Key Difference Highlight */}
      {comparison.key_difference && (
        <div className="bg-cream/50 border-l-4 border-roasted-gold rounded-r-xl px-6 py-5 mb-12">
          <p className="text-xs font-semibold text-roasted-gold uppercase tracking-wider mb-2">Key Difference</p>
          <p className="text-stone-700 leading-relaxed">{comparison.key_difference}</p>
        </div>
      )}

      {/* Main content from markdown */}
      <article
        className="prose prose-stone prose-lg max-w-none
          prose-headings:text-espresso
          prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-3 prose-h2:border-stone-200
          prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-stone-700 prose-p:leading-relaxed
          prose-strong:text-stone-900
          prose-ul:my-4 prose-li:text-stone-700
          prose-a:text-roasted-gold prose-a:no-underline hover:prose-a:underline
          mb-12"
        dangerouslySetInnerHTML={{ __html: comparison.contentHtml }}
      />

      {/* Decision Helper */}
      {(comparison.choose_a || comparison.choose_b) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {comparison.choose_a && (
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <h3 className="font-bold text-espresso mb-3">Choose {leftDrink.title} if:</h3>
              <ul className="space-y-2">
                {comparison.choose_a.map((point: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                    <span className="text-seeker mt-0.5">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {comparison.choose_b && (
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <h3 className="font-bold text-espresso mb-3">Choose {rightDrink.title} if:</h3>
              <ul className="space-y-2">
                {comparison.choose_b.map((point: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-stone-600">
                    <span className="text-seeker mt-0.5">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Internal Navigation */}
      <div className="border-t border-stone-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex gap-4">
          <Link
            href={`/drinks/${leftDrink.slug}`}
            className="text-sm font-semibold text-roasted-gold hover:text-espresso transition"
          >
            View {leftDrink.title} →
          </Link>
          <Link
            href={`/drinks/${rightDrink.slug}`}
            className="text-sm font-semibold text-roasted-gold hover:text-espresso transition"
          >
            View {rightDrink.title} →
          </Link>
        </div>
        <Link
          href="/compare"
          className="text-sm text-stone-500 hover:text-espresso transition"
        >
          ← Back to Compare Drinks
        </Link>
      </div>

    </div>
  )
}
