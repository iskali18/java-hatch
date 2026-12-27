import Image from 'next/image'
import LevelBadge from './LevelBadge'
import { DrinkDrawingFrame } from './DrinkDrawing'
import { getLadderLevel, type LadderLevel } from '@/lib/ladder'

interface DrinkQuickFactsProps {
  strength: string
  texture: string
  level: LadderLevel
  served: string
  base: string
  heroImage?: string
  heroAlt?: string
  heroCaption?: string
  heroCredit?: string
  heroIsDrawing?: boolean // drawing on the shared card canvas
  heroIsCutout?: boolean  // square image on a transparent background: show it whole, never crop it
}

export default function DrinkQuickFacts({
  strength,
  texture,
  level,
  served,
  base,
  heroImage,
  heroAlt = '',
  heroCaption,
  heroCredit,
  heroIsDrawing = false,
  heroIsCutout = false
}: DrinkQuickFactsProps) {

  const ladderInfo = getLadderLevel(level)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">

      {/* Drink photo — omitted when the drink has no photo; quick facts then span the full width */}
      {heroImage && (
        <div className="self-start">
          {heroIsDrawing ? (
            <DrinkDrawingFrame src={heroImage} alt={heroAlt} eager />
          ) : (
            <div className={`relative ${heroIsCutout ? 'aspect-square' : 'aspect-[3/4]'} rounded-xl overflow-hidden bg-stone-100`}>
              <Image
                src={heroImage}
                alt={heroAlt}
                fill
                loading="eager"
                className={heroIsCutout ? 'object-contain' : 'object-cover'}
                sizes="(max-width: 768px) 100vw, 256px"
              />
            </div>
          )}
          {(heroCaption || heroCredit) && (
            <div className="mt-2 text-xs text-stone-500 leading-snug">
              {heroCaption && <p className="italic">{heroCaption}</p>}
              {heroCredit && (
                <p className={heroCaption ? 'mt-1' : ''}>Photo: {heroCredit}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Quick facts */}
      <div className={`${heroImage ? 'md:col-span-2' : 'md:col-span-3'} bg-stone-50 rounded-xl p-6 border border-stone-200`}>
        <h3 className="font-semibold text-espresso mb-4">Quick Facts</h3>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <span className="text-stone-600 text-sm block mb-1">Base</span>
            <span className="font-medium text-stone-900 capitalize">{base}</span>
          </div>

          <div>
            <span className="text-stone-600 text-sm block mb-1">Strength</span>
            <span className="font-medium text-stone-900 capitalize">{strength}</span>
          </div>

          <div>
            <span className="text-stone-600 text-sm block mb-1">Texture</span>
            <span className="font-medium text-stone-900 capitalize">{texture}</span>
          </div>

          <div>
            <span className="text-stone-600 text-sm block mb-1">Served</span>
            <span className="font-medium text-stone-900 capitalize">{served}</span>
          </div>

          <div className="col-span-2">
            <span className="text-stone-600 text-sm block mb-1">Level</span>
            <div className="flex items-baseline gap-3">
              <LevelBadge level={level} size="sm" />
              {ladderInfo && (
                <span className="text-sm text-stone-600">
                  {ladderInfo.description}
                </span>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  )
}
