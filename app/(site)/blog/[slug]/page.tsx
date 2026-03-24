// app/(site)/blog/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Clock, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { mockBlogPosts } from '@/lib/mock-data'
import { buildPageMeta } from '@/lib/seo'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = mockBlogPosts.find(p => p.slug === slug && p.published)
  if (!post) return {}
  return buildPageMeta(post.title, post.excerpt, `/blog/${post.slug}`)
}

export function generateStaticParams() {
  return mockBlogPosts.filter(p => p.published).map(p => ({ slug: p.slug }))
}

export const revalidate = 3600

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = mockBlogPosts.find(p => p.slug === slug && p.published)
  if (!post) notFound()

  const relatedPosts = mockBlogPosts.filter(p => p.id !== post.id && p.published).slice(0, 3)

  return (
    <>
      <Navbar />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <Link href="/blog" className="hover:text-blue-600">Blog</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium truncate max-w-[200px]">{post.title}</span>
        </nav>

        <header className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            {post.tags?.slice(0, 3).map(tag => (
              <span key={tag} className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full capitalize">
                {tag.replace('-', ' ')}
              </span>
            ))}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-brand-muted leading-relaxed">{post.excerpt}</p>
          <div className="flex items-center gap-4 mt-6 text-sm text-brand-muted">
            <span className="font-medium text-brand-text">{post.author}</span>
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
        </header>

        <div className="prose prose-lg max-w-none text-brand-muted">
          {post.content.split('\n\n').map((block, i) => {
            if (block.startsWith('## ')) {
              return <h2 key={i} className="font-display text-xl font-bold text-brand-text mt-8 mb-3">{block.replace('## ', '')}</h2>
            }
            return <p key={i} className="mb-4 leading-relaxed">{block}</p>
          })}
        </div>

        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-10 border-t border-brand-border">
            <h2 className="font-display text-xl font-bold text-brand-text mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPosts.map(rp => (
                <Link
                  key={rp.id}
                  href={`/blog/${rp.slug}`}
                  className="group bg-white border border-brand-border rounded-xl p-4 hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-sm text-brand-text group-hover:text-blue-600 transition-colors leading-snug mb-2">
                    {rp.title}
                  </h3>
                  <p className="text-xs text-brand-muted line-clamp-2">{rp.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-blue-600 font-medium hover:underline">
            <ArrowLeft size={14} /> Back to all articles
          </Link>
        </div>
      </article>

      <Footer />
    </>
  )
}
