import Image from 'next/image'
import Link from 'next/link'
import { getPageBySlug } from '@/lib/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Coffee Milk Guide: Dairy vs. Plant-Based Alternatives | JavaHatch',
  description:
    'Oat, almond, soy, or whole milk? Learn how each milk option changes the taste, texture, and foam of your café drink — and how to order dairy-free with confidence.',
}

// ─────────────────────────────────────────────────────────────
// Anchor IDs must match the slugified H2 headings in your
// markdown file (content/make-it-yours/milk.md).
// remark-slug converts "How Fat Affects Flavor and Foam" → "how-fat-affects-flavor-and-foam"
// Check your markdown H2s and update these hrefs if needed.
// ─────────────────────────────────────────────────────────────
const learnItems = [
  { emoji: '🥛', label: 'How fat affects flavor and foam', anchor: '#how-fat-affects-flavor-and-foam' },
  { emoji: '🌿', label: 'Best plant-based options for coffee', anchor: '#best-plant-based-options-for-coffee' },
  { emoji: '🗣️', label: 'How to order dairy-free', anchor: '#how-to-order-dairy-free' },
]

export default async function MilkPage() {
  const page = await getPageBySlug('milk', 'make-it-yours') as any

  return (
    <div>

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
          <Link href="/make-it-yours" className="hover:text-roasted-gold transition">Make It Yours</Link>
          <span>›</span>
          <span className="text-stone-600">Milk Options</span>
        </nav>

        {/* Intro */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-lg text-stone-700 leading-relaxed">
            Milk isn't just a filler — it shapes the flavor, texture, and foam of your drink.
            Whether you're dairy-free or just curious about the difference between oat and whole,
            this guide explains what matters and how to order with confidence.
          </p>
        </div>

        {/* What you'll learn — each chip links to an anchor section below */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {learnItems.map((item) => (
            <a
              key={item.label}
              href={item.anchor}
              className="bg-stone-50 border border-stone-200 rounded-xl px-5 py-4 flex items-center gap-3 hover:border-roasted-gold hover:bg-white transition group"
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-base text-stone-700 font-medium group-hover:text-espresso transition">
                {item.label}
              </span>
            </a>
          ))}
        </div>

        {/* Visual break — image before the article wall of text */}
        <div className="relative h-52 rounded-2xl overflow-hidden mb-12">
          <Image
            src="/images/milk-options-lineup.jpg"
            alt="Oat milk, almond milk, whole milk, and soy milk cartons lined up on a café counter"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-espresso/30 flex items-end p-5">
            <p className="text-white text-sm font-medium">
              Each milk behaves differently in heat, foam, and flavor — knowing the difference changes how you order.
            </p>
          </div>
        </div>
        {/* ↑ If you don't have milk-options-lineup.jpg yet, replace src with any relevant
            image or remove this block until the image is ready. */}

        {/* Article content from markdown — H1 hidden since hero carries the title */}
        <article
          className="prose prose-stone max-w-none mb-16
            [&_h1]:hidden
            prose-h2:text-xl prose-h2:font-bold prose-h2:text-espresso prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-3 prose-h2:border-stone-200
            prose-h3:text-lg prose-h3:font-semibold prose-h3:text-espresso prose-h3:mt-7 prose-h3:mb-3
            prose-p:text-base prose-p:text-stone-700 prose-p:leading-relaxed prose-p:mb-4
            prose-strong:text-stone-900
            prose-ul:my-4 prose-li:text-base prose-li:text-stone-700 prose-li:my-1
            prose-a:text-roasted-gold prose-a:no-underline hover:prose-a:underline
            prose-img:rounded-xl prose-img:my-8 prose-img:w-full"
          dangerouslySetInnerHTML={{ __html: page.contentHtml }}
        />
        {/* ↑ prose-img styles mean any ![alt](src) in your markdown will render
            as a full-width rounded image, automatically breaking up the text.
            Add images in milk.md wherever the content benefits from a visual. */}

        {/* Next steps */}
        <div>
          <h2 className="text-2xl font-bold text-espresso text-center mb-8">
            Where would you like to go next?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div className="bg-cream rounded-xl p-8 flex flex-col">
              <div className="text-3xl mb-4">🍯</div>
              <h3 className="text-xl font-bold text-espresso mb-3">Sweetness</h3>
              <p className="text-stone-700 leading-relaxed flex-1 mb-6">
                If you prefer an unsweetened drink, a creamier milk like oat can add natural sweetness without any syrup. Learn how sweetness levels work.
              </p>
              <Link
                href="/make-it-yours/sweetness"
                className="inline-block bg-roasted-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-espresso transition text-center"
              >
                Explore Sweetness →
              </Link>
            </div>

            <div className="bg-white border border-stone-200 rounded-xl p-8 flex flex-col">
              <div className="text-3xl mb-4">✨</div>
              <h3 className="text-xl font-bold text-espresso mb-3">Back to Make It Yours</h3>
              <p className="text-stone-700 leading-relaxed flex-1 mb-6">
                Return to the customization hub to explore finishing touches, flavored syrups, and everything else you can adjust.
              </p>
              <Link
                href="/make-it-yours"
                className="inline-block bg-white border-2 border-roasted-gold text-roasted-gold px-6 py-3 rounded-lg font-semibold hover:bg-roasted-gold hover:text-white transition text-center"
              >
                Back to Make It Yours →
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
