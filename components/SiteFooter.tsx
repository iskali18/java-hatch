import Link from 'next/link'

const footerNav = [
  {
    heading: 'Start Here',
    links: [
      { label: 'Seeker',     href: '/cafe-journey#seeker' },
      { label: 'Navigator',  href: '/cafe-journey#navigator' },
      { label: 'Adventurer', href: '/cafe-journey#adventurer' },
      { label: 'Your Café Journey',    href: '/cafe-journey' },
    ],
  },
  {
    heading: 'Compare Drinks',
    links: [
      { label: 'Flat White vs. Latte',      href: '/compare/flat-white-vs-latte' },
      { label: 'Cortado vs. Macchiato',      href: '/compare/cortado-vs-macchiato' },
      { label: 'Iced Coffee vs. Cold Brew',  href: '/compare/iced-coffee-vs-cold-brew' },
      { label: 'All Comparisons',            href: '/compare' },
    ],
  },
  {
    heading: 'Drink Types',
    links: [
      { label: 'Coffee',       href: '/cafe-journey?base=coffee' },
      { label: 'Tea',          href: '/cafe-journey?base=tea' },
      { label: 'Milk & Other', href: '/cafe-journey?base=milk' },
      { label: 'All Drinks',   href: '/cafe-journey' },
    ],
  },
  {
    heading: 'About JavaHatch',
    links: [
      { label: 'Our Mission',      href: '/mission' },
      { label: 'Privacy Policy',   href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
]

export default function SiteFooter() {
  return (
    <footer className="bg-stone-100 border-t border-stone-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Tagline */}
        <p className="text-sm text-stone-500 text-center mb-10">
          JavaHatch helps you understand café drinks so you can order with confidence.
        </p>

        {/* Nav columns */}
        <nav aria-label="Footer navigation">
          <ul className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {footerNav.map((col) => (
              <li key={col.heading}>
                <p className="text-sm font-semibold text-espresso mb-3 tracking-wide">
                  {col.heading}
                </p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-stone-500 hover:text-espresso transition-colors duration-150"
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

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-stone-200 text-center text-xs text-stone-400">
          © {new Date().getFullYear()} JavaHatch. Coffee education for everyone.
        </div>

      </div>
    </footer>
  )
}
