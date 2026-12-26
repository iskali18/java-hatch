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
// status: 'candidate'  shown on preview deployments only. The live site is
//                      unchanged.
// status: 'approved'   shown everywhere.
//
// A real photo always wins: the generated photo is used only when the drink's
// hero_image file doesn't exist. A new ratio diagram replaces the drink's SVG:
// set status 'approved', point ratio_image in lib/drinks-meta.ts at the WebP
// (drink cards use it) and delete the SVG. Drinks without a new diagram, or with
// one that is still a candidate, keep the SVG.
//
// Server-only: uses fs, so do not import it from a client component.

import fs from 'fs'
import path from 'path'

interface CanonicalImage {
  status: 'candidate' | 'approved'
  alt: string
}

const DRINK_VISUALS: Record<string, { photo?: CanonicalImage; ratio?: CanonicalImage }> = {
  'affogato': {
    ratio: {
      status: 'approved',
      alt: 'Illustrated affogato diagram: 1 shot of espresso poured over 1 scoop of vanilla gelato in a glass dessert bowl.',
    },
  },
  'cappuccino': {
    ratio: {
      status: 'approved',
      alt: 'Illustrated cappuccino ratio diagram with labeled layers, top to bottom: 1/3 milk foam, 1/3 steamed milk, 1/3 espresso.',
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

/** Finished-drink image: the real photo (hero_image) if the file exists, else the generated WebP, else null. */
export function getDrinkPhoto(
  slug: string,
  drink?: { hero_image?: string; hero_alt?: string } | null
): DrinkImage | null {
  if (drink?.hero_image && existsInPublic(drink.hero_image)) {
    return { src: drink.hero_image, alt: drink.hero_alt, canonical: false }
  }
  return resolveCanonical(DRINK_VISUALS[slug]?.photo, `/images/drinks/${slug}.webp`)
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
