import type { Metadata } from 'next'
import CaffeineTable from '@/components/CaffeineTable'
import { getCaffeineHubDrinks } from '@/lib/drinks-meta'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'How Much Caffeine Is in Coffee Drinks? Latte, Matcha, Cold Brew, and More',
  description:
    'Compare caffeine levels in popular café drinks, including latte, cappuccino, matcha latte, chai latte, cold brew, iced coffee, mocha, espresso, and more. Sortable reference table with serving sizes.',
  alternates: {
    canonical: 'https://javahatch.com/caffeine',
  },
  openGraph: {
    title: 'How Much Caffeine Is in Coffee Drinks?',
    description:
      'Compare caffeine levels in popular café drinks. Sortable reference table with serving sizes and why caffeine varies.',
    url: 'https://javahatch.com/caffeine',
    type: 'article',
  },
}

// FAQ data — kept in one place so both the visible UI and the JSON-LD
// schema render identical text. Five entries targeting common search queries.
const FAQS = [
  {
    q: 'Which coffee drink has the most caffeine?',
    a: 'Among common café drinks, red eye and cold brew are usually among the highest-caffeine options. A 250 ml (≈8.5 oz) red eye typically contains around 180–200 mg of caffeine, while cold brew often contains 120–200 mg depending on concentration and dilution. Vietnamese iced coffee is also typically high in caffeine because it uses strongly brewed coffee.',
  },
  {
    q: 'Does a latte have caffeine?',
    a: 'Yes. A 250 ml (≈8.5 oz) latte typically contains about 60–80 mg of caffeine if made with one espresso shot. A latte made with two shots contains more.',
  },
  {
    q: 'Does a matcha latte have caffeine?',
    a: 'Yes. A 250 ml (≈8.5 oz) matcha latte typically contains about 60–80 mg of caffeine, depending on how much matcha powder is used.',
  },
  {
    q: 'Which has less caffeine, chai latte or matcha latte?',
    a: 'Chai latte usually has less caffeine than matcha latte. A 250 ml (≈8.5 oz) chai latte typically contains 40–70 mg, while a matcha latte usually contains 60–80 mg.',
  },
  {
    q: 'Does hot chocolate have caffeine?',
    a: 'Hot chocolate usually has only a small amount of caffeine from cocoa — typically under 15 mg per 250 ml (≈8.5 oz) serving. This is much less than coffee or tea-based café drinks.',
  },
]

