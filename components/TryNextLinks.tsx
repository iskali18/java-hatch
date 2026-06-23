import Link from 'next/link'

interface TryNextLinksProps {
  drinks: Array<{
    slug: string
    title: string
  }>
  subtitle?: string
}

export default function TryNextLinks({ drinks, subtitle }: TryNextLinksProps) {
  if (!drinks || drinks.length === 0) return null
  
  return (
    <div className="bg-cream rounded-xl p-6 border border-roasted-gold/30">
      <h3 className="font-semibold text-espresso mb-2">Try Next</h3>
      {subtitle && (
        <p className="text-sm text-stone-600 mb-4">{subtitle}</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {drinks.map((drink) => (
          <Link
            key={drink.slug}
            href={`/drinks/${drink.slug}`}
            className="flex items-center gap-2 p-3 bg-white rounded-lg border border-stone-200 hover:border-roasted-gold hover:shadow-md transition"
          >
            <span className="text-2xl">→</span>
            <span className="font-medium text-stone-900">{drink.title}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
