'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [browseOpen, setBrowseOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [mobileCompareOpen, setMobileCompareOpen] = useState(false)
  const browseRef = useRef<HTMLDivElement>(null)
  const compareRef = useRef<HTMLDivElement>(null)

  // Close Compare dropdown on outside click or Escape
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (browseRef.current && !browseRef.current.contains(e.target as Node)) {
        setBrowseOpen(false)
      }
      if (compareRef.current && !compareRef.current.contains(e.target as Node)) {
        setCompareOpen(false)
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setBrowseOpen(false)
        setCompareOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const startHereLinks = [
    { href: '/compare/latte-vs-cappuccino', label: 'Latte vs Cappuccino' },
    { href: '/compare/cold-brew-vs-iced-coffee', label: 'Cold Brew vs Iced Coffee' },
    { href: '/compare/americano-vs-drip-coffee', label: 'Americano vs Drip Coffee' },
  ]

  const jumpLinks = [
    { href: '/compare#coffee-drinks', label: 'Coffee Drinks' },
    { href: '/compare#brewing-methods', label: 'Brewing Methods' },
    { href: '/compare#iced-cold-drinks', label: 'Iced & Cold Drinks' },
    { href: '/compare#tea-drinks', label: 'Tea Drinks' },
    { href: '/compare#coffee-vs-tea', label: 'Coffee vs Tea' },
  ]

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 shrink-0" onClick={() => setMobileOpen(false)}>
            <Image
              src="/images/favicon/favicon.svg"
              alt="JavaHatch logo"
              width={36}
              height={36}
              className="w-9 h-9"
            />
            <span className="text-xl font-bold text-espresso">JavaHatch</span>
          </Link>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">

            {/* Start Here */}
            <Link
              href="/start-here"
              className="text-stone-700 hover:text-roasted-gold transition font-medium group relative"
              title="Learn the café basics before you order"
            >
              Start Here
              <span className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-espresso text-white text-xs rounded whitespace-nowrap">
                Learn the café basics before you order
              </span>
            </Link>

            {/* Browse Drinks dropdown — click */}
            <div className="relative" ref={browseRef}>
              <button
                onClick={() => setBrowseOpen(!browseOpen)}
                aria-haspopup="true"
                aria-expanded={browseOpen}
                aria-controls="browse-dropdown"
                className={`font-medium flex items-center gap-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-roasted-gold focus-visible:ring-offset-2 rounded ${
                  browseOpen ? 'text-roasted-gold' : 'text-stone-700 hover:text-roasted-gold'
                }`}
              >
                Browse Drinks
                <svg
                  className={`w-3.5 h-3.5 mt-0.5 opacity-60 transition-transform duration-200 ${browseOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {browseOpen && (
                <div
                  id="browse-dropdown"
                  role="menu"
                  className="absolute top-full left-0 mt-2 w-60 bg-white border border-stone-200 rounded-xl shadow-lg max-h-[80vh] overflow-y-auto"
                >
                  <div className="px-4 pt-3 pb-1">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Drinks by Level</p>
                  </div>
                  <Link href="/cafe-journey#seeker" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🌱</span> Seeker
                  </Link>
                  <Link href="/cafe-journey#navigator" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🧭</span> Navigator
                  </Link>
                  <Link href="/cafe-journey#adventurer" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🚀</span> Adventurer
                  </Link>
                  <Link href="/cafe-journey" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm font-semibold text-espresso hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>☕</span> All Drinks
                  </Link>

                  <div className="mx-4 my-2 border-t border-stone-100" />

                  <div className="px-4 pt-1 pb-1">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Customize Your Order</p>
                  </div>
                  <Link href="/make-it-yours" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm font-semibold text-espresso hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🎛️</span> All Customizations
                  </Link>
                  <Link href="/make-it-yours/milk" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🥛</span> Milk Options
                  </Link>
                  <Link href="/make-it-yours/sweetness" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🍯</span> Sweetness
                  </Link>
                  <Link href="/make-it-yours/flavor-add-ons" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>🌿</span> Flavor Add-Ons
                  </Link>
                  <Link href="/make-it-yours/finishing-touches" role="menuitem" onClick={() => setBrowseOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold pb-3 focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold">
                    <span>✨</span> Finishing Touches
                  </Link>
                </div>
              )}
            </div>

            {/* Compare dropdown — click */}
            <div className="relative" ref={compareRef}>
              <button
                onClick={() => setCompareOpen(!compareOpen)}
                aria-haspopup="true"
                aria-expanded={compareOpen}
                aria-controls="compare-dropdown"
                className={`font-medium flex items-center gap-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-roasted-gold focus-visible:ring-offset-2 rounded ${
                  compareOpen ? 'text-roasted-gold' : 'text-stone-700 hover:text-roasted-gold'
                }`}
              >
                Compare
                <svg
                  className={`w-3.5 h-3.5 mt-0.5 opacity-60 transition-transform duration-200 ${compareOpen ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {compareOpen && (
                <div
                  id="compare-dropdown"
                  role="menu"
                  className="absolute top-full left-0 mt-2 w-72 bg-white border border-stone-200 rounded-xl shadow-lg max-h-[80vh] overflow-y-auto"
                >
                  {/* Start Here */}
                  <div className="px-4 pt-3 pb-1">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Start Here</p>
                  </div>
                  {startHereLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={() => setCompareOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold"
                    >
                      {link.label}
                    </Link>
                  ))}

                  <div className="mx-4 my-2 border-t border-stone-100" />

                  {/* Jump to section */}
                  <div className="px-4 pt-1 pb-1">
                    <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Browse by Category</p>
                  </div>
                  {jumpLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      role="menuitem"
                      onClick={() => setCompareOpen(false)}
                      className="flex items-center justify-between px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold"
                    >
                      {link.label}
                      <span className="text-stone-300 text-xs">↓</span>
                    </Link>
                  ))}

                  <div className="mx-4 my-2 border-t border-stone-100" />

                  {/* All comparisons */}
                  <Link
                    href="/compare"
                    role="menuitem"
                    onClick={() => setCompareOpen(false)}
                    className="flex items-center justify-between px-4 py-3 hover:bg-stone-50 transition text-sm font-semibold text-espresso hover:text-roasted-gold focus:outline-none focus-visible:bg-stone-50 focus-visible:text-roasted-gold"
                  >
                    <span className="flex items-center gap-2"><span>⚖️</span> All Comparisons</span>
                    <span className="text-stone-400">→</span>
                  </Link>

                </div>
              )}
            </div>

            {/* Discover */}
            <Link
              href="/discovery"
              className="text-stone-700 hover:text-roasted-gold transition font-medium group relative"
              title="Explore emerging café drinks"
            >
              Discover
              <span className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-espresso text-white text-xs rounded whitespace-nowrap">
                Explore emerging café drinks
              </span>
            </Link>

          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-stone-700 hover:text-roasted-gold hover:bg-stone-50 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-roasted-gold"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white">
          <div className="px-4 py-4 space-y-1">

            <Link href="/start-here" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition font-medium">
              <span>🗺️</span> Start Here
            </Link>

            <div className="pt-2 pb-1 px-3">
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Drinks by Level</p>
            </div>
            <Link href="/cafe-journey#seeker" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>🌱</span> Seeker
            </Link>
            <Link href="/cafe-journey#navigator" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>🧭</span> Navigator
            </Link>
            <Link href="/cafe-journey#adventurer" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>🚀</span> Adventurer
            </Link>
            <Link href="/cafe-journey" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-espresso hover:bg-stone-50 hover:text-roasted-gold transition text-sm font-semibold">
              <span>☕</span> All Drinks
            </Link>

            <div className="mx-3 my-2 border-t border-stone-100" />

            <div className="pt-1 pb-1 px-3">
              <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Customize Your Order</p>
            </div>
            <Link href="/make-it-yours" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-espresso hover:bg-stone-50 hover:text-roasted-gold transition text-sm font-semibold">
              <span>🎛️</span> All Customizations
            </Link>
            <Link href="/make-it-yours/milk" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>🥛</span> Milk Options
            </Link>
            <Link href="/make-it-yours/sweetness" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>🍯</span> Sweetness
            </Link>
            <Link href="/make-it-yours/flavor-add-ons" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>🌿</span> Flavor Add-Ons
            </Link>
            <Link href="/make-it-yours/finishing-touches" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
              <span>✨</span> Finishing Touches
            </Link>

            <div className="mx-3 my-2 border-t border-stone-100" />

            {/* Compare accordion */}
            <button
              onClick={() => setMobileCompareOpen(!mobileCompareOpen)}
              aria-expanded={mobileCompareOpen}
              className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition font-medium"
            >
              <span className="flex items-center gap-3"><span>⚖️</span> Compare</span>
              <svg
                className={`w-4 h-4 opacity-50 transition-transform duration-200 ${mobileCompareOpen ? 'rotate-180' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {mobileCompareOpen && (
              <div className="ml-4 space-y-1">
                <div className="px-3 pt-1 pb-0.5">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Start Here</p>
                </div>
                {startHereLinks.map((link) => (
                  <Link key={link.href} href={link.href}
                    onClick={() => { setMobileOpen(false); setMobileCompareOpen(false) }}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
                    {link.label}
                  </Link>
                ))}
                <div className="px-3 pt-2 pb-0.5">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Browse by Category</p>
                </div>
                {jumpLinks.map((link) => (
                  <Link key={link.href} href={link.href}
                    onClick={() => { setMobileOpen(false); setMobileCompareOpen(false) }}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition text-sm">
                    {link.label}
                  </Link>
                ))}
                <Link href="/compare"
                  onClick={() => { setMobileOpen(false); setMobileCompareOpen(false) }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-espresso hover:bg-stone-50 hover:text-roasted-gold transition text-sm font-semibold">
                  All Comparisons →
                </Link>
              </div>
            )}

            <div className="mx-3 my-2 border-t border-stone-100" />

            <Link href="/discovery" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-stone-700 hover:bg-stone-50 hover:text-roasted-gold transition font-medium">
              <span>🌍</span> Discover
            </Link>

          </div>
        </div>
      )}
    </header>
  )
}
