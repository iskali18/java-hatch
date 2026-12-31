import Image from 'next/image'

// Every drink drawing sits on the same square canvas, so glass sizes compare across
// drinks. Each place that shows drawings enlarges all of them by the same amount.
// The exceptions are tall glasses, which are all shown at the same height, and a few
// cups that were drawn larger or smaller than the others.

// Where the bottom of the glass sits on the canvas, as a fraction from the top.
const BASELINE = 0.86

// Drawings whose glass sits higher or lower on the canvas, so that all of them stand on
// the same line. By file name: the bottom of the drawing's shadow plus 0.008.
const OTHER_BASELINES: Record<string, number> = {
  'bubble-tea': 0.934,
  'cafe-au-lait': 0.775,
  'espresso': 0.824,
  'iced-matcha-latte': 0.887,
  'iced-oat-latte': 0.836,
  'iced-tea': 0.818,
  'latte-macchiato': 0.876,
  'london-fog': 0.823,
  'macchiato': 0.817,
  'masala-chai': 0.769,
  'milk-tea': 0.75,
  'mocha': 0.868,
  'ristretto': 0.82,
  'thai-iced-tea': 0.794, // from the glass, not its soft shadow, so the straw fits
  'turkish-coffee': 0.821,
}

// Tall glasses drawn at another size than the Vietnamese iced coffee glass, with the
// factor that brings them to its height (59% of the canvas). Add new ones by file name.
// The americano, café au lait and cappuccino factors bring their cups to the height of
// the latte cup, and the milk tea factor brings its cup close to it.
// The mocha factor brings its mug in line with the other mugs.
const SIZE_FACTOR: Record<string, number> = {
  'americano': 0.92,
  'bubble-tea': 0.8, // from the glass, not its straw
  'cafe-au-lait': 0.8,
  'cappuccino': 1.1,
  'caramel-macchiato': 0.95,
  'cold-brew': 0.83,
  'iced-coffee': 0.83,
  'iced-latte': 0.81,
  'iced-matcha-latte': 0.81,
  'iced-tea': 0.93,
  'latte-macchiato': 0.78,
  'milk-tea': 0.75,
  'mocha': 0.94,
  'nitro-cold-brew': 0.84,
  'protein-coffee': 0.97,
}

interface DrinkDrawingProps {
  src: string
  alt: string
  scale: number  // canvas width relative to the parent's width
  eager?: boolean
}

/** Stands the glass on the bottom edge of the parent, which must be positioned and clip its overflow. */
export default function DrinkDrawing({ src, alt, scale, eager = false }: DrinkDrawingProps) {
  const slug = src.split('/').pop()?.replace('.webp', '') ?? ''
  const size = scale * (SIZE_FACTOR[slug] ?? 1)
  const baseline = OTHER_BASELINES[slug] ?? BASELINE

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={1200}
      loading={eager ? 'eager' : 'lazy'}
      className="absolute h-auto pointer-events-none"
      style={{
        width: `${size * 100}%`,
        maxWidth: 'none',
        left: `${((1 - size) / 2) * 100}%`,
        bottom: `${-(1 - baseline) * size * 100}%`,
      }}
    />
  )
}

/** Drawing in the spot of a drink photo, on guides and comparisons. */
export function DrinkDrawingFrame({
  src,
  alt,
  eager,
  className = 'aspect-square',
}: {
  src: string
  alt: string
  eager?: boolean
  className?: string
}) {
  return (
    <div className={`relative rounded-xl overflow-clip bg-stone-100 ${className}`}>
      <div className="absolute inset-x-0 bottom-[10%] aspect-square">
        <DrinkDrawing src={src} alt={alt} scale={1.35} eager={eager} />
      </div>
    </div>
  )
}
