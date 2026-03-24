// components/tools/ToolCard.tsx
import { ExternalLink, Star } from 'lucide-react'
import type { Tool } from '@/types'

interface ToolCardProps {
  tool: Tool
}

export default function ToolCard({ tool }: ToolCardProps) {
  const pricingStyles: Record<string, string> = {
    free: 'bg-green-50 text-green-800 border border-green-200',
    freemium: 'bg-blue-50 text-blue-800 border border-blue-200',
    paid: 'bg-purple-50 text-purple-800 border border-purple-200',
  }
  const pricingLabels: Record<string, string> = { free: 'Free', freemium: 'Freemium', paid: 'Paid' }

  return (
    <div className={`relative bg-white border rounded-xl p-5 hover:shadow-lg hover:border-gray-300 transition-all duration-200 ${tool.featured ? 'border-amber-300' : 'border-gray-200'}`}>
      {tool.featured && (
        <span className="absolute top-3 right-3 text-[10px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
          ⭐ Featured
        </span>
      )}

      <div className="flex items-start gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-xl flex-shrink-0">
          {tool.category?.icon || '🤖'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-bold text-gray-900 leading-tight">{tool.name}</div>
          <div className="text-[11px] text-gray-400 mt-0.5 flex items-center gap-2">
            {tool.category?.name}
            {tool.rating && (
              <span className="inline-flex items-center gap-0.5 text-amber-500">
                <Star size={10} fill="currentColor" />
                {tool.rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2 mb-3">
        {tool.description}
      </p>

      {tool.tags && tool.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {tool.tags.slice(0, 3).map(t => (
            <span key={t.id} className="text-[10px] text-gray-400 bg-gray-50 border border-gray-200 rounded px-1.5 py-0.5">
              {t.name}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${pricingStyles[tool.pricing] || pricingStyles.free}`}>
          {pricingLabels[tool.pricing] || 'Free'}
        </span>
        <a
          href={tool.website_url}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-1 text-[12px] font-medium text-blue-600 hover:text-blue-700"
        >
          {tool.pricing === 'paid' ? 'Visit Site' : 'Try Free'} <ExternalLink size={11} />
        </a>
      </div>
    </div>
  )
}
