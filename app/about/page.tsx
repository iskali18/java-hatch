import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'About',
  description:
    'JavaHatch explains café drinks with clear guides and visual ratios so you can decode coffee menus and order with confidence anywhere.',
  alternates: {
    canonical: '/about',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://javahatch.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://javahatch.com/about' },
  ],
}

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
      {/* Hero Section */}
      <section className="relative h-[340px] overflow-hidden">
        <Image
          src="/images/about-hero.jpg"
          alt="A professional espresso machine extracting a fresh shot of espresso into a glass demitasse cup"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-espresso/50" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              About JavaHatch
            </h1>
            <p className="text-lg text-stone-200 max-w-xl mx-auto">
              Café menus shouldn’t feel confusing.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-stone prose-lg max-w-none">

          <h2>What JavaHatch Is</h2>

          <p>
            JavaHatch explains <Link href="/cafe-journey" className="link-jh">café drinks</Link> in clear, simple language so you can read menus more easily and order with confidence.
          </p>

          <p>
            Instead of coffee jargon or barista training terminology, the site focuses on the practical questions most people have: what is in the drink, how it compares to similar drinks, what it tastes like, and how to order it.
          </p>

          <h2>Who This Is For</h2>

          <p>
            JavaHatch is designed for anyone who has ever paused at a café menu wondering what something means.
          </p>

          <ul>
            <li>People new to café drinks who want a simple starting point</li>
            <li>People who usually order the same drink and want to branch out</li>
            <li>Anyone who feels unsure reading unfamiliar menu terms</li>
            <li>Curious learners who want to better understand what they are drinking</li>
          </ul>

          <p>
            Ordering at a busy café can feel intimidating when the menu is unfamiliar. JavaHatch helps make that experience easier.
          </p>

          <h2>How JavaHatch Works</h2>

          <p>
            <strong>Visual drink ratios</strong><br />
            Our <Link href="/start-here#drink-diagrams" className="link-jh">visual ratio diagrams</Link> show how café drinks are built. This makes it easier to see the differences between drinks like a latte, cappuccino, and cortado at a glance.
          </p>

          <p>
            <strong>Experience levels</strong><br />
            Drinks are organized into three simple levels that make exploring the café menu easier:
          </p>

          <ul>
            <li><strong>Seeker</strong> — approachable drinks that build confidence ordering</li>
            <li><strong>Navigator</strong> — drinks where ratios, preparation, and texture become clearer</li>
            <li><strong>Adventurer</strong> — bold or distinctive drinks that highlight brewing methods and intensity</li>
          </ul>

          <p>
            You can explore these levels in <Link href="/cafe-journey" className="link-jh">Your Café Journey</Link>.
          </p>

          <p>
            <strong>Practical ordering guidance</strong><br />
            Each guide includes simple examples of what to say when ordering at the counter.
          </p>

          <p>
            <strong>Customization guides</strong><br />
            Learn how to adjust sweetness, milk, and finishing touches with our <Link href="/make-it-yours" className="link-jh">drink customization guides</Link>.
          </p>

          <h2>Our Mission</h2>

          <p>
            JavaHatch exists because café menus can feel unnecessarily complicated. Drinks like cortado, ristretto, hojicha, or cascara often appear on menus without explanation, leaving many people unsure what they actually are.
          </p>

          <p>
            The goal of JavaHatch is simple: help people understand what they are ordering so they can enjoy it more and feel comfortable exploring something new next time.
          </p>

          <p>
            Coffee literacy is not about memorizing jargon. Most café drinks follow a few simple patterns — espresso and milk in different ratios, tea prepared in different ways, or brewing methods that change flavor and strength. Once you recognize these patterns, café menus become much easier to navigate.
          </p>

          <p>
            JavaHatch treats coffee and tea culture as something global and everyday. Turkish coffee, Vietnamese iced coffee, masala chai, and hojicha are not niche curiosities — they are the daily drinks of millions of people around the world.
          </p>

          <p>
            Our goal is to present these drinks in a way that is clear, welcoming, and free of snobbery so anyone can learn and explore with confidence.
          </p>

        </div>

        <div className="mt-12 pt-10 border-t border-stone-200 text-center">
          <h2 className="text-2xl font-bold text-espresso mb-3">Ready to explore café drinks?</h2>
          <p className="text-stone-600 mb-8">Start with the drink library or follow a guided path from familiar to adventurous.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/cafe-journey"
              className="bg-roasted-gold text-white px-8 py-3 rounded-lg font-semibold hover:bg-espresso transition"
            >
              Browse the Drink Library
            </Link>
            <Link
              href="/start-here"
              className="bg-white text-espresso px-8 py-3 rounded-lg font-semibold border-2 border-espresso hover:bg-stone-100 transition"
            >
              Continue exploring drinks and comparisons.
            </Link>
          </div>
        </div>

      </div>
    </div>
    </>
  )
}
