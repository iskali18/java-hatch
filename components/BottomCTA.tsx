import Link from 'next/link'

// BottomCTA — the closing section at the bottom of interior pages.
//
// Renders a centered heading + subtitle, a 1-2 column grid of CTA cards,
// and a "Back to top" link. Card count determines the grid:
//   1 card  → single centered column
//   2 cards → md:grid-cols-2
//   3 cards → md:grid-cols-3
//
// Each card has an icon (emoji), title with arrow, and description.
// The `topAnchor` prop should match the id of the first section on the page
// so the "Back to top" link scrolls correctly.
//
// Usage:
//   <BottomCTA
//     heading="Ready to keep exploring?"
//     subtext="Continue your cafe journey with guided drink exploration."
//     topAnchor="#global-discoveries"
//     cards={[
//       {
//         href: '/cafe-journey',
//         icon: '☕',
//         title: 'Browse Drinks',
//         description: 'Explore cafe classics organized by experience level.',
//       },
//       {
//         href: '/compare',
//         icon: '⚖',
//         title: 'Compare Drinks',
//         description: 'See side-by-side guides to help you choose what to order.',
//       },
//     ]}
//   />

interface CTACard {
  href: string
  icon: string
  title: string
  description: string
}

interface BottomCTAProps {
  heading?: string
  subtext: string
  cards: CTACard[]
  topAnchor?: string
}

const gridCols: Record<number, string> = {
  1: 'grid-cols-1 max-w-sm mx-auto',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-3',
}

export default function BottomCTA({
  heading = 'Ready to keep exploring?',
  subtext,
  cards,
  topAnchor = '#top',
}: BottomCTAProps) {
  const colClass = gridCols[cards.length] ?? 'grid-cols-1 md:grid-cols-2'

  return (
    <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-bold text-espresso mb-3">{heading}</h2>
      <p className="text-stone-500 mb-8">{subtext}</p>

      <div className={`grid ${colClass} gap-6 text-left`}>
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group block bg-white border border-stone-200 rounded-xl p-7 hover:border-roasted-gold hover:shadow-lg transition-all duration-200"
          >
            <div className="text-3xl mb-3">{card.icon}</div>
            <h3 className="text-xl font-bold text-espresso mb-2 group-hover:text-roasted-gold transition-colors">
              {card.title} &rarr;
            </h3>
            <p className="text-stone-500 text-base leading-relaxed">
              {card.description}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <a href={topAnchor} className="text-sm font-semibold link-jh">
          Back to top &uarr;
        </a>
      </div>
    </section>
  )
}
