// app/(site)/tools/page.tsx
import { Suspense } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ToolCard from '@/components/tools/ToolCard'
import { getTools, getCategories } from '@/lib/queries'
import { buildPageMeta } from '@/lib/seo'
import ToolsFilter from '@/components/tools/ToolsFilter'

export const metadata = buildPageMeta(
  'All AI Tools',
  'Browse 1,200+ AI tools for creators. Filter by category, pricing, and more.',
  '/tools'
)

export const revalidate = 3600

interface PageProps {
  searchParams: Promise<{
    search?: string; category?: string; pricing?: string
    sort?: string; page?: string; featured?: string
  }>
}

export default async function ToolsPage({ searchParams }: PageProps) {
  const sp = await searchParams
  const page = parseInt(sp.page || '1')
  const { tools, count } = await getTools({
    search: sp.search,
    category: sp.category,
    pricing: sp.pricing,
    sort: (sp.sort as any) || 'newest',
    featured: sp.featured === 'true' ? true : undefined,
    page,
    limit: 24,
  })
  const categories = await getCategories()
  const totalPages = Math.ceil((count || 0) / 24)

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-extrabold text-brand-text">
            {sp.search
              ? `Results for "${sp.search}"`
              : sp.category
              ? `${categories.find(c => c.slug === sp.category)?.name || ''} Tools`
              : 'All AI Tools'}
          </h1>
          <p className="text-brand-muted mt-1 text-sm">
            {count || 0} tools found
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar filters */}
          <aside className="lg:col-span-1">
            <Suspense>
              <ToolsFilter categories={categories} searchParams={sp} />
            </Suspense>
          </aside>

          {/* Tool grid */}
          <div className="lg:col-span-3">
            {tools.length === 0 ? (
              <div className="text-center py-20 text-brand-muted">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-lg font-medium">No tools found</p>
                <p className="text-sm mt-1">Try a different search or filter</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
                  {tools.map((tool, i) => (
                    <>
                      <ToolCard key={tool.id} tool={tool} />
                      {/* Ad slot every 12 tools */}
                      {(i + 1) % 12 === 0 && (
                        <div key={`ad-${i}`} className="sm:col-span-2 xl:col-span-3 border-2 border-dashed border-brand-border rounded-xl py-4 text-center text-xs text-brand-muted">
                          📣 Sponsored · Promote your AI tool here
                        </div>
                      )}
                    </>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2">
                    {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => i + 1).map(p => (
                      <a
                        key={p}
                        href={`/tools?${new URLSearchParams({ ...sp, page: String(p) })}`}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${p === page ? 'bg-blue-600 text-white' : 'bg-white border border-brand-border text-brand-muted hover:border-blue-500 hover:text-blue-600'}`}
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
