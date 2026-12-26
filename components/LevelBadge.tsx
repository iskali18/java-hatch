'use client'

import { useState, useRef } from 'react'

interface LevelBadgeProps {
  level: 'seeker' | 'navigator' | 'adventurer'
  size?: 'sm' | 'md' | 'lg'
}

export default function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null)
  const ref = useRef<HTMLSpanElement>(null)

  const sizeClasses = {
    sm: 'w-20 text-xs',
    md: 'w-[88px] text-sm',
    lg: 'w-24 text-base',
  }

  const levelConfig = {
    seeker: {
      label: 'Seeker',
      stop: 0,
      dot: 'bg-seeker',
      halo: 'bg-seeker-light',
      text: 'text-seeker-dark',
      align: 'text-left',
      tooltip: 'Comfortable, approachable drinks that build confidence ordering at cafés.',
    },
    navigator: {
      label: 'Navigator',
      stop: 1,
      dot: 'bg-navigator',
      halo: 'bg-navigator-light',
      text: 'text-navigator-dark',
      align: 'text-center',
      tooltip: 'Balanced drinks where ratio, preparation, and texture become easier to recognize.',
    },
    adventurer: {
      label: 'Adventurer',
      stop: 2,
      dot: 'bg-adventurer',
      halo: 'bg-adventurer-light',
      text: 'text-adventurer-dark',
      align: 'text-right',
      tooltip: 'Bold or distinctive drinks that highlight brewing methods or intensity.',
    },
  }

  const config = levelConfig[level]

  if (!config) return null

  function handleMouseEnter() {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect()
      setPos({ top: rect.bottom + 8, left: rect.left })
    }
  }

  function handleMouseLeave() {
    setPos(null)
  }

  return (
    <>
      <span
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`inline-block shrink-0 align-middle font-semibold cursor-default ${sizeClasses[size]} ${config.text}`}
      >
        {/* Three stops: the current level's stop is larger, colored, and has a soft halo */}
        <span aria-hidden="true" className="relative flex h-4 items-center justify-between">
          <span className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-stone-200" />
          {[0, 1, 2].map((stop) => (
            <span
              key={stop}
              className={`relative flex h-4 w-4 items-center justify-center rounded-full ${stop === config.stop ? config.halo : ''}`}
            >
              <span className={`rounded-full ${stop === config.stop ? `h-2.5 w-2.5 ${config.dot}` : 'h-1.5 w-1.5 bg-stone-300'}`} />
            </span>
          ))}
        </span>
        <span className={`mt-1 block leading-tight ${config.align}`}>{config.label}</span>
      </span>

      {pos && (
        <span
          style={{ position: 'fixed', top: pos.top, left: pos.left, zIndex: 9999 }}
          className="pointer-events-none w-56 rounded-lg bg-espresso text-white text-xs leading-snug px-3 py-2 text-left shadow-lg"
        >
          {config.tooltip}
        </span>
      )}
    </>
  )
}
