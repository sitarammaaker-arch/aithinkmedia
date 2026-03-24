// app/(site)/advertise/page.tsx
import Link from 'next/link'
import { ChevronRight, Eye, Users, TrendingUp, Star, Zap, BarChart3 } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Advertise on AI Think Media',
  'Reach 50,000+ monthly AI tool users. Promote your AI tool with featured listings, banner ads, sponsored reviews, and newsletter placements.',
  '/advertise'
)

export default function AdvertisePage() {
  const stats = [
    { icon: Eye, value: '50K+', label: 'Monthly Visitors' },
    { icon: Users, value: '12K+', label: 'Newsletter Subscribers' },
    { icon: TrendingUp, value: '200K+', label: 'Monthly Pageviews' },
    { icon: BarChart3, value: '48', label: 'Categories' },
  ]

  const plans = [
    {
      name: 'Featured Listing',
      price: '$99/mo',
      features: [
        'Featured badge on your tool listing',
        'Priority placement in category pages',
        'Highlighted in search results',
        'Featured on homepage carousel',
      ],
      highlighted: false,
    },
    {
      name: 'Sponsored Review',
      price: '$299',
      features: [
        'In-depth editorial review by our team',
        'Published on blog with SEO optimization',
        'Shared to 12K+ newsletter subscribers',
        'Permanent listing with "Reviewed" badge',
        'Social media promotion',
      ],
      highlighted: true,
    },
    {
      name: 'Banner Ads',
      price: '$199/mo',
      features: [
        'Banner placement on tool listing pages',
        'Category page sidebar ads',
        'Targeted by tool category',
        'Click tracking & analytics dashboard',
      ],
      highlighted: false,
    },
  ]

  return (
    <>
      <Navbar />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium">Advertise</span>
        </nav>

        <header className="text-center mb-14">
          <span className="inline-block bg-purple-50 text-purple-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-purple-200 mb-4">
            For AI Tool Companies
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text leading-tight mb-4">
            Promote Your AI Tool to<br /><span className="text-blue-600">50,000+ Creators</span>
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
            AI Think Media is where creators discover their next favorite AI tool. Get your product in front of the right audience with our advertising options.
          </p>
        </header>

        {/* Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14">
          {stats.map(s => (
            <div key={s.label} className="bg-white border border-brand-border rounded-xl p-5 text-center">
              <s.icon size={20} className="text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-brand-text">{s.value}</div>
              <div className="text-xs text-brand-muted mt-0.5">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Audience */}
        <section className="mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-4 text-center">Our Audience</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: '🎬', title: 'Content Creators', desc: 'YouTube, Instagram, and TikTok creators looking for AI tools to streamline their workflow.' },
              { icon: '💼', title: 'Marketers & Agencies', desc: 'Digital marketers and agencies searching for AI-powered solutions for their clients.' },
              { icon: '🚀', title: 'Startups & Developers', desc: 'Tech-savvy founders and developers evaluating AI tools for their products.' },
            ].map(a => (
              <div key={a.title} className="bg-white border border-brand-border rounded-xl p-6">
                <span className="text-2xl">{a.icon}</span>
                <h3 className="font-semibold text-brand-text mt-3 mb-1">{a.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6 text-center">Advertising Options</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {plans.map(plan => (
              <div
                key={plan.name}
                className={`bg-white border rounded-xl p-6 ${plan.highlighted ? 'border-blue-500 ring-1 ring-blue-500' : 'border-brand-border'}`}
              >
                {plan.highlighted && (
                  <span className="inline-block text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full mb-3">Most Popular</span>
                )}
                <h3 className="font-display text-lg font-bold text-brand-text">{plan.name}</h3>
                <div className="text-2xl font-bold text-brand-text mt-2 mb-4">{plan.price}</div>
                <ul className="space-y-2.5">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-brand-muted">
                      <Zap size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center mt-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${plan.highlighted ? 'bg-blue-600 text-white hover:bg-blue-700' : 'border border-brand-border text-brand-text hover:border-blue-500'}`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white border border-brand-border rounded-[14px] p-8 text-center">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-3">Ready to Get Started?</h2>
          <p className="text-brand-muted mb-6 max-w-lg mx-auto">
            Contact us to discuss the best advertising option for your AI tool. Custom packages available for enterprise clients.
          </p>
          <div className="flex justify-center gap-3">
            <Link href="/contact" className="btn-primary">Contact Us</Link>
            <Link href="/submit-tool" className="btn-ghost">Submit Free Listing</Link>
          </div>
        </section>
      </article>

      <Footer />
    </>
  )
}
