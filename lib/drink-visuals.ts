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
// A real photo (hero_image) always wins. Without one, guides and comparisons show
// the drink's drawing (public/images/cards/<slug>.webp, alt text in drawingAlt),
// and only then the generated photo. On guides and comparisons, a new ratio diagram
// replaces the drink's SVG: save the WebP and add an 'approved' entry below.
// Keep the SVG, because drink cards use it until the drink has its own card
// image (public/images/cards/<slug>.webp).
//
// Server-only: uses fs, so do not import it from a client component.

import fs from 'fs'
import path from 'path'

interface CanonicalImage {
  status: 'candidate' | 'approved'
  alt: string
}

const DRINK_VISUALS: Record<string, { photo?: CanonicalImage; ratio?: CanonicalImage; drawingAlt?: string }> = {
  'affogato': {
    drawingAlt: 'Illustration of an affogato in a glass bowl, a scoop of vanilla ice cream in espresso.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated affogato ratio diagram with labeled layers, top to bottom: espresso, vanilla gelato.',
    },
  },
  'americano': {
    drawingAlt: 'Illustration of an americano in a wide cream-colored cup, dark coffee with a thin ring of crema.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated americano ratio diagram with labeled layers, top to bottom: hot water, espresso.',
    },
  },
  'babyccino': {
    drawingAlt: 'Illustration of a babyccino in a small glass, steamed milk and foam with a dusting of cocoa.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated babyccino ratio diagram with labeled layers, top to bottom: cocoa dusting, milk foam, steamed milk.',
    },
  },
  'bubble-tea': {
    drawingAlt: 'Illustration of bubble tea in a tall glass, iced milk tea with dark tapioca pearls at the bottom and a wide straw.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated bubble tea ratio diagram with labeled layers, top to bottom: milk, tea, with tapioca pearls at the bottom.',
    },
  },
  'cafe-au-lait': {
    drawingAlt: 'Illustration of a café au lait in a wide cream-colored cup, light brown coffee with milk and a little foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated café au lait ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, drip coffee.',
    },
  },
  'cappuccino': {
    drawingAlt: 'Illustration of a cappuccino in a cream-colored cup, topped with thick white foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated cappuccino ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, espresso.',
    },
  },
  'caramel-macchiato': {
    drawingAlt: 'Illustration of a caramel macchiato in a tall glass mug, with milk, a layer of espresso, foam and a caramel drizzle on top.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated caramel macchiato ratio diagram with labeled layers, top to bottom: caramel drizzle, milk foam, espresso, vanilla-flavored steamed milk.',
    },
  },
  'cascara-tea': {
    drawingAlt: 'Illustration of cascara tea in a glass cup, clear reddish brown tea.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a glass filled with deep red cascara tea.',
    },
  },
  'chai-latte': {
    drawingAlt: 'Illustration of a chai latte in a cream-colored mug, light brown spiced tea with milk and a little foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated chai latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, chai concentrate.',
    },
  },
  'cold-brew': {
    drawingAlt: 'Illustration of cold brew in a tall glass, dark coffee with ice cubes.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a glass of cold brew with ice cubes throughout.',
    },
  },
  'cortado': {
    drawingAlt: 'Illustration of a cortado in a small glass, espresso with milk and a thin layer of foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated cortado ratio diagram with labeled layers, top to bottom: steamed milk, espresso.',
    },
  },
  'dirty-chai': {
    drawingAlt: 'Illustration of a dirty chai in a cream-colored mug, darker brown spiced tea with milk and espresso.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated dirty chai ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, chai concentrate, espresso.',
    },
  },
  'drip-coffee': {
    drawingAlt: 'Illustration of drip coffee in a cream-colored mug, dark black coffee.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a glass mug of brewed drip coffee.',
    },
  },
  'english-breakfast-tea': {
    drawingAlt: 'Illustration of English breakfast tea in a white teacup with a gold rim, reddish brown tea without milk.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a glass mug of amber-red English breakfast tea, labeled black tea.',
    },
  },
  'espresso': {
    drawingAlt: 'Illustration of an espresso in a small white cup on a saucer, with golden crema on top.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated espresso ratio diagram with labeled layers, top to bottom: crema, espresso.',
    },
  },
  'espresso-tonic': {
    drawingAlt: 'Illustration of an espresso tonic in a tall glass, espresso floating over clear sparkling tonic water and ice.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated espresso tonic ratio diagram with labeled layers, top to bottom: espresso, tonic water, with ice in the tonic water.',
    },
  },
  'flat-white': {
    drawingAlt: 'Illustration of a flat white in a green cup on a saucer, with latte art in smooth microfoam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated flat white ratio diagram with labeled layers, top to bottom: microfoam, steamed milk, espresso.',
    },
  },
  'hojicha-latte': {
    drawingAlt: 'Illustration of a hojicha latte in a brown ceramic mug, light brown tea with swirled milk foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated hojicha latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, hojicha.',
    },
  },
  'hot-chocolate': {
    drawingAlt: 'Illustration of hot chocolate in a ribbed pink mug, topped with whipped cream and a dusting of cocoa.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated hot chocolate ratio diagram with labeled layers, top to bottom: steamed milk, chocolate.',
    },
  },
  'iced-coffee': {
    drawingAlt: 'Illustration of iced coffee in a tall glass, dark coffee with ice cubes.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a glass of brewed coffee with ice cubes throughout.',
    },
  },
  'iced-latte': {
    drawingAlt: 'Illustration of an iced latte in a tall glass, espresso swirling into milk over ice.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated iced latte ratio diagram with labeled layers, top to bottom: cold milk with ice, espresso.',
    },
  },
  'iced-matcha-latte': {
    drawingAlt: 'Illustration of an iced matcha latte in a tall glass, green matcha blending into milk over ice.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated iced matcha latte ratio diagram with labeled layers, top to bottom: cold milk with ice cubes, matcha.',
    },
  },
  'iced-oat-latte': {
    drawingAlt: 'Illustration of an iced oat latte in a tall glass, espresso swirling into oat milk over ice.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated iced oat latte ratio diagram with labeled layers, top to bottom: cold oat milk with ice, espresso.',
    },
  },
  'iced-tea': {
    drawingAlt: 'Illustration of iced tea in a tall glass, amber tea with ice cubes.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a glass of brewed tea with ice cubes throughout.',
    },
  },
  'latte': {
    drawingAlt: 'Illustration of a latte in a wide speckled cup, with latte art in the milk foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, espresso.',
    },
  },
  'latte-macchiato': {
    drawingAlt: 'Illustration of a latte macchiato in a tall glass mug, with layers of milk, espresso and white foam on top.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated latte macchiato ratio diagram with labeled layers, top to bottom: milk foam, espresso, steamed milk.',
    },
  },
  'lavender-steamer': {
    drawingAlt: 'Illustration of a lavender steamer in a cream-colored mug, steamed milk topped with lavender buds.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated lavender steamer ratio diagram with labeled layers, top to bottom: steamed milk, lavender syrup.',
    },
  },
  'london-fog': {
    drawingAlt: 'Illustration of a London Fog in a wide blue cup, creamy light brown tea with a little foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated London Fog ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, Earl Grey tea with vanilla syrup.',
    },
  },
  'macchiato': {
    drawingAlt: 'Illustration of a macchiato in a small white cup, espresso marked with a spot of white milk foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated macchiato ratio diagram with labeled layers, top to bottom: milk foam, espresso.',
    },
  },
  'masala-chai': {
    drawingAlt: 'Illustration of masala chai in a small ribbed glass, light brown spiced milk tea.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated masala chai ratio diagram with labeled layers, top to bottom: milk, brewed black tea, spice blend.',
    },
  },
  'matcha-latte': {
    drawingAlt: 'Illustration of a matcha latte in a glass mug, bright green with light foam and a dusting of matcha.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated matcha latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, matcha.',
    },
  },
  'mazagran': {
    drawingAlt: 'Illustration of a mazagran in a stemmed glass, dark coffee over ice with a slice of lemon on the rim.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated mazagran ratio diagram with labeled layers, top to bottom: lemon juice, coffee with ice.',
    },
  },
  'milk-tea': {
    drawingAlt: 'Illustration of milk tea in a glass cup on a glass saucer, light brown tea with milk.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated milk tea ratio diagram with labeled layers, top to bottom: milk, black tea.',
    },
  },
  'mocha': {
    drawingAlt: 'Illustration of a mocha in a gray-blue mug, topped with whipped cream, a chocolate drizzle and chocolate shavings.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated mocha ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, chocolate, espresso.',
    },
  },
  'nitro-cold-brew': {
    drawingAlt: 'Illustration of nitro cold brew in a tall glass, dark coffee cascading under a thick layer of tan foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated nitro cold brew ratio diagram with labeled layers, top to bottom: nitrogen foam, nitro cold brew.',
    },
  },
  'oat-latte': {
    drawingAlt: 'Illustration of an oat latte in a speckled stoneware mug, light brown with a thin layer of foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated oat latte ratio diagram with labeled layers, top to bottom: oat milk foam, steamed oat milk, espresso.',
    },
  },
  'pistachio-latte': {
    drawingAlt: 'Illustration of a pistachio latte in a green mug, topped with foam and chopped pistachios.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated pistachio latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, espresso, pistachio syrup.',
    },
  },
  'pour-over': {
    drawingAlt: 'Illustration of pour over coffee in a speckled ceramic mug, dark black coffee.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated diagram of a cup filled with brewed coffee.',
    },
  },
  'protein-coffee': {
    drawingAlt: 'Illustration of protein coffee in a tall glass, dark iced coffee under a thick layer of protein cold foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated protein coffee ratio diagram with labeled layers, top to bottom: protein cold foam, cold brew coffee with ice.',
    },
  },
  'red-eye': {
    drawingAlt: 'Illustration of a red eye in a glass mug, dark coffee with a thin ring of crema.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated red eye ratio diagram with labeled layers, top to bottom: espresso, drip coffee.',
    },
  },
  'ristretto': {
    drawingAlt: 'Illustration of a ristretto in a small blue cup on a saucer, a short shot with golden crema.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated ristretto ratio diagram with labeled layers, top to bottom: crema, ristretto.',
    },
  },
  'rooibos-latte': {
    drawingAlt: 'Illustration of a rooibos latte in a ribbed coral mug, with light foam and a dusting of spice.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated rooibos latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, rooibos.',
    },
  },
  'spanish-latte': {
    drawingAlt: 'Illustration of a Spanish latte in a glass mug, creamy light brown coffee with a thin layer of foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated Spanish latte ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, espresso, sweetened condensed milk.',
    },
  },
  'steamer': {
    drawingAlt: 'Illustration of a steamer in a glass mug, steamed milk with a layer of foam.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated steamer ratio diagram with labeled layers, top to bottom: milk foam, steamed milk, flavored syrup.',
    },
  },
  'thai-iced-tea': {
    drawingAlt: 'Illustration of Thai iced tea in a tall glass with a straw, bright orange tea with milk swirling over ice.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated Thai iced tea ratio diagram with labeled layers, top to bottom: evaporated milk, Thai tea with ice.',
    },
  },
  'turkish-coffee': {
    drawingAlt: 'Illustration of Turkish coffee in a small patterned cup on a matching saucer, dark coffee with a thin foam.',
  },
  'turmeric-latte': {
    drawingAlt: 'Illustration of a turmeric latte in a speckled stoneware mug, golden yellow with a dusting of spice.',
  },
  'ube-latte': {
    drawingAlt: 'Illustration of an ube latte in a glass, purple ube and milk topped with light foam.',
  },
  'vanilla-latte': {
    drawingAlt: 'Illustration of a vanilla latte in a cream-colored mug, with a heart in the milk foam.',
  },
  'vietnamese-egg-coffee': {
    drawingAlt: 'Illustration of Vietnamese egg coffee in a small glass, with golden whipped egg cream over dark coffee.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated Vietnamese egg coffee ratio diagram with labeled layers, top to bottom: whipped egg cream, strong coffee.',
    },
  },
  'vietnamese-iced-coffee': {
    drawingAlt: 'Illustration of Vietnamese iced coffee in a tall glass, creamy brown coffee with ice cubes.',
    ratio: {
      status: 'approved',
      alt: 'Illustrated Vietnamese iced coffee ratio diagram with labeled layers, top to bottom: strong Vietnamese coffee with ice, sweetened condensed milk.',
    },
  },
  'yerba-mate': {
    drawingAlt: 'Illustration of yerba mate in a clear glass teacup, olive green brewed tea.',
  },
}

