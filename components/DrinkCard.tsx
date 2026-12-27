import Link from 'next/link'
import Image from 'next/image'
import LevelBadge from './LevelBadge'

interface DrinkCardProps {
  slug: string
  title: string
  summary_one_liner: string
  level: 'seeker' | 'navigator' | 'adventurer'
  ratio_image?: string
  card_image?: string
  strength: string
  served: string
  base: string
}

// Every card drawing sits on the same square canvas, so glass sizes compare across
// drinks. They are all enlarged by this one amount, which makes a tall glass match
// the height of the tall glass in the ratio SVGs. Change it here for all of them.
const CARD_ART_SCALE = 1.6
// Where the bottom of the glass sits on the canvas, as a fraction from the top.
const CARD_ART_BASELINE = 0.86

const cardArtStyle = {
  width: `${CARD_ART_SCALE * 100}%`,
  maxWidth: 'none',
  left: `${((1 - CARD_ART_SCALE) / 2) * 100}%`,
  bottom: `${-(1 - CARD_ART_BASELINE) * CARD_ART_SCALE * 100}%`,
}

export default function DrinkCard({
  slug,
  title,
  summary_one_liner,
  level,
  ratio_image,
  card_image,
  strength,
  served,
  base
}: DrinkCardProps) {
  return (
    <Link
      href={`/drinks/${slug}`}
      className="group block bg-white rounded-xl border border-stone-200 hover:border-roasted-gold hover:shadow-lg transition-all overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-display text-xl font-semibold text-espresso group-hover:text-roasted-gold transition mb-2">
              {title}
            </h3>
            <LevelBadge level={level} size="sm" />
          </div>
          {card_image ? (
            <div className="relative ml-4 flex-shrink-0 w-24 h-24 overflow-clip">
              <Image
                src={card_image}
                alt={title}
                width={600}
                height={600}
                className="absolute h-auto pointer-events-none"
                style={cardArtStyle}
              />
            </div>
          ) : ratio_image && (
            <div className="ml-4 flex-shrink-0 w-16 h-24">
              <Image
                src={ratio_image}
                alt={`${title} ratio`}
                width={64}
                height={96}
                className="w-full h-full object-contain"
              />
            </div>
          )}
        </div>

        <p className="text-stone-600 text-base mb-4 line-clamp-2">
          {summary_one_liner}
        </p>

        <div className="flex items-center gap-4 text-xs text-stone-500">
          <span className="flex items-center gap-1">
            <span className="font-medium">Base:</span> {base}
          </span>
          <span className="flex items-center gap-1">
            <span className="font-medium">Strength:</span> {strength}
          </span>
        </div>
      </div>
    </Link>
  )
}
