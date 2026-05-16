'use client'

import Link from 'next/link'
import { useState, useMemo } from 'react'
import type { DrinkMeta, CaffeineLevel } from '@/lib/drinks-meta'

type SortKey = 'name' | 'caffeine' | 'level'
type SortDir = 'asc' | 'desc'

// Ordinal value used to sort the Level column. Lower = less caffeine.
const LEVEL_ORDER: Record<CaffeineLevel, number> = {
  'None':         0,
  'Low':          1,
  'Medium':       2,
  'Medium-High':  3,
  'High':         4,
}

// Tailwind classes for each level chip. Uses the JavaHatch stone/cream palette
// with green/yellow/orange/red progression for caffeine intensity.
const LEVEL_CHIP_CLASSES: Record<CaffeineLevel, string> = {
  'None':        'bg-stone-100 text-stone-700 border-stone-300',
  'Low':         'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Medium':      'bg-amber-50 text-amber-800 border-amber-200',
  'Medium-High': 'bg-orange-50 text-orange-800 border-orange-200',
  'High':        'bg-violet-50 text-violet-800 border-violet-200',
}

interface CaffeineTableProps {
  drinks: DrinkMeta[]
}

export default function CaffeineTable({ drinks }: CaffeineTableProps) {
  // Default sort is the order the parent passed in: caffeine_max asc.
  // We track it as a sort state so column-header clicks toggle correctly.
  const [sortKey, setSortKey] = useState<SortKey>('caffeine')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const sorted = useMemo(() => {
    const copy = [...drinks]
    copy.sort((a, b) => {
      let cmp = 0
      if (sortKey === 'name') {
        cmp = a.name.localeCompare(b.name)
      } else if (sortKey === 'caffeine') {
        // Sort by caffeine_max, then caffeine_min, then name as tiebreakers
        const aMax = a.caffeine_max ?? 0
        const bMax = b.caffeine_max ?? 0
        cmp = aMax - bMax
        if (cmp === 0) {
          const aMin = a.caffeine_min ?? 0
          const bMin = b.caffeine_min ?? 0
          cmp = aMin - bMin
        }
        if (cmp === 0) cmp = a.name.localeCompare(b.name)
      } else if (sortKey === 'level') {
        // Sort by level ordinal, then caffeine_max, then name as tiebreakers
        const aOrd = LEVEL_ORDER[a.caffeine_level as CaffeineLevel] ?? 0
        const bOrd = LEVEL_ORDER[b.caffeine_level as CaffeineLevel] ?? 0
        cmp = aOrd - bOrd
        if (cmp === 0) cmp = (a.caffeine_max ?? 0) - (b.caffeine_max ?? 0)
        if (cmp === 0) cmp = a.name.localeCompare(b.name)
      }
      return sortDir === 'asc' ? cmp : -cmp
    })
    return copy
  }, [drinks, sortKey, sortDir])

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      // Same column clicked again — flip direction
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      // New column — switch to it, default ascending
      setSortKey(key)
      setSortDir('asc')
    }
  }

  // Render the arrow next to the active column header
  function SortArrow({ column }: { column: SortKey }) {
    if (sortKey !== column) {
      return (
        <span className="ml-1 text-stone-300" aria-hidden="true">↕</span>
      )
    }
    return (
      <span className="ml-1 text-espresso" aria-hidden="true">
        {sortDir === 'asc' ? '↑' : '↓'}
      </span>
    )
  }

  // Accessible label describing current sort state for screen readers
  function ariaSortValue(column: SortKey): 'ascending' | 'descending' | 'none' {
    if (sortKey !== column) return 'none'
    return sortDir === 'asc' ? 'ascending' : 'descending'
  }

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <table className="min-w-full border-collapse text-sm sm:text-base">
        <caption className="sr-only">
          Caffeine content in popular café drinks. Click any column header to sort.
        </caption>
        <thead>
          <tr className="border-b-2 border-stone-300">
            <th
              scope="col"
              aria-sort={ariaSortValue('name')}
              className="px-3 py-3 text-left font-semibold text-espresso"
            >
              <button
                type="button"
                onClick={() => handleSort('name')}
                className="inline-flex items-center hover:text-stone-900 focus:outline-none focus:underline"
                aria-label="Sort by drink name"
              >
                Drink
                <SortArrow column="name" />
              </button>
            </th>
            <th
              scope="col"
              aria-sort={ariaSortValue('caffeine')}
              className="px-3 py-3 text-left font-semibold text-espresso"
            >
              <button
                type="button"
                onClick={() => handleSort('caffeine')}
                className="inline-flex items-center hover:text-stone-900 focus:outline-none focus:underline"
                aria-label="Sort by caffeine content"
              >
                Caffeine
                <SortArrow column="caffeine" />
              </button>
            </th>
            <th
              scope="col"
              className="px-3 py-3 text-left font-semibold text-espresso hidden sm:table-cell"
            >
              Serving
            </th>
            <th
              scope="col"
              aria-sort={ariaSortValue('level')}
              className="px-3 py-3 text-left font-semibold text-espresso"
            >
              <button
                type="button"
                onClick={() => handleSort('level')}
                className="inline-flex items-center hover:text-stone-900 focus:outline-none focus:underline"
                aria-label="Sort by caffeine level"
              >
                Level
                <SortArrow column="level" />
              </button>
            </th>
            <th
              scope="col"
              className="px-3 py-3 text-left font-semibold text-espresso hidden md:table-cell"
            >
              Why it varies
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((d) => {
            const caffeineText =
              d.caffeine_max === 0
                ? '0 mg'
                : `${d.caffeine_min}–${d.caffeine_max} mg`
            const level = d.caffeine_level as CaffeineLevel
            return (
              <tr
                key={d.slug}
                className="border-b border-stone-200 hover:bg-cream/30 transition-colors"
              >
                <td className="px-3 py-3 text-stone-800">
                  <Link
                    href={`/drinks/${d.slug}`}
                    className="text-espresso hover:underline font-medium"
                  >
                    {d.name}
                  </Link>
                  {/* On mobile, show the serving size under the name since the column is hidden */}
                  <div className="text-xs text-stone-500 mt-0.5 sm:hidden">
                    {d.serving_label}
                  </div>
                </td>
                <td className="px-3 py-3 text-stone-800 whitespace-nowrap font-medium">
                  {caffeineText}
                </td>
                <td className="px-3 py-3 text-stone-700 hidden sm:table-cell whitespace-nowrap">
                  {d.serving_label}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-block px-2 py-0.5 text-xs sm:text-sm rounded border ${LEVEL_CHIP_CLASSES[level]}`}
                  >
                    {level}
                  </span>
                </td>
                <td className="px-3 py-3 text-stone-700 hidden md:table-cell">
                  {d.why_varies}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {/* Mobile help text since "Why it varies" column is hidden on small screens */}
      <p className="text-xs text-stone-500 mt-3 px-1 md:hidden">
        Tap a drink name to see details, including why caffeine varies.
      </p>
    </div>
  )
}
