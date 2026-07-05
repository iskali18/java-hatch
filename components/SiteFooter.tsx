import Link from 'next/link'

const footerNav = [
  {
    heading: 'Compare',
    links: [
      { label: 'Latte vs Cappuccino',      href: '/compare/latte-vs-cappuccino' },
      { label: 'Spanish Latte vs Latte',   href: '/compare/spanish-latte-vs-latte' },
      { label: 'Cold Brew vs Iced Coffee', href: '/compare/cold-brew-vs-iced-coffee' },
      { label: 'All comparisons',          href: '/compare' },
    ],
  },
  {
    heading: 'Learn',
    links: [
      { label: 'Seeker',      href: '/cafe-journey#seeker' },
      { label: 'Navigator',   href: '/cafe-journey#navigator' },
      { label: 'Adventurer',  href: '/cafe-journey#adventurer' },
      { label: 'All drinks',  href: '/cafe-journey' },
    ],
  },
  {
    heading: 'Drink Types',
    links: [
      { label: 'Coffee',       href: '/cafe-journey?base=coffee' },
      { label: 'Tea',          href: '/cafe-journey?base=tea' },
      { label: 'Milk & other', href: '/cafe-journey?base=milk' },
      { label: 'Caffeine',     href: '/caffeine' },
    ],
  },
  {
    heading: 'JavaHatch',
    links: [
      { label: 'About',   href: '/about' },
      { label: 'Privacy', href: '/privacy-policy' },
      { label: 'Terms',   href: '/terms' },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="bg-white py-10 border-t border-stone-200 mt-16">

      {/* Nav columns */}
      <nav aria-label="Footer navigation">
        <ul className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {footerNav.map((col) => (
            <li key={col.heading}>
              <p className="font-display font-semibold text-espresso mb-3">{col.heading}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-stone-500 hover:text-roasted-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      {/* Copyright */}
      <div className="text-center text-sm text-stone-500 mt-8">
        <p>© {new Date().getFullYear()} JavaHatch. Know your café menu.</p>
      </div>

    </footer>
  )
}
