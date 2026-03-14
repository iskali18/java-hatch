'use client'

// components/LevelLadderInline.tsx
// Client component used on compare pages.
// Renders the two level pills in the comparison table's JavaHatch Level row,
// and controls an inline panel (the LevelLadder) that appears below the table
// when a pill is clicked.
//
// Usage in page.tsx:
//   <LevelLadderInline leftLevel={left.level} rightLevel={right.level} />
// This component renders both the table row AND the panel — drop it in just
// before the Key Difference block.

import { useState, useRef } from 'react'
import LevelLadder from './LevelLadder'

type Level = 'seeker' | 'navigator' | 'adventurer'

interface Props {
  leftName: string
  rightName: string
  leftLevel?: Level
  rightLevel?: Level
}

const levelConfig: Record<Level, { label: string; emoji: string; bg: string; text: string; border: string }> = {
  seeker:     { label: 'Seeker',     emoji: '🌱', bg: 'bg-seeker-light',     text: 'text-seeker-dark',     border: 'border-seeker'     },
  navigator:  { label: 'Navigator',  emoji: '🧭', bg: 'bg-navigator-light',  text: 'text-navigator-dark',  border: 'border-navigator'  },
  adventurer: { label: 'Adventurer', emoji: '🚀', bg: 'bg-adventurer-light', text: 'text-adventurer-dark', border: 'border-adventurer' },
}

function Pill({
  level,
  active,
  onClick,
}: {
  level?: Level
  active: boolean
  onClick: (l: Level) => void
}) {
  if (!level) return <span className="text-stone-400">—</span>
  const cfg = levelConfig[level]
  return (
    <button
      type="button"
      onClick={() => onClick(level)}
      aria-pressed={active}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full border
        text-base font-semibold cursor-pointer transition-all duration-150
        ${cfg.bg} ${cfg.text} ${cfg.border}
        ${active ? 'ring-2 ring-offset-1 ring-current shadow-sm' : 'hover:shadow-sm hover:brightness-95'}
      `}
    >
      <span aria-hidden="true">{cfg.emoji}</span>
      {cfg.label}
      <span className="ml-0.5 text-xs opacity-50">{active ? '▲' : '▼'}</span>
    </button>
  )
}

export default function LevelLadderInline({ leftName, rightName, leftLevel, rightLevel }: Props) {
  const [activeLevel, setActiveLevel] = useState<Level | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  function handlePillClick(level: Level) {
    if (activeLevel === level) {
      // Same pill — toggle off
      setActiveLevel(null)
    } else {
      setActiveLevel(level)
      // Scroll panel into view after next paint
      requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      })
    }
  }

  const isOpen = activeLevel !== null

  return (
    <>
      {/* ── JavaHatch Level row (replaces the static table row) ── */}
      <tr className="border-b border-stone-100 bg-white">
        <td className="py-3 pr-4 text-sm font-semibold text-stone-500">JavaHatch Level</td>
        <td className="py-3 px-4">
          <Pill level={leftLevel} active={activeLevel === leftLevel} onClick={handlePillClick} />
        </td>
        <td className="py-3 px-4">
          <Pill level={rightLevel} active={activeLevel === rightLevel} onClick={handlePillClick} />
        </td>
      </tr>

      {/* ── Inline Levels panel ── */}
      {isOpen && (
        <tr>
          {/* colspan=3 so it spans the full table width */}
          <td colSpan={3} className="p-0">
            <div
              ref={panelRef}
              className="border-t border-stone-100 bg-stone-50/60 px-4 py-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6 max-w-2xl mx-auto">
                <div>
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">
                    JavaHatch Levels
                  </p>
                  <p className="text-sm text-stone-500">
                    Every drink on JavaHatch belongs to one of three levels.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLevel(null)}
                  className="text-sm text-stone-400 hover:text-espresso transition ml-4 shrink-0"
                  aria-label="Close levels panel"
                >
                  Close ✕
                </button>
              </div>

              {/* The same circles/arrows/text as the homepage — exact markup */}
              <LevelLadder activeLevel={activeLevel ?? undefined} />

              {/* Contextual note */}
              {activeLevel && (
                <p className="text-center text-sm text-stone-500 mt-6">
                  {leftLevel === activeLevel && rightLevel === activeLevel ? (
                    <>
                      <span className="font-semibold">{leftName}</span>
                      {' and '}
                      <span className="font-semibold">{rightName}</span>
                      {' are both '}
                      <span className={`font-semibold text-${activeLevel}`}>{levelConfig[activeLevel].label}</span>
                      {' drinks.'}
                    </>
                  ) : (
                    <>
                      <span className="font-semibold">
                        {leftLevel === activeLevel ? leftName : rightName}
                      </span>
                      {' is a '}
                      <span className={`font-semibold text-${activeLevel}`}>{levelConfig[activeLevel].label}</span>
                      {' drink.'}
                    </>
                  )}
                </p>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  )
}
