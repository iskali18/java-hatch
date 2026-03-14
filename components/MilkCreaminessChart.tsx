'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function MilkCreaminessChart() {
  const [open, setOpen] = useState(false)

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {/* Inline thumbnail */}
      <div className="my-8 flex flex-col items-center gap-2">
        <button
          onClick={() => setOpen(true)}
          className="w-full sm:max-w-xs cursor-zoom-in hover:opacity-90 transition-opacity rounded-xl overflow-hidden"
          aria-label="Enlarge milk creaminess chart"
        >
          <Image
            src="/images/milk-creaminess-chart.webp"
            alt="Visual guide comparing café milk options by creaminess and mouthfeel, from almond milk (lightest) to half and half (richest)"
            width={320}
            height={620}
            className="w-full rounded-xl"
          />
        </button>
        <p className="text-xs text-stone-400 font-medium tracking-wide">
          Creaminess scale — click to enlarge
        </p>
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 px-4 py-8"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Milk creaminess chart enlarged"
        >
          <div
            className="relative max-w-sm w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/milk-creaminess-chart.webp"
              alt="Visual guide comparing café milk options by creaminess and mouthfeel, from almond milk (lightest) to half and half (richest)"
              width={520}
              height={1008}
              className="w-full rounded-xl shadow-2xl"
            />
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white rounded-full w-8 h-8 flex items-center justify-center transition"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  )
}
