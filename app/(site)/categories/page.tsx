// app/(site)/categories/page.tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { mockCategories } from '@/lib/mock-data'
import { buildPageMeta } from '@/lib/seo'

export const metadata = buildPageMeta(
  'All AI Tool Categories',
  'Browse 48 categories of AI tools — from video AI and writing to voice cloning and coding. Find the perfect AI tool for your workflow.',
  '/categories'
)

export const revalidate = 3600

export default function CategoriesPage() {
  const categories = mockCategories

  return (
    <>
      <Navbar />

      <div className="bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-5">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <ChevronRight size={12} />
            <span className="text-brand-text font-medium">Categories</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-2">
            Browse AI Tools by <span className="text-blue-600">Category</span>
          </h1>
          <p className="text-brand-muted max-w-2xl">
            Explore {categories.length} categories of AI tools. Each category is curated and updated weekly with new tools, reviews, and pricing.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}`}
              className="group bg-white border border-brand-border rounded-xl p-6 hover:border-blue-500 hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl flex-shrink-0">
                  {cat.icon || '🔧'}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-brand-text group-hover:text-blue-600 transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-brand-muted mt-1">
                    {cat.tool_count} tools available
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium mt-3">
                    Browse tools <ChevronRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 bg-white border border-brand-border rounded-[14px] p-8 prose prose-sm max-w-none">
          <h2 className="font-display text-xl font-bold text-brand-text mb-4">
            Find the Right AI Tool for Your Needs
          </h2>
          <p className="text-brand-muted text-[15px] leading-relaxed">
            With over 1,200 AI tools in our directory, finding the right one can be overwhelming. That's why we've organized every tool into carefully curated categories. Whether you need AI for video creation, writing, voice cloning, image generation, or coding — we've got you covered.
          </p>
          <p className="text-brand-muted text-[15px] leading-relaxed mt-4">
            Each category page includes detailed reviews, pricing comparisons, and our expert picks. We update our listings weekly to ensure you always have access to the latest and best AI tools available.
          </p>
        </div>
      </div>

      <Footer />
    </>
  )
}