// Vercel sets VERCEL_ENV at build time. For a local build, set SHOW_CANDIDATE_VISUALS=1.
const showCandidates =
  process.env.VERCEL_ENV === 'preview' || process.env.SHOW_CANDIDATE_VISUALS === '1'

export interface DrinkImage {
  src: string
  alt?: string        // undefined when the drink has no alt text of its own
  canonical: boolean  // true for Visual Standard artwork, false for the existing image
  drawing?: boolean   // true for a card drawing, which needs DrinkDrawingFrame
}

const existsInPublic = (src: string) =>
  fs.existsSync(path.join(process.cwd(), 'public', src))

function resolveCanonical(image: CanonicalImage | undefined, src: string): DrinkImage | null {
  if (!image) return null
  if (image.status !== 'approved' && !showCandidates) return null
  return existsInPublic(src) ? { src, alt: image.alt, canonical: true } : null
}

// Comparison-only names for a drink that has its own guide: they share its ratio diagram and drawing.
const SAME_DRINK_AS: Record<string, string> = {
  'espresso-macchiato': 'macchiato',
}

/** Finished-drink image: the real photo (hero_image) if the file exists, else the drawing, else the generated WebP, else null. */
export function getDrinkPhoto(
  slug: string,
  drink?: { hero_image?: string; hero_alt?: string } | null
): DrinkImage | null {
  if (drink?.hero_image && existsInPublic(drink.hero_image)) {
    return { src: drink.hero_image, alt: drink.hero_alt, canonical: false }
  }
  const drawing = getDrinkDrawing(slug)
  if (drawing) {
    return { src: drawing, alt: DRINK_VISUALS[SAME_DRINK_AS[slug] ?? slug]?.drawingAlt, canonical: true, drawing: true }
  }
  return resolveCanonical(DRINK_VISUALS[slug]?.photo, `/images/drinks/${slug}.webp`)
}

/** Ratio diagram: canonical WebP, else the existing SVG, else null. */
export function getRatioDiagram(
  slug: string,
  drink?: { ratio_image?: string; ratio_alt?: string } | null
): DrinkImage | null {
  const ratioSlug = SAME_DRINK_AS[slug] ?? slug
  const canonical = resolveCanonical(DRINK_VISUALS[ratioSlug]?.ratio, `/images/ratios/${ratioSlug}-ratio-diagram.webp`)
  if (canonical) return canonical
  const svg = `/images/ratios/${slug}-ratio-diagram.svg`
  const src = drink?.ratio_image ?? (existsInPublic(svg) ? svg : null)
  return src ? { src, alt: drink?.ratio_alt, canonical: false } : null
}

/** The drink's drawing, or null while there is no file for it in public/images/cards. */
export function getDrinkDrawing(slug: string): string | null {
  const src = `/images/cards/${SAME_DRINK_AS[slug] ?? slug}.webp`
  return existsInPublic(src) ? src : null
}
