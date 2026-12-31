import Link from 'next/link'
import { getDrinkDrawing } from '@/lib/drink-visuals'
import { FittedDrinkDrawing } from './DrinkDrawing'

// Cards that show another drink than the one their comparison page uses.
const CARD_DRINKS: Record<string, [string, string]> = {
  'matcha-vs-coffee': ['matcha-latte', 'drip-coffee'],
}

// Canvas width in pixels, the same for every drawing, so glass sizes stay relative across cards.
const CARD_DRAWING_SIZE = 205

interface ComparisonCardProps {
  comparison: {
    slug: string
    title: string
    left_drink_slug: string
    right_drink_slug: string
    card_description?: string
    key_difference?: string
    seo_description?: string
  }
}

/** Drawings of the two drinks, or null until both exist. */
function getCardDrawings({ slug, left_drink_slug, right_drink_slug }: ComparisonCardProps['comparison']) {
  const [left, right] = CARD_DRINKS[slug] ?? [left_drink_slug, right_drink_slug]
  const drawings = [getDrinkDrawing(left), getDrinkDrawing(right)]
  return drawings.every(Boolean) ? (drawings as string[]) : null
}

/**
 * Card for a comparison, on the compare hub and the home page. It spans three rows of
 * its parent grid, drawings, title and description, so each of them lines up across a
 * row of cards. The parent grid needs gap-x-6 and -mb-6, and no row gap.
 */
export default function ComparisonCard({ comparison }: ComparisonCardProps) {
  const drawings = getCardDrawings(comparison)

  return (
    <Link
      href={`/compare/${comparison.slug}`}
      className="group row-span-3 grid grid-cols-1 grid-rows-subgrid mb-6 bg-white rounded-lg overflow-hidden border border-stone-200 hover:border-roasted-gold hover:shadow-md transition-all p-5"
    >
      {/* The title names both drinks, so the drawings need no alt text */}
      <div className={drawings ? 'flex items-end justify-center gap-[31px] -mx-2.5 pt-2.5 pb-5' : ''}>
        {drawings?.map((src) => (
          <FittedDrinkDrawing key={src} src={src} alt="" canvas={CARD_DRAWING_SIZE} />
        ))}
      </div>
      <h3 className="font-display text-xl font-semibold text-espresso group-hover:text-roasted-gold transition-colors mb-2">
        {comparison.title.replace(/: What's the Difference\?.*$/, '')}
      </h3>
      <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
        {comparison.card_description || comparison.key_difference || comparison.seo_description}
      </p>
    </Link>
  )
}
