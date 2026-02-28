import Link from 'next/link'

export default function SiteHeader() {
  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">☕</span>
            <span className="text-xl font-bold text-espresso">JavaHatch</span>
          </Link>

          <div className="flex items-center space-x-8">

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

            {/* Browse Drinks dropdown */}
            <div className="relative group">
              <button className="text-stone-700 hover:text-roasted-gold transition font-medium flex items-center gap-1">
                Browse Drinks
                <svg className="w-3.5 h-3.5 mt-0.5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-150 absolute top-full left-0 mt-2 w-56 bg-white border border-stone-200 rounded-xl shadow-lg overflow-hidden">

                {/* Drinks by Level */}
                <div className="px-4 pt-3 pb-1">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Drinks by Level</p>
                </div>
                <Link href="/cafe-journey#seeker" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>🌱</span> Seeker
                </Link>
                <Link href="/cafe-journey#navigator" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>🧭</span> Navigator
                </Link>
                <Link href="/cafe-journey#adventurer" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>🚀</span> Adventurer
                </Link>
                <Link href="/cafe-journey" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>☕</span> All Drinks
                </Link>

                {/* Divider */}
                <div className="mx-4 my-2 border-t border-stone-100" />

                {/* Understand Your Drink */}
                <div className="px-4 pt-1 pb-1">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Understand Your Drink</p>
                </div>
                <Link href="/compare" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>⚖️</span> Compare Drinks
                </Link>
                <Link href="/make-it-yours/sweetness" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>🍯</span> Sweetness Guide
                </Link>
                <Link href="/make-it-yours/milk" className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 transition text-sm text-stone-700 hover:text-roasted-gold">
                  <span>🥛</span> Milk Options
                </Link>
                <div className="flex items-center gap-2 px-4 py-2 text-sm text-stone-400 cursor-not-allowed pb-3">
                  <span>✨</span> Finishing Touches <span className="text-xs ml-1">(soon)</span>
                </div>

              </div>
            </div>

            {/* Discovery */}
            <Link
              href="/discovery"
              className="text-stone-700 hover:text-roasted-gold transition font-medium group relative"
              title="Show me interesting café drinks"
            >
              Discovery
              <span className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-espresso text-white text-xs rounded whitespace-nowrap">
                Show me interesting café drinks
              </span>
            </Link>

          </div>
        </div>
      </nav>
    </header>
  )
}
