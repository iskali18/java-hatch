import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | JavaHatch',
  description: 'JavaHatch terms of service. JavaHatch is a free educational reference site. Content is provided for informational purposes.',
}

export default function TermsPage() {
  return (
    <div id="top">

      {/* Header */}
      <section className="py-16 bg-cream/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-espresso mb-4">
            Terms of Service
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
            By using JavaHatch, you agree to these terms. If you do not agree, please do not use the site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            About JavaHatch
          </h2>

          <p>
            JavaHatch is a free educational reference site about café drinks. All content is provided for informational and educational purposes only.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Use of the site
          </h2>

          <p>
            You may use JavaHatch for personal, non-commercial purposes. You may not reproduce, republish, or redistribute substantial portions of our content without permission. Brief quotations with attribution are acceptable.
          </p>

          <p>
            You agree not to use the site in any way that is unlawful, harmful, or disruptive to others.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Content accuracy
          </h2>

          <p>
            We make every effort to ensure our drink guides and educational content are accurate. However, café menus, drink names, and preparation methods vary by region, country, and individual café. JavaHatch content reflects general usage and common conventions — your experience at a specific café may differ.
          </p>

          <p>
            JavaHatch is not responsible for any decisions made based on content found on this site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Intellectual property
          </h2>

          <p>
            All original content on JavaHatch — including text, graphics, illustrations, and design — is owned by JavaHatch and protected by applicable copyright laws. The JavaHatch name and logo are proprietary.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            External links
          </h2>

          <p>
            JavaHatch may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites. Links are provided for reference only.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Disclaimer of warranties
          </h2>

          <p>
            JavaHatch is provided "as is" without warranties of any kind, express or implied. We do not warrant that the site will be uninterrupted, error-free, or free of viruses or other harmful components.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Limitation of liability
          </h2>

          <p>
            To the fullest extent permitted by law, JavaHatch shall not be liable for any indirect, incidental, or consequential damages arising from your use of the site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Changes to these terms
          </h2>

          <p>
            We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the updated terms.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Contact
          </h2>

          <p>
            If you have questions about these terms, you can reach us through the JavaHatch website.
          </p>

        </div>
      </section>

    </div>
  )
}
