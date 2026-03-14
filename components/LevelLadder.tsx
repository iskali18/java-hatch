// components/LevelLadder.tsx
// Exact same circles, arrows, wording, and styling as the homepage Levels section.
// Accepts an optional `activeLevel` to highlight one circle.

interface LevelLadderProps {
  activeLevel?: 'seeker' | 'navigator' | 'adventurer'
}

export default function LevelLadder({ activeLevel }: LevelLadderProps) {
  const levels = [
    {
      key: 'seeker',
      emoji: '🌱',
      label: 'Seeker',
      labelClass: 'text-seeker',
      description: 'Comfortable, approachable drinks that build confidence ordering at cafés.',
      activeRing: 'ring-4 ring-seeker ring-offset-2',
    },
    {
      key: 'navigator',
      emoji: '🧭',
      label: 'Navigator',
      labelClass: 'text-navigator',
      description: 'Balanced drinks where ratio, preparation, and texture become easier to recognize.',
      activeRing: 'ring-4 ring-navigator ring-offset-2',
    },
    {
      key: 'adventurer',
      emoji: '🚀',
      label: 'Adventurer',
      labelClass: 'text-adventurer',
      description: 'Bold or distinctive drinks that explore brewing methods and intensity.',
      activeRing: 'ring-4 ring-adventurer ring-offset-2',
    },
  ] as const

  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
      {levels.map((level, i) => (
        <div key={level.key} className="flex flex-col md:flex-row items-center gap-4">
          {/* Circle */}
          <div
            className={`
              w-56 h-56 rounded-full border-4 border-roasted-gold bg-white
              flex flex-col items-center justify-center text-center p-8
              transition-all duration-200
              ${activeLevel === level.key ? level.activeRing + ' shadow-xl scale-105' : ''}
            `}
          >
            <span className="text-4xl mb-3">{level.emoji}</span>
            <span className={`text-lg font-bold ${level.labelClass} mb-2`}>{level.label}</span>
            <p className="text-xs text-stone-500 leading-relaxed">{level.description}</p>
          </div>

          {/* Arrow between circles — not after last */}
          {i < 2 && (
            <div className="hidden md:flex items-center justify-center w-8 shrink-0">
              <svg
                className="w-6 h-6 text-roasted-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
