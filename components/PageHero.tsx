import Image from 'next/image'
import type { ReactNode } from 'react'

// PageHero — two variants driven by the `variant` prop.
//
// Home variant:   h-[500px], light overlay (bg-espresso/10), drop-shadow text,
//                 accepts children for CTA buttons inside the hero.
// Interior variant: h-[340px], dark solid overlay (bg-espresso/55), no buttons.
//
// Usage — home:
//   <PageHero
//     variant="home"
//     src="/images/hero-banner.jpg"
//     alt="Cafe drinks arranged on a table"
//     title="JavaHatch"
//     subtitle="Learn about coffee, lattes, tea, and how to order at any cafe."
//   >
//     <Link href="/start-here" className="bg-roasted-gold ...">Start Here</Link>
//     <Link href="/cafe-journey" className="bg-white ...">Browse Drinks</Link>
//   </PageHero>
//
// Usage — interior (no children needed):
//   <PageHero
//     src="/images/discover-hero.jpg"
//     alt="A variety of cafe drinks from around the world"
//     title="Discover"
//     subtitle="New drinks, global cafe traditions, and rising trends."
//   />

interface PageHeroProps {
  variant?: 'home' | 'interior'
  src: string
  alt: string
  title: string
  subtitle: string
  credit?: string
  children?: ReactNode
}

export default function PageHero({
  variant = 'interior',
  src,
  alt,
  title,
  subtitle,
  credit,
  children,
}: PageHeroProps) {
  if (variant === 'home') {
    return (
      <section className="relative h-[500px] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-10 h-full flex items-center justify-center bg-espresso/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              {title}
            </h1>
            <p className="text-xl text-white mb-8 max-w-2xl mx-auto font-medium drop-shadow-[0_1px_5px_rgba(0,0,0,0.6)]">
              {subtitle}
            </p>
            {children && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {children}
              </div>
            )}
          </div>
        </div>
      {credit && (
        <p className="absolute bottom-3 right-4 z-10 text-xs text-white/50">
          {credit}
        </p>
      )}
      </section>
    )
  }

  // Interior variant (default)
  return (
    <section className="relative h-[340px] overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute -top-16 inset-x-0 h-[140%] bg-gradient-to-b from-espresso/55 via-espresso/25 to-transparent pointer-events-none" />
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            {title}
          </h1>
          <p className="text-lg text-stone-200 max-w-xl mx-auto">
            {subtitle}
          </p>
        </div>
      </div>
    {credit && (
        <p className="absolute bottom-3 right-4 z-10 text-xs text-white/50">
          {credit}
        </p>
      )}
    </section>
  )
}
