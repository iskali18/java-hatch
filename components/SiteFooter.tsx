import Link from 'next/link'
import Image from 'next/image'

const footerNav = [
  {
    heading: 'Start Here',
    links: [
      { label: 'Seeker',            href: '/cafe-journey#seeker' },
      { label: 'Navigator',         href: '/cafe-journey#navigator' },
      { label: 'Adventurer',        href: '/cafe-journey#adventurer' },
      { label: 'Your Café Journey', href: '/cafe-journey' },
    ],
  },
  {
    heading: 'Compare Drinks',
    links: [
      { label: 'Flat White vs Latte',      href: '/compare/flat-white-vs-latte' },
      { label: 'Cortado vs Flat White',    href: '/compare/cortado-vs-flat-white' },
      { label: 'Cold Brew vs Iced Coffee', href: '/compare/cold-brew-vs-iced-coffee' },
      { label: 'All Comparisons',          href: '/compare' },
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
    <footer className="bg-cream py-16 border-t border-stone-200 mt-20">

      {/* Brand block */}
      <div className="text-center mb-12">
        <Link href="/">
          <Image
            src="/images/javahatch-logo.svg"
            alt="JavaHatch logo"
            width={150}
            height={150}
            className="mx-auto mb-4"
          />
        </Link>
        <h3 className="text-xl font-semibold text-espresso">JavaHatch</h3>
        <p className="text-stone-600 mt-2">Decode the Café Menu</p>
      </div>

      {/* Nav columns */}
      <nav aria-label="Footer navigation">
        <ul className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {footerNav.map((col) => (
            <li key={col.heading}>
              <p className="font-semibold text-espresso mb-3">{col.heading}</p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-stone-500 hover:text-espresso transition-colors duration-150"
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
      <div className="text-center text-sm text-stone-500 mt-12">
        © {new Date().getFullYear()} JavaHatch. Coffee education for everyone.
      </div>

    </footer>
  )
}
