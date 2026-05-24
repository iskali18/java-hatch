import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'JavaHatch terms of service. JavaHatch is a free educational reference site providing informational content about café drinks.',
  alternates: {
    canonical: '/terms',
  },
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
            Last updated: March 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 text-stone-700 leading-relaxed text-base">

          <p>
            By using the JavaHatch website, you agree to these Terms of Service. If you do not agree with these terms, please do not use the site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            About JavaHatch
          </h2>

          <p>
            JavaHatch is a free educational reference site focused on explaining café drinks and coffee culture. The content on this site is provided for general informational and educational purposes only.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Use of the site
          </h2>

          <p>
            You may use JavaHatch for personal, non-commercial purposes. You may not reproduce, republish, or redistribute substantial portions of the content without permission.
          </p>

          <p>
            Brief quotations are permitted when clearly attributed to JavaHatch. Scraping, automated extraction of content, or republishing large portions of the site without permission is not permitted.
          </p>

          <p>
            You agree not to use the site in any unlawful way or in a manner that interferes with the normal operation of the site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Content accuracy
          </h2>

          <p>
            JavaHatch makes reasonable efforts to ensure the accuracy of its educational content. However, café menus, drink names, ingredients, and preparation methods vary widely by region, country, and individual café.
          </p>

          <p>
            The information provided on this site reflects common usage and general conventions. Actual drinks or menu descriptions may differ depending on the café, location, or barista.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Intellectual property
          </h2>

          <p>
            All original content on JavaHatch — including text, illustrations, graphics, diagrams, site design, and educational materials — is the property of JavaHatch and is protected by applicable copyright laws.
          </p>

          <p>
            The JavaHatch name, logo, and site design are proprietary and may not be used without permission.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            External links
          </h2>

          <p>
            JavaHatch may contain links to third-party websites for reference or additional information. JavaHatch does not control or endorse the content of those sites and is not responsible for their content or practices.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Disclaimer of warranties
          </h2>

          <p>
            JavaHatch is provided “as is” without warranties of any kind, express or implied. We do not guarantee that the site will always be available, uninterrupted, or free from errors.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Limitation of liability
          </h2>

          <p>
            To the fullest extent permitted by law, JavaHatch shall not be liable for any indirect, incidental, or consequential damages arising from the use of this site.
          </p>

          <h2 className="text-2xl font-bold text-espresso mt-12 mb-4">
            Changes to these terms
          </h2>

          <p>
            These Terms of Service may be updated from time to time. Continued use of the site after updates are posted constitutes acceptance of the revised terms.
          </p>

        </div>
      </section>

    </div>
  )
}
