import Image from 'next/image'

// Every drink drawing sits on the same square canvas, so glass sizes compare across
// drinks. Each place that shows drawings enlarges all of them by the same amount:
// never crop or scale one drawing on its own.

// Where the bottom of the glass sits on the canvas, as a fraction from the top.
const BASELINE = 0.86

interface DrinkDrawingProps {
  src: string
  alt: string
  scale: number  // canvas width relative to the parent's width
  eager?: boolean
}

/** Stands the glass on the bottom edge of the parent, which must be positioned and clip its overflow. */
export default function DrinkDrawing({ src, alt, scale, eager = false }: DrinkDrawingProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={1200}
      loading={eager ? 'eager' : 'lazy'}
      className="absolute h-auto pointer-events-none"
      style={{
        width: `${scale * 100}%`,
        maxWidth: 'none',
        left: `${((1 - scale) / 2) * 100}%`,
        bottom: `${-(1 - BASELINE) * scale * 100}%`,
      }}
    />
  )
}

/** Drawing in the spot of a drink photo, on guides and comparisons. Sized so the tallest glass (Cold Brew) fits. */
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
      <div className="absolute inset-x-0 bottom-[7%] aspect-square">
        <DrinkDrawing src={src} alt={alt} scale={1.18} eager={eager} />
      </div>
    </div>
  )
}
