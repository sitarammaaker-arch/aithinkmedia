// app/(site)/privacy/page.tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Privacy Policy',
  'Learn how AI Think Media collects, uses, and protects your personal information. Your privacy matters to us.',
  '/privacy'
)

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium">Privacy Policy</span>
        </nav>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-brand-muted mb-10">Last updated: March 2026</p>

        <div className="prose prose-sm max-w-none text-brand-muted space-y-8">
          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, including:</p>
            <ul>
              <li><strong>Account information:</strong> Name and email address when you subscribe to our newsletter or submit a tool.</li>
              <li><strong>Usage data:</strong> Pages visited, tools viewed, search queries, and interaction data collected via cookies and analytics.</li>
              <li><strong>Device information:</strong> Browser type, operating system, IP address, and device identifiers.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, maintain, and improve our services</li>
              <li>Send you newsletters and updates (only if you've subscribed)</li>
              <li>Analyze usage patterns to improve user experience</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Detect and prevent fraud or abuse</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">3. Cookies & Analytics</h2>
            <p>We use Google Analytics and similar technologies to understand how visitors use our website. These tools use cookies — small text files stored on your device. You can control cookies through your browser settings.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">4. Third-Party Links</h2>
            <p>Our website contains links to third-party AI tools and services. We are not responsible for the privacy practices of these external sites. We recommend reviewing their privacy policies before providing any personal information.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">5. Affiliate Disclosure</h2>
            <p>Some links on AI Think Media are affiliate links. When you click these links and make a purchase, we may earn a commission at no additional cost to you. This helps us keep the directory free for everyone. Affiliate relationships never influence our reviews or rankings.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">6. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Unsubscribe from our newsletter at any time</li>
              <li>Opt out of analytics tracking via browser settings</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-brand-text">8. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at <strong>hello@aithinkmedia.com</strong> or visit our <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>.</p>
          </section>
        </div>
      </article>

      <Footer />
    </>
  )
}
