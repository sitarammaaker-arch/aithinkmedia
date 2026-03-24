// components/tools/SearchBar.tsx
'use client'
import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { mockTools } from '@/lib/mock-data'

const QUICK_TAGS = ['🎬 Video AI', '✍️ AI Writing', '🎨 Image Gen', '🔊 Voice AI', '💻 Coding', '🎵 Music AI']

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const results = query.length >= 2
    ? mockTools.filter(t =>
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : []

  return (
    <div className="w-full max-w-xl mx-auto mb-6">
      <div className="relative">
        <div className="flex items-center gap-2 bg-white border-2 border-gray-200 focus-within:border-blue-500 rounded-full px-5 py-2 shadow-lg shadow-blue-500/10 transition-all">
          <Search size={18} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(true) }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            placeholder="Search AI tools... e.g. video generator, voiceover"
            className="flex-1 outline-none text-[15px] text-gray-900 placeholder:text-gray-400 bg-transparent"
            autoComplete="off"
          />
          {query && (
            <button onClick={() => { setQuery(''); setOpen(false) }} className="text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
          <button className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-blue-700 transition-colors flex-shrink-0">
            Search
          </button>
        </div>

        {open && results.length > 0 && (
          <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-20">
            {results.map(tool => (
              <a key={tool.id} href={tool.website_url} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors">
                <span className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-base flex-shrink-0">
                  {tool.category?.icon || '🤖'}
                </span>
                <div>
                  <div className="text-sm font-medium text-gray-900">{tool.name}</div>
                  <div className="text-xs text-gray-400">{tool.category?.name}</div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 justify-center mt-4">
        {QUICK_TAGS.map(tag => (
          <button key={tag} onClick={() => setQuery(tag.replace(/^[^\s]+\s/, ''))}
            className="text-[13px] text-gray-500 bg-white border border-gray-200 rounded-full px-3.5 py-1 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all">
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}
