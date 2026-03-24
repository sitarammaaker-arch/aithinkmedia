// app/(site)/tools/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ExternalLink, Star, Check, X, ChevronRight, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ToolCard from '@/components/tools/ToolCard'
import { getToolBySlug, getAlternatives } from '@/lib/queries'
import { mockTools } from '@/lib/mock-data'
import { buildToolMeta, buildToolSchema, buildFaqSchema } from '@/lib/seo'
import { getPricingLabel } from '@/lib/utils'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = await getToolBySlug(slug)
  if (!tool) return {}
  return buildToolMeta(tool)
}

export function generateStaticParams() {
  return mockTools.map(t => ({ slug: t.slug }))
}

export const revalidate = 86400

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = await getToolBySlug(slug)
  if (!tool) notFound()

  const alternatives = await getAlternatives(tool.id, tool.category_id, 4)

  const defaultFaqs = [
    { question: `What is ${tool.name}?`, answer: `${tool.name} is an AI tool that ${tool.description}` },
    { question: `Is ${tool.name} free?`, answer: tool.pricing === 'free' ? `Yes, ${tool.name} is completely free to use.` : tool.pricing === 'freemium' ? `${tool.name} offers a free plan with limited features and paid plans for advanced usage.` : `${tool.name} is a paid tool. Check their website for current pricing.` },
    { question: `Who should use ${tool.name}?`, answer: `${tool.name} is ideal for content creators, marketers, and professionals who need ${tool.category?.name?.toLowerCase() || 'AI'} capabilities.` },
    { question: `What are the best alternatives to ${tool.name}?`, answer: `Popular alternatives to ${tool.name} include ${alternatives.map(a => a.name).join(', ')}.` },
  ]

  const faqs = tool.faqs || defaultFaqs

  const pricingClass = {
    free: 'badge-free',
    freemium: 'badge-freemium',
    paid: 'badge-paid',
  }[tool.pricing] || 'badge-free'

  return (
    <>
      <Navbar />

      {/* JSON-LD schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildToolSchema(tool)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(faqs)) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <Link href="/tools" className="hover:text-blue-600">Tools</Link>
          <ChevronRight size={12} />
          {tool.category && (
            <>
              <Link href={`/categories/${tool.category.slug}`} className="hover:text-blue-600">{tool.category.name}</Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-brand-text font-medium">{tool.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Tool header */}
            <div className="bg-white border border-brand-border rounded-[14px] p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl border border-brand-border bg-brand-bg flex items-center justify-center text-3xl flex-shrink-0">
                  🤖
                </div>
                <div className="flex-1">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-text leading-tight">
                    {tool.name}
                  </h1>
                  <div className="flex items-center flex-wrap gap-2 mt-2">
                    {tool.category && (
                      <Link href={`/categories/${tool.category.slug}`} className="text-xs text-brand-muted hover:text-blue-600 bg-brand-bg border border-brand-border px-2 py-0.5 rounded-full">
                        {tool.category.name}
                      </Link>
                    )}
                    <span className={pricingClass}>{getPricingLabel(tool.pricing)}</span>
                    {tool.rating && (
                      <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                        <Star size={10} fill="currentColor" />
                        {tool.rating.toFixed(1)} ({tool.review_count || 0} reviews)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-[15px] text-brand-muted leading-relaxed mb-5">
                {tool.long_description || tool.description}
              </p>

              {/* CTA */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={tool.affiliate_url || tool.website_url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="btn-green px-6 py-2.5 rounded-lg text-[15px]"
                >
                  {tool.pricing === 'paid' ? 'Visit Official Website' : 'Try Free →'}
                  <ExternalLink size={14} />
                </a>
                <a
                  href={tool.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost px-5 py-2.5 rounded-lg text-[15px]"
                >
                  Official Site <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Features */}
            {tool.use_cases && tool.use_cases.length > 0 && (
              <div className="bg-white border border-brand-border rounded-[14px] p-6">
                <h2 className="font-display text-xl font-bold text-brand-text mb-4">Key Use Cases</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {tool.use_cases.map((uc, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-brand-muted">
                      <Check size={15} className="text-green-500 mt-0.5 flex-shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Pros & Cons */}
            {(tool.pros?.length || tool.cons?.length) && (
              <div className="bg-white border border-brand-border rounded-[14px] p-6">
                <h2 className="font-display text-xl font-bold text-brand-text mb-4">Pros &amp; Cons</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-green-700 mb-3 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">✓</span>
                      Pros
                    </h3>
                    <ul className="space-y-2">
                      {(tool.pros || []).map((p, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-brand-muted">
                          <Check size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-red-700 mb-3 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">✗</span>
                      Cons
                    </h3>
                    <ul className="space-y-2">
                      {(tool.cons || []).map((c, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-brand-muted">
                          <X size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Pricing */}
            {tool.pricing_details && tool.pricing_details.length > 0 && (
              <div className="bg-white border border-brand-border rounded-[14px] p-6">
                <h2 className="font-display text-xl font-bold text-brand-text mb-4">Pricing Plans</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {tool.pricing_details.map((plan, i) => (
                    <div key={i} className={`border rounded-xl p-4 ${plan.highlighted ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50' : 'border-brand-border'}`}>
                      <div className="font-semibold text-brand-text mb-1">{plan.name}</div>
                      <div className="text-xl font-display font-bold text-brand-text mb-3">{plan.price}</div>
                      <ul className="space-y-1.5 mb-4">
                        {plan.features.map((f, j) => (
                          <li key={j} className="flex items-start gap-1.5 text-xs text-brand-muted">
                            <Check size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <a href={tool.affiliate_url || tool.website_url} target="_blank" rel="noopener noreferrer nofollow"
                        className={`block text-center text-xs font-medium py-2 rounded-lg transition-colors ${plan.highlighted ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-brand-bg text-brand-text border border-brand-border hover:bg-gray-100'}`}>
                        {plan.cta}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="bg-white border border-brand-border rounded-[14px] p-6">
              <h2 className="font-display text-xl font-bold text-brand-text mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-5">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-brand-border pb-5 last:border-0 last:pb-0">
                    <h3 className="font-semibold text-brand-text text-[14px] mb-2">{faq.question}</h3>
                    <p className="text-sm text-brand-muted leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Quick info card */}
            <div className="bg-white border border-brand-border rounded-[14px] p-5 space-y-4">
              <h3 className="font-display text-base font-bold text-brand-text">Quick Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Category</span>
                  <Link href={`/categories/${tool.category?.slug}`} className="text-blue-600 font-medium hover:underline">
                    {tool.category?.name}
                  </Link>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Pricing</span>
                  <span className={pricingClass}>{getPricingLabel(tool.pricing)}</span>
                </div>
                {tool.rating && (
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Rating</span>
                    <span className="flex items-center gap-1 text-amber-600 font-medium">
                      <Star size={12} fill="currentColor" />
                      {tool.rating.toFixed(1)}/5
                    </span>
                  </div>
                )}
                {tool.tags && (
                  <div>
                    <span className="text-brand-muted block mb-2">Tags</span>
                    <div className="flex flex-wrap gap-1.5">
                      {tool.tags.map(t => (
                        <span key={t.id} className="text-[10px] text-brand-muted bg-brand-bg border border-brand-border rounded px-2 py-0.5">
                          {t.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <a
                href={tool.affiliate_url || tool.website_url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="block w-full text-center btn-green py-2.5 rounded-lg text-sm"
              >
                {tool.pricing === 'paid' ? 'Visit Website' : 'Try for Free'} →
              </a>
            </div>

            {/* Ad slot in sidebar */}
            <div className="border-2 border-dashed border-brand-border rounded-xl p-4 text-center text-xs text-brand-muted">
              📣 Ad Slot · Promote here
            </div>

            {/* Alternatives */}
            {alternatives.length > 0 && (
              <div className="bg-white border border-brand-border rounded-[14px] p-5">
                <h3 className="font-display text-base font-bold text-brand-text mb-4">
                  Alternatives to {tool.name}
                </h3>
                <div className="space-y-3">
                  {alternatives.map(alt => (
                    <Link
                      key={alt.id}
                      href={`/tools/${alt.slug}`}
                      className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-brand-bg transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center text-base flex-shrink-0">🤖</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-brand-text truncate">{alt.name}</div>
                        <div className="text-xs text-brand-muted">{getPricingLabel(alt.pricing)}</div>
                      </div>
                      <ChevronRight size={14} className="text-brand-muted flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}
