// app/(site)/blog/comparisons/page.tsx
import Link from 'next/link'
import { ChevronRight, Clock } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { mockBlogPosts } from '@/lib/mock-data'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'AI Tool Comparisons — Head-to-Head Reviews',
  'Compare the best AI tools side-by-side. Detailed comparisons of video AI, voice AI, writing AI, and image generation tools.',
  '/blog/comparisons'
)

export const revalidate = 3600

export default function ComparisonsPage() {
  const comparisons = mockBlogPosts.filter(p => p.published && p.tags?.includes('comparison'))

  return (
    <>
      <Navbar />

      <div className="bg-white border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-5">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <ChevronRight size={12} />
            <Link href="/blog" className="hover:text-blue-600">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-brand-text font-medium">Comparisons</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-2">
            AI Tool <span className="text-blue-600">Comparisons</span>
          </h1>
          <p className="text-brand-muted max-w-2xl">
            Can't decide between two AI tools? Our head-to-head comparisons help you pick the right one.
          </p>
          <div className="flex gap-2 mt-6">
            <Link href="/blog" className="text-xs px-3 py-1.5 rounded-full border border-brand-border text-brand-muted hover:border-blue-500 hover:text-blue-600 transition-colors">All</Link>
            <Link href="/blog/tutorials" className="text-xs px-3 py-1.5 rounded-full border border-brand-border text-brand-muted hover:border-blue-500 hover:text-blue-600 transition-colors">Tutorials</Link>
            <Link href="/blog/comparisons" className="text-xs px-3 py-1.5 rounded-full bg-blue-600 text-white font-medium">Comparisons</Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {comparisons.map(post => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white border border-brand-border rounded-xl overflow-hidden hover:border-blue-500 hover:shadow-md transition-all"
            >
              <div className="aspect-[16/9] bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
                <span className="text-4xl opacity-40">⚖️</span>
              </div>
              <div className="p-5">
                <span className="text-[10px] font-medium text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">Comparison</span>
                <h2 className="font-semibold text-brand-text group-hover:text-blue-600 transition-colors leading-snug mt-3 mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-brand-muted line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 mt-4 text-xs text-brand-muted">
                  <span>{post.author}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {comparisons.length === 0 && (
          <div className="text-center py-20">
            <p className="text-brand-muted">No comparisons yet. Check back soon!</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}
