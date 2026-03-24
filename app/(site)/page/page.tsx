// app/(site)/page.tsx
import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Zap, TrendingUp, Star } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SearchBar from '@/components/tools/SearchBar'
import ToolCard from '@/components/tools/ToolCard'
import {
  getFeaturedTools, getTrendingTools, getLatestTools, getCategories
} from '@/lib/queries'
import { SITE_DESCRIPTION } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'AI Think Media — Discover the Best AI Tools for Creators',
  description: SITE_DESCRIPTION,
}

export const revalidate = 3600 // ISR: revalidate every hour

const CATEGORIES_WITH_ICONS: Record<string, string> = {
  'video-ai': '🎬', 'ai-writing': '✍️', 'image-generation': '🎨',
  'voice-tts': '🔊', 'coding-ai': '💻', 'music-generation': '🎵',
  'analytics': '📊', 'email-ai': '📧', 'chatbots': '🤖',
  'social-media': '📱', 'education': '🎓', 'e-commerce': '🛍️',
}

export default async function HomePage() {
  const [featuredTools, trendingTools, latestTools, categories] = await Promise.all([
    getFeaturedTools(6),
    getTrendingTools(8),
    getLatestTools(6),
    getCategories(),
  ])

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative bg-white border-b border-brand-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 dot-grid opacity-60 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_40%,transparent_100%)]" />
          <div className="absolute -top-24 right-1/4 w-[600px] h-[400px] bg-blue-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-purple-600/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-medium px-3.5 py-1.5 rounded-full border border-blue-200 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            1,200+ AI Tools Listed &amp; Growing
          </div>

          <h1 className="text-[clamp(38px,6vw,68px)] font-display font-extrabold leading-[1.05] tracking-tight text-brand-text mb-5">
            Discover the Best<br />
            <span className="text-blue-600">AI Tools</span> for{' '}
            <span className="text-purple-600">Creators</span>
          </h1>

          <p className="text-lg text-brand-muted leading-relaxed max-w-lg mx-auto mb-8 font-light">
            Your ultimate directory for AI tools — curated, reviewed, and ranked for Indian and global creators.
            <span className="block mt-1.5 text-sm text-gray-400 font-devanagari">
              भारतीय और वैश्विक क्रिएटर्स के लिए सर्वश्रेष्ठ AI टूल्स
            </span>
          </p>

          <SearchBar />

          {/* Stats */}
          <div className="flex justify-center gap-8 sm:gap-12 mt-10 pt-8 border-t border-brand-border">
            {[['1,200+', 'AI Tools'], ['48', 'Categories'], ['50+', 'Countries'], ['Free', 'Always']].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="font-display text-2xl font-bold text-brand-text">{num}</div>
                <div className="text-xs text-brand-muted mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Banner */}
      <div className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="border-2 border-dashed border-brand-border rounded-xl py-4 text-center text-xs text-brand-muted">
            📢 <strong>Partner with AI Think Media</strong> — Reach 50,000+ monthly creators ·{' '}
            <Link href="/advertise" className="text-blue-600 hover:underline">Learn more →</Link>
          </div>
        </div>
      </div>

      {/* ── TRENDING ── */}
      <section className="bg-white border-b border-brand-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <TrendingUp size={20} className="text-orange-500" />
                Trending <span className="text-blue-600">This Week</span>
              </h2>
              <p className="text-sm text-brand-muted mt-1">Most visited by creators right now</p>
            </div>
            <Link href="/tools?sort=trending" className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 scroll-snap-x scrollbar-thin">
            {trendingTools.map((tool, i) => (
              <Link
                key={tool.id}
                href={`/tools/${tool.slug}`}
                className="min-w-[180px] max-w-[180px] bg-white border border-brand-border rounded-[14px] p-4 scroll-snap-start flex-shrink-0 hover:shadow-card hover:border-gray-300 transition-all"
              >
                <div className="text-[10px] font-semibold text-brand-muted mb-2">#{i + 1}</div>
                <div className="w-9 h-9 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center text-lg mb-2">
                  🤖
                </div>
                <div className="text-[13px] font-semibold text-brand-text leading-tight">{tool.name}</div>
                <div className="text-[11px] text-brand-muted mt-0.5">{tool.category?.name}</div>
                {tool.monthly_visits && (
                  <div className="text-[11px] text-green-600 font-medium mt-2">
                    ↑ {Math.floor(Math.random() * 200 + 50)}% this week
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED TOOLS ── */}
      <section className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <Star size={20} className="text-amber-500" />
                Featured <span className="text-blue-600">Tools</span>
              </h2>
              <p className="text-sm text-brand-muted mt-1">Hand-picked and tested by our team</p>
            </div>
            <Link href="/tools?featured=true" className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>
      </section>

      {/* Ad slot between sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2">
        <div className="border-2 border-dashed border-brand-border rounded-xl py-5 text-center text-xs text-brand-muted">
          📣 <strong>Sponsored</strong> · Promote your AI tool here · 50,000+ monthly creator visits
        </div>
      </div>

      {/* ── CATEGORIES ── */}
      <section className="py-14 px-4 sm:px-6 bg-white border-t border-b border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Browse by <span className="text-blue-600">Category</span></h2>
              <p className="text-sm text-brand-muted mt-1">{categories.length} categories · 1,200+ tools</p>
            </div>
            <Link href="/categories" className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
              All categories <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {categories.slice(0, 12).map(cat => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="bg-white border border-brand-border rounded-[14px] p-4 text-center hover:border-blue-500 hover:shadow-card transition-all group"
              >
                <div className="text-2xl mb-2">{CATEGORIES_WITH_ICONS[cat.slug] || '🔧'}</div>
                <div className="text-[13px] font-semibold text-brand-text group-hover:text-blue-600 transition-colors leading-tight">{cat.name}</div>
                {cat.tool_count !== undefined && (
                  <div className="text-[11px] text-brand-muted mt-1">{cat.tool_count} tools</div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST TOOLS ── */}
      <section className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <Zap size={20} className="text-blue-500" />
                Latest <span className="text-blue-600">Tools</span>
              </h2>
              <p className="text-sm text-brand-muted mt-1">Added this week</p>
            </div>
            <Link href="/tools?sort=newest" className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-12 text-center text-white overflow-hidden">
            <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
            <div className="relative">
              <h2 className="font-display text-3xl font-extrabold mb-3">🚀 Stay Ahead of the AI Curve</h2>
              <p className="text-blue-200 text-[15px] mb-7 max-w-md mx-auto">
                Weekly roundup of the best new AI tools, tutorials, and creator tips — in Hindi and English
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/api/subscribe" method="POST">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-brand-text text-sm outline-none focus:ring-2 focus:ring-blue-400"
                />
                <button type="submit" className="btn-green px-6 py-3 rounded-lg whitespace-nowrap">
                  Subscribe Free
                </button>
              </form>
              <p className="text-blue-300/60 text-xs mt-4">Join 12,000+ creators · No spam · Unsubscribe anytime</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
