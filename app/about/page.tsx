import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'About - JavaHatch',
  description:
    'JavaHatch explains café drinks with clear guides and visual ratios so you can decode coffee menus and order with confidence anywhere.',
}

export default function AboutPage() {
  return (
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

          <h2>Our Mission</h2>

          <p>
            JavaHatch helps people understand <Link href="/cafe-journey" className="link-jh">café drinks</Link> so they can read menus clearly and order with confidence.
            Instead of jargon or coffee industry language, we focus on simple explanations that make it easier to understand what’s actually in your cup.
          </p>

          <p>
            The goal is simple: when you understand how café drinks are built — espresso, milk, water, or tea — the menu becomes much easier to navigate.
          </p>

          <h2>Who This Is For</h2>

          <p>JavaHatch is designed for anyone who has ever paused at a café menu wondering what something means.</p>

          <ul>
            <li>New to café drinks and looking for a simple starting point</li>
            <li>Daily coffee drinkers who want to move beyond their usual order</li>
            <li>Anyone who has felt unsure standing in front of a busy café menu</li>
            <li>Curious learners who want to understand what’s actually in their cup</li>
          </ul>

          <p>
            Ordering at a busy café can feel intimidating when the menu is unfamiliar. JavaHatch provides the context and language you need so that experience becomes easier.
          </p>

          <h2>How JavaHatch Is Different</h2>

          <p>
            JavaHatch is not a recipe blog, equipment review site, or barista training manual. The focus is on understanding the drinks themselves.
          </p>

          <p>
            Instead of overwhelming detail, the site focuses on the practical information most people want to know: what the drink contains, how it tastes, and how to order it comfortably.
          </p>

          <h2>The JavaHatch Approach</h2>

          <p>
            <strong>Visual drink ratios</strong><br />
            Our <Link href="/compare" className="link-jh">visual ratio diagrams</Link> show how café drinks are constructed so you can quickly see the difference between drinks like a latte, cappuccino, or cortado.
          </p>

          <p>
            <strong>Experience levels</strong><br />
            Drinks are organized into three simple levels that make it easier to explore the café menu:
          </p>

          <ul>
            <li><strong>Seeker</strong> — approachable drinks that build confidence ordering</li>
            <li><strong>Navigator</strong> — balanced drinks where ratios and texture become easier to recognize</li>
            <li><strong>Adventurer</strong> — bold or distinctive drinks that highlight brewing methods and intensity</li>
          </ul>

          <p>
            You can explore these levels in the <Link href="/cafe-journey" className="link-jh">Drink Library</Link>.
          </p>

          <p>
            <strong>Practical ordering guidance</strong><br />
            Each guide includes simple ordering examples so you know exactly what to say at the counter.
          </p>

          <p>
            <strong>Customization guides</strong><br />
            Learn how to adjust sweetness, milk, and finishing touches with our <Link href="/make-it-yours" className="link-jh">drink customization guides</Link>.
          </p>

        </div>
      </div>
    </div>
  )
}