// components/tools/ToolsFilter.tsx
'use client'
import { useRouter, usePathname } from 'next/navigation'
import { SlidersHorizontal } from 'lucide-react'
import type { Category } from '@/types'

interface Props {
  categories: Category[]
  searchParams: Record<string, string | undefined>
}

export default function ToolsFilter({ categories, searchParams }: Props) {
  const router = useRouter()
  const pathname = usePathname()

  const update = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams as Record<string, string>)
    if (value) params.set(key, value)
    else params.delete(key)
    params.delete('page')
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="bg-white border border-brand-border rounded-[14px] p-5 space-y-6 sticky top-20">
      <div className="flex items-center gap-2 font-semibold text-brand-text text-sm">
        <SlidersHorizontal size={16} />
        Filters
      </div>

      {/* Sort */}
      <div>
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wide block mb-2">Sort by</label>
        <div className="space-y-1">
          {[['newest', 'Newest'], ['trending', 'Trending'], ['rating', 'Top Rated'], ['name', 'A–Z']].map(([val, label]) => (
            <button
              key={val}
              onClick={() => update('sort', val)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${searchParams.sort === val || (!searchParams.sort && val === 'newest') ? 'bg-blue-50 text-blue-700 font-medium' : 'text-brand-muted hover:bg-brand-bg'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div>
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wide block mb-2">Pricing</label>
        <div className="space-y-1">
          {[['', 'All Pricing'], ['free', '🟢 Free'], ['freemium', '🔵 Freemium'], ['paid', '🟣 Paid']].map(([val, label]) => (
            <button
              key={val}
              onClick={() => update('pricing', val || null)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${searchParams.pricing === val || (!searchParams.pricing && val === '') ? 'bg-blue-50 text-blue-700 font-medium' : 'text-brand-muted hover:bg-brand-bg'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wide block mb-2">Category</label>
        <div className="space-y-1 max-h-64 overflow-y-auto">
          <button
            onClick={() => update('category', null)}
            className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${!searchParams.category ? 'bg-blue-50 text-blue-700 font-medium' : 'text-brand-muted hover:bg-brand-bg'}`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => update('category', cat.slug)}
              className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${searchParams.category === cat.slug ? 'bg-blue-50 text-blue-700 font-medium' : 'text-brand-muted hover:bg-brand-bg'}`}
            >
              <span>{cat.name}</span>
              {cat.tool_count !== undefined && (
                <span className="text-[10px] text-brand-muted">{cat.tool_count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Clear filters */}
      {(searchParams.category || searchParams.pricing || searchParams.sort) && (
        <button
          onClick={() => router.push(pathname)}
          className="w-full text-sm text-red-500 hover:text-red-700 text-center py-1"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
