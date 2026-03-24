// app/(site)/page.tsx
import Link from 'next/link'
import { ArrowRight, Zap, TrendingUp, Star } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SearchBar from '@/components/tools/SearchBar'
import ToolCard from '@/components/tools/ToolCard'
import { mockTools, mockCategories } from '@/lib/mock-data'

export default function HomePage() {
  const featuredTools = mockTools.filter(t => t.featured)
  const trendingTools = [...mockTools].sort((a, b) => (b.monthly_visits || 0) - (a.monthly_visits || 0))
  const latestTools = mockTools.slice(-3).reverse()

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative bg-white border-b border-gray-200 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 right-1/4 w-96 h-96 bg-blue-600 opacity-5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-purple-600 opacity-5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-medium px-3.5 py-1.5 rounded-full border border-blue-200 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
            1,200+ AI Tools Listed & Growing
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight tracking-tight text-gray-900 mb-5">
            Discover the Best<br />
            <span className="text-blue-600">AI Tools</span> for{' '}
            <span className="text-purple-600">Creators</span>
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed max-w-lg mx-auto mb-8 font-light">
            Your ultimate directory for AI tools — curated, reviewed, and ranked for Indian and global creators.
            <span className="block mt-1.5 text-sm text-gray-400">
              भारतीय और वैश्विक क्रिएटर्स के लिए सर्वश्रेष्ठ AI टूल्स
            </span>
          </p>
          <SearchBar />
          <div className="flex justify-center gap-8 sm:gap-12 mt-10 pt-8 border-t border-gray-100">
            {[['1,200+', 'AI Tools'], ['48', 'Categories'], ['50+', 'Countries'], ['Free', 'Always']].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold text-gray-900">{num}</div>
                <div className="text-xs text-gray-400 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp size={20} className="text-orange-500" />
                Trending <span className="text-blue-600 ml-1">This Week</span>
              </h2>
              <p className="text-sm text-gray-500 mt-1">Most visited by creators right now</p>
            </div>
            <Link href="/tools" className="text-sm text-blue-600 font-medium flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {trendingTools.map((tool, i) => (
              <div key={tool.id} className="min-w-[175px] max-w-[175px] bg-white border border-gray-200 rounded-xl p-4 flex-shrink-0 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer">
                <div className="text-[10px] font-semibold text-gray-400 mb-2">#{i + 1}</div>
                <div className="w-9 h-9 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-lg mb-2">
                  {tool.category?.icon || '🤖'}
                </div>
                <div className="text-[13px] font-semibold text-gray-900 leading-tight">{tool.name}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{tool.category?.name}</div>
                <div className="text-[11px] text-green-600 font-medium mt-2">
                  ↑ {Math.floor(((tool.monthly_visits || 10000) / 5000))}% this week
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TOOLS */}
      <section className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Star size={20} className="text-amber-500" />
                Featured <span className="text-blue-600 ml-1">Tools</span>
              </h2>
              <p className="text-sm text-gray-500 mt-1">Hand-picked and tested by our team</p>
            </div>
            <Link href="/tools" className="text-sm text-blue-600 font-medium flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex flex-wrap justify-start gap-4">
            {featuredTools.map(tool => (
              <div key={tool.id} className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]">
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-14 px-4 sm:px-6 bg-white border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Browse by <span className="text-blue-600">Category</span></h2>
              <p className="text-sm text-gray-500 mt-1">{mockCategories.length} categories · 1,200+ tools</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {mockCategories.map(cat => (
              <div key={cat.id} className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-blue-500 hover:shadow-md transition-all group cursor-pointer">
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className="text-[13px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">{cat.name}</div>
                <div className="text-[11px] text-gray-400 mt-1">{cat.tool_count} tools</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST TOOLS */}
      <section className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Zap size={20} className="text-blue-500" />
                Latest <span className="text-blue-600 ml-1">Tools</span>
              </h2>
              <p className="text-sm text-gray-500 mt-1">Added this week</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-2xl p-12 text-center text-white overflow-hidden" style={{background:'linear-gradient(135deg,#1E3A8A,#5B21B6)'}}>
            <div className="relative">
              <h2 className="text-3xl font-bold mb-3">🚀 Stay Ahead of the AI Curve</h2>
              <p className="text-blue-200 text-[15px] mb-7 max-w-md mx-auto">Weekly roundup of the best new AI tools — in Hindi and English</p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-lg text-gray-900 text-sm outline-none" />
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-colors">Subscribe Free</button>
              </div>
              <p className="text-blue-300 text-xs mt-4 opacity-60">Join 12,000+ creators · No spam</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
