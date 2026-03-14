import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | JavaHatch',
  description: 'JavaHatch privacy policy. We use Google Analytics to understand site traffic. We do not collect personal information, run forms, or sell data.',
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
            Last updated: 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 text-stone-700 leading-relaxed text-base">

          <p>
            JavaHatch is a free educational reference site. We take your privacy seriously and keep our data practices as minimal as possible.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            What we collect
          </h2>

          <p>
            JavaHatch does not collect personal information. We have no user accounts, no sign-up forms, no contact forms, and no newsletter subscriptions. We do not ask for your name, email address, or any other identifying information.
          </p>

          <p>
            We use <strong>Google Analytics</strong> to understand how visitors use the site — which pages are visited, how long people spend on them, and general traffic patterns. Google Analytics uses cookies and may collect anonymized data such as your approximate location, device type, and browser. This data is aggregated and not linked to any individual.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Cookies
          </h2>

          <p>
            The only cookies on JavaHatch are set by Google Analytics. These are used solely for traffic measurement. No advertising cookies, tracking pixels, or third-party marketing tools are present on this site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Third-party services
          </h2>

          <p>
            We use Google Analytics (operated by Google LLC). Google's privacy policy governs how they handle data collected through their Analytics service. You can learn more at{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="link-jh"
            >
              policies.google.com/privacy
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
            We do not sell, rent, or share your data with any third parties beyond what is described above (Google Analytics aggregated traffic data). We have no advertising partnerships or data brokers.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Changes to this policy
          </h2>

          <p>
            This page will be updated to reflect any change in data practices.
          </p>

        </div>
      </section>

    </div>
  )
}
