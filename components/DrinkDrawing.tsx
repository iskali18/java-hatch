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

const getSlug = (src: string) => src.split('/').pop()?.replace('.webp', '') ?? ''

interface DrinkDrawingProps {
  src: string
  alt: string
  scale: number  // canvas width relative to the parent's width
  eager?: boolean
}

/** Stands the glass on the bottom edge of the parent, which must be positioned and clip its overflow. */
export default function DrinkDrawing({ src, alt, scale, eager = false }: DrinkDrawingProps) {
  const slug = getSlug(src)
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

// Visible part of each drawing on its canvas, as fractions: [left, top, right].
// Only drinks that appear on compare cards or the Discover page; others use the default below.
const VISIBLE_AREA: Record<string, [number, number, number]> = {
  'americano': [0.22, 0.447, 0.839],
  'bubble-tea': [0.3, 0.15, 0.695], // the straw reaches into the space above, so other cards in the row stay compact
  'cafe-au-lait': [0.172, 0.245, 0.85],
  'cappuccino': [0.295, 0.505, 0.772],
  'chai-latte': [0.276, 0.405, 0.723],
  'cold-brew': [0.299, 0.142, 0.686],
  'cortado': [0.327, 0.473, 0.661],
  'dirty-chai': [0.275, 0.405, 0.723],
  'drip-coffee': [0.304, 0.395, 0.75],
  'espresso': [0.291, 0.484, 0.672],
  'flat-white': [0.263, 0.5, 0.736],
  'hojicha-latte': [0.273, 0.401, 0.725],
  'hot-chocolate': [0.275, 0.347, 0.726],
  'iced-coffee': [0.301, 0.145, 0.684],
  'iced-latte': [0.312, 0.122, 0.688],
  'latte': [0.223, 0.439, 0.777],
  'latte-macchiato': [0.305, 0.111, 0.787],
  'macchiato': [0.335, 0.499, 0.706],
  'matcha-latte': [0.266, 0.389, 0.733],
  'milk-tea': [0.175, 0.239, 0.828],
  'mocha': [0.259, 0.404, 0.787],
  'pistachio-latte': [0.274, 0.4, 0.725],
  'pour-over': [0.299, 0.417, 0.73],
  'protein-coffee': [0.318, 0.227, 0.682],
  'ristretto': [0.296, 0.491, 0.669],
  'spanish-latte': [0.285, 0.405, 0.714],
  'thai-iced-tea': [0.336, 0.17, 0.644], // same for this straw
  'turkish-coffee': [0.318, 0.482, 0.676],
  'vietnamese-egg-coffee': [0.338, 0.477, 0.662],
  'vietnamese-iced-coffee': [0.34, 0.265, 0.658],
}
const DEFAULT_VISIBLE_AREA: [number, number, number] = [0.2, 0.1, 0.8]

/** Drawing in a box that hugs the drink, so the space around it can be set exactly. */
export function FittedDrinkDrawing({ src, alt, canvas }: {
  src: string
  alt: string
  canvas: number // canvas width in pixels, the same for every drawing on the page
}) {
  const slug = getSlug(src)
  const size = canvas * (SIZE_FACTOR[slug] ?? 1)
  const baseline = OTHER_BASELINES[slug] ?? BASELINE
  const [left, top, right] = VISIBLE_AREA[slug] ?? DEFAULT_VISIBLE_AREA

  return (
    <div className="relative flex-shrink-0" style={{ width: (right - left) * size, height: (baseline - top) * size }}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={1200}
        loading="lazy"
        className="absolute h-auto pointer-events-none"
        style={{ width: size, maxWidth: 'none', left: -left * size, top: -top * size }}
      />
    </div>
  )
}