// Build the FAQPage JSON-LD structured data from the same array used in the UI.
// This makes the page eligible for FAQ-rich-result treatment in search.
function buildFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export default function CaffeinePage() {
  const drinks = getCaffeineHubDrinks()

  return (
    <>
      {/* FAQ schema for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema()) }}
      />

      <article className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <header className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-espresso mb-4">
            Caffeine in Coffee and Café Drinks: Quick Reference Guide
          </h1>
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
            Caffeine varies by café, shot count, cup size, brew strength, and dilution. This guide compares common café drinks using standard reference servings so you can scan and compare them quickly.
          </p>
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed mt-3">
            For most drinks, JavaHatch caffeine estimates use a standard <strong>250 ml (≈8.5 oz)</strong> serving. Some drinks, such as espresso, cappuccino, and flat white, are shown in their traditional smaller serving sizes because the size is part of the drink.
          </p>
        </header>

        {/* Main sortable table */}
        <section id="caffeine-quick-reference" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-3">
            Caffeine Quick Reference
          </h2>
          <p className="text-sm text-stone-600 mb-4">
            Drinks are arranged from lowest to highest typical caffeine range, based on the upper end of each estimate. Click any column header to re-sort.
          </p>
          <CaffeineTable drinks={drinks} />
        </section>

        {/* Caffeine level explainer */}
        <section id="how-to-read-the-caffeine-levels" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-3">
            How to Read the Caffeine Levels
          </h2>
          <p className="text-stone-700 leading-relaxed mb-4">
            The levels in the table are editorial categories for scanning, not medical categories. They are based on the upper end of each drink&rsquo;s typical caffeine range.
          </p>
          <ul className="space-y-2 text-stone-700">
            <li>
              <strong className="text-espresso">None:</strong> 0 mg &mdash; no coffee or caffeinated tea.
            </li>
            <li>
              <strong className="text-espresso">Low:</strong> 1&ndash;50 mg &mdash; typically herbal infusions, very light teas, or trace caffeine from cocoa.
            </li>
            <li>
              <strong className="text-espresso">Medium:</strong> 51&ndash;100 mg &mdash; most standard espresso drinks and brewed teas.
            </li>
            <li>
              <strong className="text-espresso">Medium-High:</strong> 101&ndash;150 mg &mdash; larger espresso drinks, drip coffee, and tea-plus-espresso combinations.
            </li>
            <li>
              <strong className="text-espresso">High:</strong> 151+ mg &mdash; cold brew, americanos, and other concentrated coffee drinks.
            </li>
          </ul>
        </section>

        {/* Top caffeine drinks */}
        <section id="which-drinks-have-the-most-caffeine" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-3">
            Which Café Drinks Have the Most Caffeine?
          </h2>
          <p className="text-stone-700 leading-relaxed mb-3">
            For a standard 250 ml (≈8.5 oz) serving, a <strong>red eye</strong> typically lands around 180&ndash;200 mg of caffeine, while <strong>cold brew</strong> and <strong>nitro cold brew</strong> often land around 120&ndash;200 mg depending on concentration. <strong>Vietnamese iced coffee</strong> is also typically high in caffeine because it uses strongly brewed coffee.
          </p>
          <p className="text-stone-700 leading-relaxed">
            Cold brew is often made as a concentrate, so the final caffeine amount depends heavily on how much it is diluted before serving. Red eye combines drip coffee with an added espresso shot, which is why it consistently ranks high.
          </p>
        </section>

        {/* Lowest caffeine drinks */}
        <section id="which-drinks-have-the-least-caffeine" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-3">
            Which Café Drinks Have the Least Caffeine?
          </h2>
          <p className="text-stone-700 leading-relaxed mb-3">
            Drinks made without coffee or caffeinated tea contain no caffeine. <strong>Babyccino</strong>, <strong>steamer</strong>, <strong>lavender steamer</strong>, <strong>turmeric latte</strong>, <strong>ube latte</strong>, and <strong>rooibos latte</strong> are all caffeine-free by default.
          </p>
          <p className="text-stone-700 leading-relaxed mb-3">
            Among drinks that do contain caffeine, <strong>hot chocolate</strong> contains only a small amount from cocoa (typically under 15 mg). <strong>Hojicha latte</strong> is also low because roasting reduces some of the caffeine in green tea leaves.
          </p>
          <p className="text-stone-700 leading-relaxed">
            Chai latte usually contains less caffeine than coffee drinks of the same size, and noticeably less than a matcha latte.
          </p>
        </section>

        {/* Why caffeine varies */}
        <section id="why-caffeine-varies-by-cafe" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-3">
            Why Caffeine Varies by Café
          </h2>
          <p className="text-stone-700 leading-relaxed mb-3">
            Two cups of the same drink can have noticeably different caffeine amounts. The main reasons are:
          </p>
          <ul className="list-disc list-inside space-y-2 text-stone-700 ml-2">
            <li>Number of espresso shots (one vs two)</li>
            <li>Cup size (larger drinks may include more shots to keep the ratio balanced)</li>
            <li>Brew strength for drip coffee and pour-over</li>
            <li>Cold brew concentration and how much it is diluted before serving</li>
            <li>Amount of tea powder, concentrate, or steep time</li>
            <li>Whether chocolate, cocoa, or other small caffeine sources are included</li>
          </ul>
        </section>

        {/* Daily caffeine note */}
        <section id="how-much-caffeine-is-too-much" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-3">
            How Much Caffeine Is Too Much?
          </h2>
          <p className="text-stone-700 leading-relaxed">
            For most healthy adults, the U.S. Food and Drug Administration (FDA) cites{' '}
            <a
              href="https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-espresso underline decoration-roasted-gold decoration-2 underline-offset-2 hover:text-roasted-gold transition"
            >
              400 mg of caffeine per day
            </a>{' '}
            as an amount not generally associated with negative effects. This is not a target amount, and individual tolerance varies. People who are pregnant, breastfeeding, taking certain medications, or sensitive to caffeine should ask a healthcare professional about their own limit.
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="mb-12">
          <h2 className="font-display text-2xl font-bold text-espresso mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-5">
            {FAQS.map((item, i) => (
              <div key={i}>
                <h3 className="font-display font-semibold text-espresso mb-1.5">{item.q}</h3>
                <p className="text-stone-700 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Navigation — matches /compare/[slug] page pattern */}
        <div className="border-t border-stone-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex gap-4">
            <Link
              href="/cafe-journey"
              className="text-base font-semibold text-roasted-gold hover:text-espresso transition"
            >
              View All Drinks &rarr;
            </Link>
            <Link
              href="/compare"
              className="text-base font-semibold text-roasted-gold hover:text-espresso transition"
            >
              Compare Drinks &rarr;
            </Link>
          </div>
          <a
            href="#caffeine-quick-reference"
            className="text-base text-stone-500 hover:text-espresso transition"
          >
            &uarr; Back to top
          </a>
        </div>
      </article>
    </>
  )
}
