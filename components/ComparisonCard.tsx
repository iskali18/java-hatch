import Link from 'next/link'
import Image from 'next/image'

interface ComparisonCardProps {
  slugA: string
  slugB: string
  labelA: string
  labelB: string
  teaser: string
  href: string
}

export default function ComparisonCard({
  slugA,
  slugB,
  labelA,
  labelB,
  teaser,
  href,
}: ComparisonCardProps) {
  return (
    <Link
      href={href}
      className="group bg-white border border-stone-200 rounded-xl p-6 hover:border-roasted-gold hover:shadow-lg transition flex flex-col"
    >
      {/* Side-by-side SVG diagrams */}
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="flex flex-col items-center gap-1">
          <div className="w-14 h-20">
            <Image
              src={`/images/ratios/${slugA}.svg`}
              alt={`${labelA} ratio diagram`}
              width={56}
              height={80}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-xs text-stone-400 font-medium">{labelA}</span>
        </div>

        <span className="text-stone-300 font-semibold text-sm shrink-0">vs</span>

        <div className="flex flex-col items-center gap-1">
          <div className="w-14 h-20">
            <Image
              src={`/images/ratios/${slugB}.svg`}
              alt={`${labelB} ratio diagram`}
              width={56}
              height={80}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="text-xs text-stone-400 font-medium">{labelB}</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-espresso mb-2 group-hover:text-roasted-gold transition">
        {labelA} vs {labelB}
      </h3>

      {/* Teaser */}
      <p className="text-sm text-stone-500 leading-relaxed flex-1 mb-4">
        {teaser}
      </p>

      {/* CTA */}
      <span className="text-sm font-semibold text-roasted-gold group-hover:text-espresso transition">
        View Comparison →
      </span>
    </Link>
  )
}
