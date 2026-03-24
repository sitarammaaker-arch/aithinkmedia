// app/(site)/blog/page.tsx
import Link from 'next/link'
import { ChevronRight, Clock } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { mockBlogPosts } from '@/lib/mock-data'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'Blog — AI Tools News, Tutorials & Comparisons',
  'Stay updated with the latest AI tool reviews, tutorials, comparisons, and news. Written for Indian and global creators.',
  '/blog'
)

export const revalidate = 3600

export default function BlogPage() {
  const posts = mockBlogPosts.filter(p => p.published)

  return (
    <>
      <Navbar />

      <div className="bg-white border-b border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
          <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-5">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <ChevronRight size={12} />
            <span className="text-brand-text font-medium">Blog</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-2">
            AI Tools <span className="text-blue-600">Blog</span>
          </h1>
          <p className="text-brand-muted max-w-2xl">
            Reviews, tutorials, comparisons, and the latest news from the world of AI tools.
          </p>
          <div className="flex gap-2 mt-6">
            <Link href="/blog" className="text-xs px-3 py-1.5 rounded-full bg-blue-600 text-white font-medium">All</Link>
            <Link href="/blog/tutorials" className="text-xs px-3 py-1.5 rounded-full border border-brand-border text-brand-muted hover:border-blue-500 hover:text-blue-600 transition-colors">Tutorials</Link>
            <Link href="/blog/comparisons" className="text-xs px-3 py-1.5 rounded-full border border-brand-border text-brand-muted hover:border-blue-500 hover:text-blue-600 transition-colors">Comparisons</Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map(post => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white border border-brand-border rounded-xl overflow-hidden hover:border-blue-500 hover:shadow-md transition-all"
            >
              <div className="aspect-[16/9] bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                <span className="text-4xl opacity-40">
                  {post.tags?.includes('comparison') ? '⚖️' : post.tags?.includes('tutorial') ? '📖' : '🤖'}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  {post.tags?.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full capitalize">
                      {tag.replace('-', ' ')}
                    </span>
                  ))}
                </div>
                <h2 className="font-semibold text-brand-text group-hover:text-blue-600 transition-colors leading-snug mb-2">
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

        {posts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-brand-muted">No posts yet. Check back soon!</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}
