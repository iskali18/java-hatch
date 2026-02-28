import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Start Here: How to Order at a Café — JavaHatch',
  description:
    'New to café drinks? Learn the difference between espresso and drip coffee, how café menus work, and simple ordering scripts to order with confidence.',
}

const seekerDrinks = [
  {
    slug: 'latte',
    name: 'Latte',
    emoji: '☕',
    why: 'Mostly steamed milk with a mild espresso base. Very smooth, very forgiving. The safest first order.',
  },
  {
    slug: 'mocha',
    name: 'Mocha',
    emoji: '🍫',
    why: 'Espresso with chocolate and steamed milk. Tastes like a hot chocolate with a gentle caffeine kick.',
  },
  {
    slug: 'iced-coffee',
    name: 'Iced Coffee',
    emoji: '🧊',
    why: 'Simple, cold, and easy to customize with a splash of syrup or your preferred milk.',
  },
  {
    slug: 'chai-latte',
    name: 'Chai Latte',
    emoji: '🫖',
    why: 'A spiced tea drink with no coffee at all. Warm, aromatic, and comforting.',
  },
]

const levels = [
  {
    emoji: '🌱',
    name: 'Seeker',
    color: 'text-seeker',
    border: 'border-seeker',
    desc: 'Approachable, forgiving drinks. The best place to start.',
  },
  {
    emoji: '🧭',
    name: 'Navigator',
    color: 'text-navigator',
    border: 'border-navigator',
    desc: 'Building confidence with more varied flavors and preparations.',
  },
  {
    emoji: '🚀',
    name: 'Adventurer',
    color: 'text-adventurer',
    border: 'border-adventurer',
    desc: 'Bold, distinctive, or unusual drinks for the curious.',
  },
]

