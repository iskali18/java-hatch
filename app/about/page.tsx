import Image from 'next/image'

export const metadata = {
  title: 'About - JavaHatch',
  description: 'JavaHatch helps people understand café drinks and order with confidence.',
}

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[340px] overflow-hidden">
        <Image
          src="/images/about-hero.jpg"
          alt="A bright café interior with natural light"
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
              Coffee doesn't have to be confusing.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-stone prose-lg max-w-none">
          <h2>Our Mission</h2>
          <p>
            JavaHatch helps people understand café drinks and order with confidence. We skip the coffee snobbery and focus on what actually matters: knowing what you're ordering and enjoying what you drink.
          </p>

          <h2>Who This Is For</h2>
          <p>
            Whether you're:
          </p>
          <ul>
            <li>Completely new to café drinks</li>
            <li>Want to expand beyond your usual order</li>
            <li>Curious about coffee but intimidated by the menu</li>
            <li>Looking to understand what you're actually drinking</li>
          </ul>
          <p>
            ...JavaHatch is here to help.
          </p>

          <h2>How We're Different</h2>
          <p>
            We're not a recipe blog, gear review site, or coffee snob manifesto. We explain drinks in plain English, show you visual ratios, and give you practical ordering scripts.
          </p>
          <p>
            No judgment. No gatekeeping. Just clear information.
          </p>

          <h2>The JavaHatch Approach</h2>
          <p>
            <strong>Visual learning:</strong> Our ratio graphics show you exactly what's in each drink—no confusing descriptions needed.
          </p>
          <p>
            <strong>Progressive levels:</strong> Start with beginner-friendly drinks and explore more adventurous options when you're ready.
          </p>
          <p>
            <strong>Customization guides:</strong> Learn how to make any drink your own with sweetness, milk, and finishing touches.
          </p>

          <h2>Contact</h2>
          <p>
            Questions or suggestions? We'd love to hear from you. (Contact form coming soon)
          </p>
        </div>
      </div>
    </div>
  )
}
