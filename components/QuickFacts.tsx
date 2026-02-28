import LevelBadge from './LevelBadge'

interface QuickFactsProps {
  strength: string
  texture: string
  level: 'seeker' | 'navigator' | 'adventurer'
  served: string
}

export default function QuickFacts({ strength, texture, level, served }: QuickFactsProps) {
  return (
    <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
      <h3 className="font-semibold text-espresso mb-4">Quick Facts</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-stone-600 text-sm">Strength</span>
          <span className="font-medium text-stone-900 capitalize">{strength}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-stone-600 text-sm">Texture</span>
          <span className="font-medium text-stone-900 capitalize">{texture}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-stone-600 text-sm">Level</span>
          <LevelBadge level={level} size="sm" />
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-stone-600 text-sm">Served</span>
          <span className="font-medium text-stone-900 capitalize">{served}</span>
        </div>
      </div>
    </div>
  )
}