export default function StartHerePage() {
  return (
    <div>

      {/* ── 1. HERO ── */}
      <section className="relative h-[340px] overflow-hidden">
        <Image
          src="/images/start-here-hero.jpg"
          alt="A brightly lit, modern café with drinks on the counter"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/55" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Start Here
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              New to café drinks? You're in the right place.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* ── 2. INTRO CALLOUT ── */}
        <div className="bg-cream/60 border border-roasted-gold/40 rounded-xl px-7 py-6 mb-14 text-center">
          <p className="text-stone-600 italic text-xl leading-relaxed">
            "I don't know what anything on the menu means."
          </p>
          <p className="text-stone-500 text-base mt-3">
            That's exactly why this page exists. By the end, you'll know enough to order anything — and customize it to your taste.
          </p>
        </div>

        {/* ── 3. ESPRESSO VS REGULAR COFFEE ── */}
        <section className="mb-14" id="espresso-vs-drip">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            What Is the Difference Between Espresso and Regular Coffee?
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-stone-600 leading-relaxed mb-6 text-base">
            Almost everything on a café menu is built from one of two things: drip coffee or espresso. Understanding the difference makes the rest of the menu click into place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <div className="text-2xl mb-2">☕</div>
              <h3 className="font-bold text-espresso mb-2 text-lg">Drip / Filter Coffee</h3>
              <p className="text-base text-stone-600 leading-relaxed">
                The classic cup of coffee. Hot water passes slowly through ground coffee beans, producing a smooth, familiar drink. Usually served in a larger mug — this is what most home coffee makers produce.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-bold text-espresso mb-2 text-lg">Espresso</h3>
              <p className="text-base text-stone-600 leading-relaxed">
                A small, concentrated shot of coffee made by forcing hot water through finely ground beans under pressure. Strong on its own, but the base of most named café drinks — lattes, cappuccinos, mochas, and more.
              </p>
            </div>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-xl px-6 py-5">
            <p className="text-base font-semibold text-espresso mb-3">Why it matters for ordering:</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base text-stone-600">
                <span className="text-roasted-gold mt-0.5 shrink-0">→</span>
                Most named café drinks (Latte, Mocha, Cappuccino, Flat White) are just espresso shots mixed with steamed milk in different ratios.
              </li>
              <li className="flex items-start gap-2 text-base text-stone-600">
                <span className="text-roasted-gold mt-0.5 shrink-0">→</span>
                If a drink sounds fancy, it's usually 1–2 espresso shots combined with steamed milk, syrup, or both.
              </li>
              <li className="flex items-start gap-2 text-base text-stone-600">
                <span className="text-roasted-gold mt-0.5 shrink-0">→</span>
                Drip coffee and Americanos are for when you want a classic, less milky black coffee.
              </li>
            </ul>
          </div>
        </section>

        {/* ── 4. HOW CAFÉ MENUS WORK ── */}
        <section className="mb-14" id="how-menus-work">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            How Do Café Menus Work?
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-7">
            Café menus look overwhelming until you see the pattern. Nearly every item fits into one of four categories.
          </p>

          <div className="space-y-4 mb-8">
            {[
              {
                label: 'Espresso Drinks',
                emoji: '⚡',
                desc: 'Latte, Cappuccino, Flat White, Cortado, Macchiato. These are espresso shots combined with steamed milk in different ratios. The more milk, the milder it tastes.',
              },
              {
                label: 'Brewed Coffee',
                emoji: '☕',
                desc: "Drip coffee, pour-over, Americano, cold brew, iced coffee. These don't involve steamed milk by default — you add your own if you like.",
              },
              {
                label: 'Tea Drinks',
                emoji: '🫖',
                desc: 'Chai latte, matcha latte, hojicha, English breakfast tea. Some are tea-based lattes with steamed milk. None contain espresso unless the menu says so.',
              },
              {
                label: 'Specialty Drinks',
                emoji: '✨',
                desc: 'Seasonal specials, blended drinks, regional styles. Usually described on a separate board or marked clearly on the menu.',
              },
            ].map((cat) => (
              <div key={cat.label} className="flex gap-4 bg-white border border-stone-200 rounded-xl p-5">
                <span className="text-2xl shrink-0">{cat.emoji}</span>
                <div>
                  <p className="font-semibold text-espresso mb-1 text-base">{cat.label}</p>
                  <p className="text-base text-stone-600 leading-relaxed">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-l-4 border-roasted-gold pl-5 space-y-4">
            <p className="text-base text-stone-600 leading-relaxed">
              <span className="font-semibold text-stone-700">Sizes vary by café.</span> "Small," "medium," and "large" are common, but some cafés use their own names. A barista will always clarify if you ask.
            </p>
            <p className="text-base text-stone-600 leading-relaxed">
              <span className="font-semibold text-stone-700">Milk options are usually available.</span> Most cafés offer dairy alternatives (oat, almond, soy) — just ask. There's sometimes a small upcharge.
            </p>
            <p className="text-base text-stone-600 leading-relaxed">
              <span className="font-semibold text-stone-700">Sweetness is not automatic.</span> Most espresso drinks are unsweetened unless you add syrup. If you'd like it sweet, ask for a flavored syrup or a pump of vanilla.
            </p>
          </div>
        </section>

        {/* ── 5. ORDERING SCRIPTS ── */}
        <section className="mb-14" id="ordering-scripts">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            How to Order at a Café: Scripts That Work Anywhere
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-6">
            There's a simple formula that works at any café, anywhere in the world.
          </p>

          {/* Formula */}
          <div className="bg-espresso text-white rounded-xl px-6 py-6 mb-8 text-center">
            <p className="text-base font-semibold uppercase tracking-widest text-stone-400 mb-3">The Ordering Formula</p>
            <p className="text-lg md:text-xl font-bold tracking-wide">
              [Hot / Iced] + [Size] + [Drink Name] + [Customization]
            </p>
          </div>

          <div className="mb-8">
            <p className="text-base font-semibold text-stone-400 uppercase tracking-wider mb-4">Beginner Orders — Ready to Use</p>
            <ol className="space-y-3 list-none">
              {[
                { order: '"Can I get a medium latte, please?"', note: 'Safe, mild, very smooth. Easy to customize once you know what you like.' },
                { order: '"I\'d like a small mocha — hot."', note: 'Chocolate + espresso + steamed milk. Tastes like a hot chocolate with a gentle kick.' },
                { order: '"A medium cappuccino, please."', note: 'Smaller and foamier than a latte. You\'ll taste the espresso more clearly.' },
              ].map((item, i) => (
                <li key={i} className="bg-white border border-stone-200 rounded-xl px-5 py-4">
                  <p className="font-semibold text-espresso text-base mb-2">{item.order}</p>
                  <p className="text-base text-stone-600">{item.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mb-7">
            <p className="text-base font-semibold text-stone-400 uppercase tracking-wider mb-4">With Customizations</p>
            <ol className="space-y-3 list-none">
              {[
                { order: '"A medium iced latte with oat milk, please."', note: 'Swapping dairy milk for oat milk is common and easy to request.' },
                { order: '"Can I get a small hot mocha — not too sweet?"', note: 'Baristas can reduce or skip syrup on request.' },
                { order: '"A large latte with vanilla syrup."', note: 'Most cafés carry flavored syrups. Vanilla is the most universally available.' },
              ].map((item, i) => (
                <li key={i} className="bg-white border border-stone-200 rounded-xl px-5 py-4">
                  <p className="font-semibold text-espresso text-base mb-2">{item.order}</p>
                  <p className="text-base text-stone-600">{item.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-cream/50 border border-roasted-gold/30 rounded-xl px-6 py-5">
            <p className="text-base text-stone-600 leading-relaxed">
              <span className="font-semibold text-espresso">Not sure what to order?</span> Tell the barista what you usually like — sweet, creamy, strong, chocolatey — and they'll point you in the right direction. That's genuinely part of their job, and most enjoy doing it.
            </p>
          </div>
        </section>

        {/* ── 6. WHAT TO ORDER FIRST ── */}
        <section className="mb-14" id="what-to-order-first">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            What Should I Order First?
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-7">
            These four drinks are the best starting points for anyone new to café ordering. They're approachable, widely available, and give you a solid foundation to build from.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {seekerDrinks.map((drink) => (
              <Link
                key={drink.slug}
                href={`/drinks/${drink.slug}`}
                className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition flex gap-4"
              >
                <span className="text-3xl shrink-0">{drink.emoji}</span>
                <div>
                  <p className="font-bold text-espresso mb-1 group-hover:text-roasted-gold transition text-base">{drink.name}</p>
                  <p className="text-base text-stone-600 leading-relaxed">{drink.why}</p>
                  <span className="inline-block mt-2 text-base font-semibold text-roasted-gold">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* ── LEVEL KEY MAP ── */}
          <div className="bg-stone-50 border border-stone-200 rounded-xl px-6 py-5 mb-6">
            <p className="text-base font-semibold text-espresso mb-4">
              JavaHatch organizes every drink by experience level:
            </p>
            <div className="space-y-3">
              {levels.map((level) => (
                <div key={level.name} className="flex items-start gap-3">
                  <span className="text-xl shrink-0">{level.emoji}</span>
                  <div>
                    <span className={`font-bold text-base ${level.color}`}>{level.name}</span>
                    <span className="text-base text-stone-500"> — {level.desc}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-base text-stone-500 mt-4">
              The four drinks above are all Seeker level — the best place to start.
            </p>
          </div>

          <p className="text-center">
            <Link
              href="/cafe-journey#seeker"
              className="text-base font-semibold text-roasted-gold hover:text-espresso transition"
            >
              View all Seeker-level drinks →
            </Link>
          </p>
        </section>

        {/* ── 7. CUSTOMIZE YOUR DRINK ── */}
        <section className="mb-14" id="customize">
          <h2 className="text-2xl font-bold text-espresso mb-1">
            Customize Your Drink
          </h2>
          <div className="w-12 h-0.5 bg-roasted-gold mb-5" />

          <p className="text-base text-stone-600 leading-relaxed mb-7">
            Once you know what you like, small adjustments make a real difference. These guides explain your options so you always know what to ask for.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/make-it-yours/sweetness"
              className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition"
            >
              <div className="text-2xl mb-2">🍯</div>
              <p className="font-semibold text-espresso mb-1 group-hover:text-roasted-gold transition text-base">Sweetness Guide</p>
              <p className="text-base text-stone-500 leading-relaxed">
                How to order the right level — from unsweetened to extra sweet.
              </p>
            </Link>

            <Link
              href="/make-it-yours/milk"
              className="group bg-white border border-stone-200 rounded-xl p-5 hover:border-roasted-gold hover:shadow-md transition"
            >
              <div className="text-2xl mb-2">🥛</div>
              <p className="font-semibold text-espresso mb-1 group-hover:text-roasted-gold transition text-base">Milk Options</p>
              <p className="text-base text-stone-500 leading-relaxed">
                If you prefer a creamier texture without dairy, explore how oat, almond, and soy change the flavor.
              </p>
            </Link>

            <div className="bg-white border border-stone-200 rounded-xl p-5 opacity-50 cursor-default">
              <div className="text-2xl mb-2">✨</div>
              <p className="font-semibold text-espresso mb-1 text-base">Finishing Touches</p>
              <p className="text-base text-stone-500 leading-relaxed">
                Toppings, drizzles, and extras. Coming soon.
              </p>
            </div>
          </div>
        </section>

        {/* ── 8. CLOSING REASSURANCE ── */}
        <section className="text-left border-t border-stone-200 pt-12">
          <h2 className="text-2xl font-bold text-espresso mb-4">
            You Don't Need Coffee Knowledge to Order Confidently
          </h2>
          <p className="text-base text-stone-600 leading-relaxed mb-4 max-w-2xl">
            Understanding a few patterns — espresso plus milk, hot or iced, sweet or not — is enough to navigate almost any café menu in the world. You don't need to memorize anything. You just need to know what you like.
          </p>
          <p className="text-base text-stone-600 leading-relaxed mb-8 max-w-2xl">
            Baristas are there to help. If you're ever unsure, describe what you usually enjoy at home — sweet, creamy, chocolatey, strong — and they'll find the right match. That's part of what they do every day.
          </p>
          <Link
            href="/cafe-journey"
            className="inline-block bg-roasted-gold text-white px-8 py-3 rounded-lg font-semibold hover:bg-espresso transition text-base mx-auto block w-fit"
          >
            Browse Drinks →
          </Link>
        </section>

      </div>
    </div>
  )
}
