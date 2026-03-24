// app/(site)/about/page.tsx
import Link from 'next/link'
import { ChevronRight, Users, Target, Globe, Heart } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'About AI Think Media',
  'AI Think Media is India\'s largest AI tools directory. We help creators discover, compare, and choose the best AI tools — in Hindi and English.',
  '/about'
)

export default function AboutPage() {
  const values = [
    { icon: Target, title: 'Creator-First', desc: 'Every tool is reviewed from a creator\'s perspective. We focus on what matters: ease of use, output quality, and value for money.' },
    { icon: Globe, title: 'India + Global', desc: 'We serve Indian creators with Hindi support while maintaining a global perspective. Tools are tested for both markets.' },
    { icon: Heart, title: 'Honest Reviews', desc: 'No paid rankings. Our reviews are based on hands-on testing. We clearly label sponsored content and affiliate links.' },
    { icon: Users, title: 'Community Driven', desc: 'Our community of 50,000+ creators helps us identify the best tools. User reviews and ratings shape our recommendations.' },
  ]

  return (
    <>
      <Navbar />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium">About</span>
        </nav>

        <header className="text-center mb-14">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text leading-tight mb-4">
            About <span className="text-blue-600">AI Think Media</span>
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
            India's largest AI tools directory — helping 50,000+ creators discover, compare, and choose the right AI tools.
            <span className="block mt-2 text-sm font-devanagari text-gray-400">
              भारत की सबसे बड़ी AI टूल्स डायरेक्टरी
            </span>
          </p>
        </header>

        <section className="prose prose-lg max-w-none text-brand-muted mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text">Our Mission</h2>
          <p>AI is transforming how creators work — but with 1,200+ AI tools available, finding the right one is overwhelming. That's where AI Think Media comes in.</p>
          <p>We test, review, and rank every AI tool so creators don't have to. Whether you're a YouTube creator in Mumbai, a freelance writer in Bangalore, or a startup founder in Delhi — we help you find the perfect AI tool for your workflow.</p>

          <h2 className="font-display text-2xl font-bold text-brand-text mt-10">What We Do</h2>
          <p>We maintain the most comprehensive AI tools directory, updated weekly with:</p>
          <ul>
            <li><strong>1,200+ AI tools</strong> across 48 categories</li>
            <li><strong>Hands-on reviews</strong> by our team of creators</li>
            <li><strong>Honest pricing comparisons</strong> — including India-specific pricing</li>
            <li><strong>Hindi language support</strong> throughout the platform</li>
            <li><strong>Weekly newsletter</strong> with the latest AI tools and updates</li>
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6 text-center">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map(v => (
              <div key={v.title} className="bg-white border border-brand-border rounded-xl p-6">
                <v.icon size={24} className="text-blue-600 mb-3" />
                <h3 className="font-semibold text-brand-text mb-2">{v.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-brand-border rounded-[14px] p-8 text-center">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-3">Want to Work With Us?</h2>
          <p className="text-brand-muted mb-6 max-w-lg mx-auto">
            Whether you want to list your AI tool, advertise on our platform, or collaborate — we'd love to hear from you.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/submit-tool" className="btn-primary">Submit Your Tool</Link>
            <Link href="/advertise" className="btn-ghost">Advertise With Us</Link>
          </div>
        </section>
      </article>

      <Footer />
    </>
  )
}
