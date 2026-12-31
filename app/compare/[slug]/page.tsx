// app/compare/[slug]/page.tsx

import { getComparisonBySlug, getAllComparisons, getDrinkBySlugOptional, getDrinkMetaBySlug } from '@/lib/content'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import LevelBadge from '@/components/LevelBadge'
import TryNextLinks from '@/components/TryNextLinks'
import { DrinkDrawingFrame } from '@/components/DrinkDrawing'
import RatioDiagramPair from '@/components/RatioDiagramPair'
import { getDrinkPhoto, getRatioDiagram } from '@/lib/drink-visuals'

export async function generateStaticParams() {
  const comparisons = getAllComparisons()
  return comparisons.map((comp: any) => ({ slug: comp.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const comparison = (await getComparisonBySlug(slug)) as any
  return {
    title: comparison.title,
    description: comparison.seo_description,
    alternates: {
      canonical: `/compare/${slug}`,
    },
    openGraph: {
      title: comparison.title,
      description: comparison.seo_description,
      type: 'article',
      url: `https://javahatch.com/compare/${slug}`,
    },
  }
}

export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const comparison = (await getComparisonBySlug(slug)) as any

  const leftDrinkFromMd = (await getDrinkBySlugOptional(comparison.left_drink_slug)) as any | null
  const rightDrinkFromMd = (await getDrinkBySlugOptional(comparison.right_drink_slug)) as any | null
  const leftDrink  = leftDrinkFromMd  ?? getDrinkMetaBySlug(comparison.left_drink_slug)  as any | null
  const rightDrink = rightDrinkFromMd ?? getDrinkMetaBySlug(comparison.right_drink_slug) as any | null

  const formatTitleFromSlug = (s: string) =>
    s
      .split('-')
      .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
      .join(' ')

  const leftTitle = leftDrink?.title ?? leftDrink?.name ?? formatTitleFromSlug(comparison.left_drink_slug)
  const rightTitle = rightDrink?.title ?? rightDrink?.name ?? formatTitleFromSlug(comparison.right_drink_slug)

  // Try Next — auto-render the two drinks being compared.
  // Uses existing left_drink_slug / right_drink_slug; no per-page frontmatter needed.
  // Optional try_next slugs in the comparison's frontmatter are added after them.
  // Only includes a drink if its page actually exists on disk (skips broken links).
  const tryNextDrinks: Array<{ slug: string; title: string }> = []
  if (leftDrinkFromMd) {
    tryNextDrinks.push({ slug: comparison.left_drink_slug, title: leftTitle })
  }
  if (rightDrinkFromMd) {
    tryNextDrinks.push({ slug: comparison.right_drink_slug, title: rightTitle })
  }
  for (const extraSlug of comparison.try_next ?? []) {
    const extraDrink = (await getDrinkBySlugOptional(extraSlug)) as any | null
    if (extraDrink) tryNextDrinks.push({ slug: extraSlug, title: extraDrink.title })
  }

  // The SVG renders even if the drink page hasn't been authored yet.
  const leftRatio = getRatioDiagram(comparison.left_drink_slug, leftDrink)
  const rightRatio = getRatioDiagram(comparison.right_drink_slug, rightDrink)
  // Two photos if both drinks have one, otherwise two drawings, never one of each.
  // Leaving out the drink skips its photo, so getDrinkPhoto returns the drawing.
  let leftPhoto = getDrinkPhoto(comparison.left_drink_slug, leftDrink)
  let rightPhoto = getDrinkPhoto(comparison.right_drink_slug, rightDrink)
  if (!leftPhoto || !rightPhoto || leftPhoto.drawing || rightPhoto.drawing) {
    leftPhoto = getDrinkPhoto(comparison.left_drink_slug)
    rightPhoto = getDrinkPhoto(comparison.right_drink_slug)
  }
  // Two drawings get square frames, two photos get tall ones.
  // Bubble tea needs the taller frame, or its straw would be cut off.
  const hasTallStraw = [comparison.left_drink_slug, comparison.right_drink_slug].includes('bubble-tea')
  const drawingFrame = leftPhoto?.drawing && rightPhoto?.drawing && !hasTallStraw ? 'aspect-square' : 'aspect-[3/4]'
  const showPhotosAtTop = Boolean(leftPhoto && rightPhoto)

  // Labeled diagrams can't be read inside a table cell, so they get their own larger block.
  const labeledRatios = (leftRatio?.canonical || rightRatio?.canonical) ? (
    <RatioDiagramPair
      drinks={[
        { title: leftTitle, caption: leftDrink?.ratio_caption, ratio: leftRatio },
        { title: rightTitle, caption: rightDrink?.ratio_caption, ratio: rightRatio },
      ]}
    />
  ) : null

  const cell = (v: any) => (v === undefined || v === null || v === '' ? '—' : v)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
      { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://javahatch.com/compare' },
      { '@type': 'ListItem', position: 3, name: comparison.title },
    ],
  }

  // Format the last_updated field for display ("November 2025") and schema (ISO).
  // Falls back gracefully if the field is missing.
  const lastUpdated = comparison.last_updated as string | undefined
  const lastUpdatedDate = lastUpdated ? new Date(lastUpdated) : null
  const lastUpdatedDisplay = lastUpdatedDate && !isNaN(lastUpdatedDate.getTime())
    ? lastUpdatedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : null
  const lastUpdatedISO = lastUpdatedDate && !isNaN(lastUpdatedDate.getTime())
    ? lastUpdatedDate.toISOString()
    : null

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: comparison.title,
    description: comparison.seo_description || comparison.intro,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://javahatch.com/compare/${comparison.slug}`,
    },
    ...(lastUpdatedISO && { dateModified: lastUpdatedISO, datePublished: lastUpdatedISO }),
    author: {
      '@type': 'Organization',
      name: 'JavaHatch',
      url: 'https://javahatch.com',
    },
  }


  const faqSchema = comparison.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: comparison.faq.map((item: { question: string; answer: string }) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }
    : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* H1 */}
      <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-4">{comparison.title}</h1>
      {lastUpdatedDisplay && lastUpdatedISO && (
        <p className="text-sm text-stone-500 mb-4">
          Updated <time dateTime={lastUpdatedISO}>{lastUpdatedDisplay}</time>
        </p>
      )}
      {comparison.intro && (
        <p className="text-lg text-stone-600 mb-10 leading-relaxed">{comparison.intro}</p>
      )}

      {/* Which One Should You Order? — recommendation section, Featured Snippet target */}
      {comparison.quick_answer && (
        <div id="which-one-should-you-order" className="bg-cream/30 border border-stone-200 rounded-xl px-6 py-5 mb-12">
          <h2 className="text-xl font-bold text-espresso mb-3">Which One Should You Order?</h2>
          {comparison.quick_answer
            .split(/\n\s*\n/)
            .map((para: string, i: number) => (
              <p
                key={i}
                className="text-base text-stone-700 leading-relaxed mb-3 last:mb-0"
                dangerouslySetInnerHTML={{
                  __html: para
                    .trim()
                    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'),
                }}
              />
            ))}
        </div>
      )}

      {/* Top visual: hero photos if both available, else ratio diagrams */}
      {leftPhoto && rightPhoto ? (
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-6 sm:gap-8 mb-12">
          <div className="flex flex-col items-center gap-3 w-full sm:w-auto sm:max-w-xs">
            {leftPhoto.drawing ? (
              <DrinkDrawingFrame
                src={leftPhoto.src}
                alt={leftPhoto.alt ?? leftTitle}
                className={`w-full sm:w-64 ${drawingFrame}`}
              />
            ) : (
              <div className="aspect-[3/4] w-full sm:w-64 rounded-xl overflow-hidden bg-stone-100">
                <Image
                  src={leftPhoto.src}
                  alt={leftPhoto.alt ?? `${leftTitle}`}
                  width={256}
                  height={341}
                  className={`w-full h-full ${leftPhoto.canonical ? 'object-contain' : 'object-cover'}`}
                />
              </div>
            )}
            <span className="text-base font-bold text-espresso">{leftTitle}</span>
          </div>

          <span className="text-2xl font-light text-stone-300 self-center sm:pt-32">vs</span>

          <div className="flex flex-col items-center gap-3 w-full sm:w-auto sm:max-w-xs">
            {rightPhoto.drawing ? (
              <DrinkDrawingFrame
                src={rightPhoto.src}
                alt={rightPhoto.alt ?? rightTitle}
                className={`w-full sm:w-64 ${drawingFrame}`}
              />
            ) : (
              <div className="aspect-[3/4] w-full sm:w-64 rounded-xl overflow-hidden bg-stone-100">
                <Image
                  src={rightPhoto.src}
                  alt={rightPhoto.alt ?? `${rightTitle}`}
                  width={256}
                  height={341}
                  className={`w-full h-full ${rightPhoto.canonical ? 'object-contain' : 'object-cover'}`}
                />
              </div>
            )}
            <span className="text-base font-bold text-espresso">{rightTitle}</span>
          </div>
        </div>
      ) : labeledRatios ?? (
        <div className="flex items-end justify-center gap-8 mb-12">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-36">{leftRatio ? (
              <Image
                src={leftRatio.src}
                alt={`${leftTitle} ratio diagram`}
                width={96}
                height={144}
                className="w-full h-full object-contain"
              />
            ) : null}</div>
            <span className="text-base font-bold text-espresso">{leftTitle}</span>
          </div>

          <span className="text-2xl font-light text-stone-300 pb-8">vs</span>

          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-36">{rightRatio ? (
              <Image
                src={rightRatio.src}
                alt={`${rightTitle} ratio diagram`}
                width={96}
                height={144}
                className="w-full h-full object-contain"
              />
            ) : null}</div>
            <span className="text-base font-bold text-espresso">{rightTitle}</span>
          </div>
        </div>
      )}

      {/* Comparison Table */}
      <div className="mb-12 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b-2 border-stone-200">
              <th className="text-left py-3 pr-4 text-sm font-semibold text-stone-400 uppercase tracking-wider w-1/3"></th>
              <th className="text-left py-3 px-4 text-base font-bold text-espresso w-1/3">{leftTitle}</th>
              <th className="text-left py-3 px-4 text-base font-bold text-espresso w-1/3">{rightTitle}</th>
            </tr>
          </thead>
          <tbody>
            {[
              { label: 'Preparation', a: comparison.prep_a, b: comparison.prep_b, cap: false },
              { label: 'Flavor Profile', a: comparison.flavor_a, b: comparison.flavor_b, cap: false },
              { label: 'Strength', a: leftDrink?.strength, b: rightDrink?.strength, cap: true },
              { label: 'Texture', a: leftDrink?.texture, b: rightDrink?.texture, cap: true },
              ...(showPhotosAtTop && !labeledRatios ? [{
                label: 'Drink ratio',
                a: leftRatio ? (
                  <div className="flex flex-col items-start gap-2">
                    <Image
                      src={leftRatio.src}
                      alt={`${leftTitle} ratio diagram`}
                      width={96}
                      height={144}
                      className="object-contain"
                    />
                    {leftDrink?.ratio_caption && (
                      <p className="text-xs text-stone-500 italic">{leftDrink.ratio_caption}</p>
                    )}
                  </div>
                ) : null,
                b: rightRatio ? (
                  <div className="flex flex-col items-start gap-2">
                    <Image
                      src={rightRatio.src}
                      alt={`${rightTitle} ratio diagram`}
                      width={96}
                      height={144}
                      className="object-contain"
                    />
                    {rightDrink?.ratio_caption && (
                      <p className="text-xs text-stone-500 italic">{rightDrink.ratio_caption}</p>
                    )}
                  </div>
                ) : null,
                cap: false,
              }] : []),
              { label: 'Best For', a: comparison.best_for_a, b: comparison.best_for_b, cap: false },
              {
                label: 'JavaHatch Level',
                a: leftDrink?.level ? <LevelBadge level={leftDrink.level as 'seeker' | 'navigator' | 'adventurer'} /> : null,
                b: rightDrink?.level ? <LevelBadge level={rightDrink.level as 'seeker' | 'navigator' | 'adventurer'} /> : null,
                cap: false,
              },
            ].map((row, i) => (
              <tr
                key={row.label}
                className={`border-b border-stone-100 ${i % 2 === 0 ? 'bg-stone-50/50' : 'bg-white'}`}
              >
                <td className="py-3 pr-4 text-sm font-semibold text-stone-500">{row.label}</td>
                <td className={`py-3 px-4 text-base text-stone-700 ${row.cap ? 'capitalize' : ''}`}>{cell(row.a)}</td>
                <td className={`py-3 px-4 text-base text-stone-700 ${row.cap ? 'capitalize' : ''}`}>{cell(row.b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Labeled ratio diagrams — here only when photos already fill the top */}
      {showPhotosAtTop && labeledRatios}

      {/* Key Difference Highlight */}
      {comparison.key_difference && (
        <div className="bg-cream/50 border-l-4 border-roasted-gold rounded-r-xl px-6 py-5 mb-12">
          <p className="text-xs font-semibold text-roasted-gold uppercase tracking-wider mb-2">Key Difference</p>
          <p className="text-stone-700 leading-relaxed">{comparison.key_difference}</p>
        </div>
      )}

      {/* Main content from markdown */}
      <article
        className="prose prose-stone max-w-none
          prose-headings:text-espresso
          prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-4
          prose-h2:after:block prose-h2:after:w-16 prose-h2:after:h-[2px] prose-h2:after:bg-roasted-gold/40 prose-h2:after:mt-3
          prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-base prose-p:text-stone-700 prose-p:leading-relaxed
          prose-strong:text-stone-900
          prose-ul:my-4 prose-li:text-base prose-li:text-stone-700
          mb-12"
        dangerouslySetInnerHTML={{ __html: comparison.contentHtml }}
      />

      {/* Decision Helper */}
      {(comparison.choose_a || comparison.choose_b) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {comparison.choose_a && (
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <h3 className="font-bold text-espresso mb-3">Choose {leftTitle} if:</h3>
              <ul className="space-y-2">
                {comparison.choose_a.map((point: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-base text-stone-600">
                    <span className="text-seeker mt-0.5">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {comparison.choose_b && (
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <h3 className="font-bold text-espresso mb-3">Choose {rightTitle} if:</h3>
              <ul className="space-y-2">
                {comparison.choose_b.map((point: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 text-base text-stone-600">
                    <span className="text-seeker mt-0.5">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Try Next — auto-rendered from left/right drink slugs */}
      {tryNextDrinks.length > 0 && (
        <div className="mb-12">
          <TryNextLinks
            drinks={tryNextDrinks}
            subtitle="Want to learn more about each drink on its own?"
          />
        </div>
      )}

      {/* Internal Navigation */}
      <div className="border-t border-stone-200 pt-8 flex justify-end">
        <Link href="/compare" className="text-base text-stone-500 hover:text-espresso transition">
          ← Back to Compare Drinks
        </Link>
      </div>
    </div>
    </>
  )
}
