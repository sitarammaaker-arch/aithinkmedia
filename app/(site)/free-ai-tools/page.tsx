// app/(site)/free-ai-tools/page.tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ToolCard from '@/components/tools/ToolCard'
import { mockTools } from '@/lib/mock-data'
import { buildPageMeta, buildFaqSchema } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Best Free AI Tools in 2026 — No Credit Card Needed',
  'Discover the best free AI tools of 2026. Curated list of genuinely free AI tools for video, writing, voice, image generation, and more — perfect for Indian creators.',
  '/free-ai-tools'
)

export const revalidate = 86400

const FAQS = [
  { question: 'Are these AI tools really free?', answer: 'Yes! All tools listed here offer genuinely free plans with useful features. Some are completely free (like NotebookLM), while others offer generous free tiers (freemium) that are sufficient for most creators.' },
  { question: 'Do free AI tools work for Hindi content?', answer: 'Many free AI tools support Hindi, including Google\'s AI tools, ElevenLabs (limited free tier with Hindi), and Canva AI. We highlight Hindi support for each tool.' },
  { question: 'What is the best free AI tool overall?', answer: 'Google NotebookLM is our top pick for a completely free AI tool. For image generation, try Bing Image Creator. For writing, Gemini 1.5 Flash offers excellent free access.' },
]

export default function FreeAIToolsPage() {
  const freeTools = mockTools.filter(t => t.pricing === 'free' || t.pricing === 'freemium')

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQS)) }} />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium">Free AI Tools</span>
        </nav>

        <header className="text-center mb-12">
          <span className="inline-block bg-green-50 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-green-200 mb-4">
            100% Free Tools
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-brand-text leading-tight mb-4">
            Best Free AI Tools<br />in 2026
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
            No credit card. No hidden fees. These AI tools are genuinely free — perfect for creators just getting started.
            <span className="block mt-2 text-sm font-devanagari text-gray-400">
              मुफ्त AI टूल्स — बिना क्रेडिट कार्ड के
            </span>
          </p>
        </header>

        <section className="mb-14">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">Top Free & Freemium Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {freeTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>

        <section className="prose prose-lg max-w-none mb-14 text-brand-muted">
          <h2 className="font-display text-2xl font-bold text-brand-text">Why Use Free AI Tools?</h2>
          <p>You don't need to spend thousands to leverage AI in your workflow. Many of the best AI tools in 2026 offer generous free plans that are more than enough for individual creators, students, and small businesses.</p>
          <p>Free AI tools are especially valuable for creators in India, where tool costs can be a significant barrier. We've curated this list specifically to highlight tools that offer real value at zero cost.</p>

          <h2 className="font-display text-2xl font-bold text-brand-text mt-10">Free vs Freemium: What's the Difference?</h2>
          <p><strong>Free tools</strong> offer their core features at no cost, forever. <strong>Freemium tools</strong> offer a free tier with limited usage, plus paid plans for power users. Both can be extremely useful — we list both here so you can decide what works best for your needs.</p>
        </section>

        <section className="bg-white border border-brand-border rounded-[14px] p-8">
          <h2 className="font-display text-2xl font-bold text-brand-text mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-brand-border pb-6 last:border-0 last:pb-0">
                <h3 className="font-semibold text-brand-text mb-2">{faq.question}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <Footer />
    </>
  )
}
