// PageIntro — the orientation section that sits directly below the hero
// on interior pages that have multiple named sections.
//
// - Intro container is max-w-3xl mx-auto (centered, not full-width)
// - Text is left-aligned inside the container for reading flow
// - Jump pills follow the paragraph inside the same container
// - Sits on white background (no bg-stone-50)
// - Uses py-8 spacing (lighter than standard sections)
// - Use &nbsp; in labels to prevent awkward line breaks (e.g. "Most Searched Top&nbsp;10")
//
// Usage:
//   <PageIntro
//     body="A rotating set of new drinks to try, one monthly cafe culture deep dive..."
//     links={[
//       { label: 'Global Discoveries',      href: '#global-discoveries' },
//       { label: 'Cafe Passport',            href: '#cafe-passport' },
//       { label: 'Most Searched Top\u00a010', href: '#most-searched' },
//       { label: 'Rising Top\u00a010',        href: '#rising' },
//     ]}
//   />
//
// The heading defaults to "What you'll find on this page" but can be overridden.

interface JumpLink {
  label: string
  href: string
}

interface PageIntroProps {
  heading?: string
  body: string
  links: JumpLink[]
}

export default function PageIntro({
  heading = "What you'll find on this page",
  body,
  links,
}: PageIntroProps) {
  return (
    <section className="pt-6 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-espresso mb-2">{heading}</h2>
        <p className="text-stone-600 leading-relaxed">{body}</p>
        {links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm font-semibold rounded-full bg-stone-100 text-espresso hover:bg-stone-200 transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
