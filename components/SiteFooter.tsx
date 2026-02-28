import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="bg-stone-100 border-t border-stone-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">☕</span>
              <span className="text-lg font-bold text-espresso">JavaHatch</span>
            </div>
            <p className="text-stone-600 text-sm">
              Coffee doesn't have to be confusing.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-espresso mb-3">Get Started</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/start-here" className="text-stone-600 hover:text-roasted-gold">
                  Start Here
                </Link>
              </li>
              <li>
                <Link href="/cafe-journey" className="text-stone-600 hover:text-roasted-gold">
                  Browse Drinks
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-espresso mb-3">Customize</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/make-it-yours/sweetness" className="text-stone-600 hover:text-roasted-gold">
                  Sweetness
                </Link>
              </li>
              <li>
                <Link href="/make-it-yours/milk" className="text-stone-600 hover:text-roasted-gold">
                  Milk Options
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-espresso mb-3">More</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/discovery" className="text-stone-600 hover:text-roasted-gold">
                  Discovery
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-stone-600 hover:text-roasted-gold">
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-stone-200 text-center text-stone-500 text-sm">
          © 2025 JavaHatch. Coffee education for everyone.
        </div>
      </div>
    </footer>
  )
}
