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
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  }

  const levelConfig = {
    seeker: {
      label: 'Seeker',
      bg: 'bg-seeker-light',
      text: 'text-seeker-dark',
      border: 'border-seeker',
      tooltip: 'Comfortable, approachable drinks that build confidence ordering at cafés.',
    },
    navigator: {
      label: 'Navigator',
      bg: 'bg-navigator-light',
      text: 'text-navigator-dark',
      border: 'border-navigator',
      tooltip: 'Balanced drinks where ratio, preparation, and texture become easier to recognize.',
    },
    adventurer: {
      label: 'Adventurer',
      bg: 'bg-adventurer-light',
      text: 'text-adventurer-dark',
      border: 'border-adventurer',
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
        className={`
          inline-flex items-center font-semibold rounded-full border cursor-default
          ${sizeClasses[size]}
          ${config.bg} ${config.text} ${config.border}
        `}
      >
        {config.label}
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
