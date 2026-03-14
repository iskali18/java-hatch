import LevelBadge from './LevelBadge'
import RatioGraphic from './RatioGraphic'
import { getLadderLevel, type LadderLevel } from '@/lib/ladder'

interface DrinkQuickFactsProps {
  drinkSlug: string
  strength: string
  texture: string
  level: LadderLevel
  served: string
  base: string
  ratioAlt?: string
  ratioCaption?: string
}

export default function DrinkQuickFacts({ 
  drinkSlug,
  strength, 
  texture, 
  level, 
  served,
  base,
  ratioAlt,
  ratioCaption
}: DrinkQuickFactsProps) {

  const ladderInfo = getLadderLevel(level)

  const formatDrinkName = (slug: string) =>
    slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')

  const drinkName = formatDrinkName(drinkSlug)

  const caption =
    ratioCaption ?? `${drinkName} proportions`

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      
      {/* Ratio graphic */}
      <div className="bg-white rounded-xl border border-stone-200 p-6 flex flex-col items-center self-start">
        
        <RatioGraphic drink={drinkSlug} alt={ratioAlt} size="md" />

        <p className="mt-3 text-sm text-stone-500 italic text-center">
          {caption}
        </p>

      </div>

      {/* Quick facts */}
      <div className="md:col-span-2 bg-stone-50 rounded-xl p-6 border border-stone-200">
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
            <LevelBadge level={level} size="sm" />
          </div>

        </div>
        
        {ladderInfo && (
          <div className="mt-4 pt-4 border-t border-stone-200">
            <div className="flex items-center gap-2 text-sm text-stone-600">
              <span>{ladderInfo.emoji}</span>
              <span>{ladderInfo.description}</span>
            </div>
          </div>
        )}

      </div>

    </div>
  )
}