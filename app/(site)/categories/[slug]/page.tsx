// app/(site)/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ToolCard from '@/components/tools/ToolCard'
import { getCategoryBySlug, getTools } from '@/lib/queries'
import { mockCategories } from '@/lib/mock-data'
import { buildCategoryMeta } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cat = await getCategoryBySlug(slug)
  if (!cat) return {}
  return buildCategoryMeta(cat)
}

export function generateStaticParams() {
  return mockCategories.map(c => ({ slug: c.slug }))
}

export const revalidate = 3600

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  const { tools } = await getTools({ category: slug, limit: 24 })

  return (
    <>
      <Navbar />

      {/* Category hero */}
      <div className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-5">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <ChevronRight size={12} />
            <Link href="/categories" className="hover:text-blue-600">Categories</Link>
            <ChevronRight size={12} />
            <span className="text-brand-text font-medium">{category.name}</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-3xl">
              {category.icon || '🔧'}
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-text">
                Best {category.name} Tools
              </h1>
              <p className="text-brand-muted text-sm mt-1">
                {category.description || `Discover and compare the best ${category.name} AI tools for creators.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-brand-muted">{tools.length} tools in this category</p>
          <div className="flex gap-2">
            {['newest', 'trending', 'free'].map(s => (
              <Link
                key={s}
                href={`/categories/${slug}?sort=${s}`}
                className="text-xs px-3 py-1.5 rounded-full border border-brand-border bg-white text-brand-muted hover:border-blue-500 hover:text-blue-600 capitalize transition-colors"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
        </div>

        {/* SEO content block */}
        <div className="mt-16 bg-white border border-brand-border rounded-[14px] p-8 prose prose-sm max-w-none">
          <h2 className="font-display text-xl font-bold text-brand-text mb-4">
            Best {category.name} AI Tools in 2026
          </h2>
          <p className="text-brand-muted text-[15px] leading-relaxed">
            {category.description || `Looking for the best ${category.name} tools powered by AI? You've come to the right place. Our curated list of ${category.name} AI tools is updated weekly with new tools, user reviews, and pricing changes. Whether you're a content creator, marketer, or entrepreneur, these tools can supercharge your workflow.`}
          </p>
          <p className="text-brand-muted text-[15px] leading-relaxed mt-4">
            We've tested and reviewed each tool to give you the most accurate information. Filter by pricing (free, freemium, paid) to find tools that match your budget. Many of these tools offer free plans — perfect for creators just getting started.
          </p>
        </div>
      </div>

      <Footer />
    </>
  )
}
