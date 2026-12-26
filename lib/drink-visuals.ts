// lib/drink-visuals.ts
//
// JavaHatch Visual Standard v1.0: two canonical images per drink, reused on
// every page that shows the drink at a readable size.
//
//   photo  public/images/drinks/<slug>.webp                realistic finished drink
//   ratio  public/images/ratios/<slug>-ratio-diagram.webp  labeled ratio diagram
//
// To add a drink: save the files at those paths and add an entry below.
//
// status: 'candidate'  shown on preview deployments only. The live site keeps
//                      the existing photo and SVG.
// status: 'approved'   shown everywhere.
//
// Drinks without an entry, or whose file is missing, keep their existing
// hero_image and SVG. Small card thumbnails always use the SVG, because the
// labels in the ratio diagrams cannot be read at that size.
//
// Server-only: uses fs, so do not import it from a client component.

import fs from 'fs'
import path from 'path'

interface CanonicalImage {
  status: 'candidate' | 'approved'
  alt: string
}

const DRINK_VISUALS: Record<string, { photo?: CanonicalImage; ratio?: CanonicalImage }> = {
  'cappuccino': {
    photo: {
      status: 'candidate',
      alt: 'Cappuccino in a clear glass cup, with espresso and milk beneath a thick cap of milk foam dusted with cocoa.',
    },
    ratio: {
      status: 'candidate',
      alt: 'Illustrated cappuccino ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, espresso.',
    },
  },
  'matcha-latte': {
    ratio: {
      status: 'candidate',
      alt: 'Illustrated matcha latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, matcha.',
    },
  },
  'vietnamese-iced-coffee': {
    photo: {
      status: 'candidate',
      alt: 'Vietnamese iced coffee in a tall glass, with dark coffee over ice and a layer of condensed milk at the bottom.',
    },
    ratio: {
      status: 'candidate',
      alt: 'Illustrated Vietnamese iced coffee ratio diagram with labeled layers, top to bottom: ice, Vietnamese coffee, condensed milk.',
    },
  },
}

// Vercel sets VERCEL_ENV at build time. For a local build, set SHOW_CANDIDATE_VISUALS=1.
const showCandidates =
  process.env.VERCEL_ENV === 'preview' || process.env.SHOW_CANDIDATE_VISUALS === '1'

export interface DrinkImage {
  src: string
  alt?: string        // undefined when the drink has no alt text of its own
  canonical: boolean  // true for Visual Standard artwork, false for the existing image
}

const existsInPublic = (src: string) =>
  fs.existsSync(path.join(process.cwd(), 'public', src))

function resolveCanonical(image: CanonicalImage | undefined, src: string): DrinkImage | null {
  if (!image) return null
  if (image.status !== 'approved' && !showCandidates) return null
  return existsInPublic(src) ? { src, alt: image.alt, canonical: true } : null
}

/** Finished-drink image: canonical WebP, else hero_image if the file exists, else null. */
export function getDrinkPhoto(
  slug: string,
  drink?: { hero_image?: string; hero_alt?: string } | null
): DrinkImage | null {
  const canonical = resolveCanonical(DRINK_VISUALS[slug]?.photo, `/images/drinks/${slug}.webp`)
  if (canonical) return canonical
  if (!drink?.hero_image || !existsInPublic(drink.hero_image)) return null
  return { src: drink.hero_image, alt: drink.hero_alt, canonical: false }
}

/** Ratio diagram: canonical WebP, else the existing SVG, else null. */
export function getRatioDiagram(
  slug: string,
  drink?: { ratio_image?: string; ratio_alt?: string } | null
): DrinkImage | null {
  const canonical = resolveCanonical(DRINK_VISUALS[slug]?.ratio, `/images/ratios/${slug}-ratio-diagram.webp`)
  if (canonical) return canonical
  const svg = `/images/ratios/${slug}-ratio-diagram.svg`
  const src = drink?.ratio_image ?? (existsInPublic(svg) ? svg : null)
  return src ? { src, alt: drink?.ratio_alt, canonical: false } : null
}
