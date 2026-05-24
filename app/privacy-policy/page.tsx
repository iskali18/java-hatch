import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'JavaHatch privacy policy. We use Google Analytics to understand site traffic. We do not offer accounts, forms, or newsletters.',
  alternates: {
    canonical: '/privacy-policy',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <div id="top">

      {/* Header */}
      <section className="py-16 bg-cream/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            Last updated: March 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 text-stone-700 leading-relaxed text-base">

          <p>
            JavaHatch is a free educational reference site. We keep data collection as limited as possible.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Information you provide directly
          </h2>

          <p>
            JavaHatch does not offer user accounts, sign-up forms, contact forms, or newsletter subscriptions. We do not ask visitors to submit their name, email address, or other personal details through the site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Information collected automatically
          </h2>

          <p>
            We use <strong>Google Analytics</strong> to understand how visitors use the site, such as which pages are visited, how long visitors spend on them, and general traffic patterns.
          </p>

          <p>
            Google Analytics may collect technical and usage information automatically, such as approximate location, device type, browser, pages viewed, and interactions with the site. This information is used in aggregated reporting to help us understand site traffic and improve the site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Cookies
          </h2>

          <p>
            JavaHatch currently uses Google Analytics cookies for traffic measurement. We do not currently use advertising cookies, marketing pixels, or third-party ad trackers.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Third-party services
          </h2>

          <p>
            JavaHatch uses Google Analytics, a service provided by Google LLC. Google may process data collected through Analytics according to its own privacy practices. You can learn more in Google&apos;s{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="link-jh"
            >
              Privacy Policy
            </a>.
          </p>

          <p>
            You can opt out of Google Analytics tracking by installing the{' '}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="link-jh"
            >
              Google Analytics Opt-out Browser Add-on
            </a>.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Data sharing and selling
          </h2>

          <p>
            JavaHatch does not sell or rent visitor data. We do not run advertising partnerships or use data brokers. Site usage data is processed only as described in this policy, including through Google Analytics.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Changes to this policy
          </h2>

          <p>
            This policy may be updated from time to time to reflect changes in site features, analytics, or data practices. If JavaHatch adds features such as forms, accounts, newsletters, ads, or affiliate tools in the future, this policy will be updated accordingly.
          </p>

        </div>
      </section>

    </div>
  )
}
