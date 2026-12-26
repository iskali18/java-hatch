import Image from 'next/image'
import LabeledRatioDiagram from './LabeledRatioDiagram'
import type { DrinkImage } from '@/lib/drink-visuals'

interface RatioDiagramPairProps {
  drinks: Array<{
    title: string
    caption?: string
    ratio: DrinkImage | null
  }>
}

// Side-by-side ratio diagrams for comparison pages, stacked on mobile so the
// labels stay readable. A drink still on its SVG sits in a matching square frame.
export default function RatioDiagramPair({ drinks }: RatioDiagramPairProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-sm sm:max-w-none mx-auto mb-12">
      {drinks.map(({ title, caption, ratio }) => (
        <figure key={title}>
          {ratio?.canonical ? (
            <LabeledRatioDiagram src={ratio.src} alt={ratio.alt ?? `${title} ratio diagram`} />
          ) : (
            <div className="aspect-square flex items-center justify-center bg-white rounded-xl border border-stone-200 p-6">
              {ratio && (
                <Image
                  src={ratio.src}
                  alt={`${title} ratio diagram`}
                  width={128}
                  height={192}
                  className="w-32 h-48 object-contain"
                />
              )}
            </div>
          )}
          <figcaption className="mt-3 text-center">
            <span className="block text-base font-bold text-espresso">{title}</span>
            {caption && <span className="block mt-1 text-sm text-stone-500 italic">{caption}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
