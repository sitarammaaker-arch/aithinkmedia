// app/(site)/terms/page.tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Terms of Service',
  'Read the terms and conditions for using AI Think Media — the AI tools directory for creators.',
  '/terms'
)

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium">Terms of Service</span>
        </nav>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-3">
          Terms of Service
        </h1>
        <p className="text-sm text-brand-muted mb-10">Last updated: March 2026</p>

        <div className="prose prose-sm max-w-none text-brand-muted space-y-8">
          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">1. Acceptance of Terms</h2>
            <p>By accessing and using AI Think Media (aithinkmedia.com), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">2. Description of Service</h2>
            <p>AI Think Media is an AI tools directory that provides information, reviews, and comparisons of AI tools. We aggregate publicly available information and add our own editorial reviews. We do not develop, own, or operate the AI tools listed on our platform.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">3. User Conduct</h2>
            <p>When using our services, you agree to:</p>
            <ul>
              <li>Provide accurate information when submitting tools or creating accounts</li>
              <li>Not attempt to manipulate ratings, reviews, or rankings</li>
              <li>Not scrape, copy, or redistribute our content without permission</li>
              <li>Not use our platform for any unlawful purpose</li>
              <li>Respect intellectual property rights of listed tools and our content</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">4. Tool Listings</h2>
            <p>AI tools listed on our platform are the property of their respective owners. We do not endorse, guarantee, or warrant the performance of any listed tool. Pricing, features, and availability may change without notice — always verify on the tool's official website.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">5. Reviews & Ratings</h2>
            <p>Our editorial reviews represent the opinions of our team based on hands-on testing. User ratings and reviews represent individual opinions. We reserve the right to moderate, edit, or remove reviews that violate our guidelines.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">6. Intellectual Property</h2>
            <p>All content on AI Think Media — including text, graphics, logos, and code — is the property of AI Think Media unless otherwise stated. You may not reproduce, distribute, or create derivative works without our written consent.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">7. Limitation of Liability</h2>
            <p>AI Think Media is provided "as is" without warranties of any kind. We are not liable for any damages arising from your use of our platform, reliance on our reviews, or interactions with listed AI tools.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">8. Tool Submissions</h2>
            <p>By submitting a tool to our directory, you confirm that you have the authority to do so and that all information provided is accurate. We reserve the right to accept, reject, or remove any submission at our discretion.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">9. Changes to Terms</h2>
            <p>We may update these Terms of Service from time to time. We will notify users of significant changes via our website. Continued use of the platform after changes constitutes acceptance of the updated terms.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">10. Contact</h2>
            <p>For questions about these terms, contact us at <strong>hello@aithinkmedia.com</strong> or visit our <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>.</p>
          </section>
        </div>
      </article>

      <Footer />
    </>
  )
}
