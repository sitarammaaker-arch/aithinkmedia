// components/layout/Navbar.tsx
'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Globe, PlusCircle } from 'lucide-react'

const navLinks = [
  { href: '/tools', label: 'Tools' },
  { href: '/categories', label: 'Categories' },
  { href: '/blog', label: 'Blog' },
  { href: '/best-ai-tools', label: 'Best AI Tools' },
  { href: '/submit-tool', label: 'Submit Tool' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lang, setLang] = useState<'en' | 'hi'>('en')

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-brand-text flex-shrink-0">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm">
            🤖
          </span>
          AI Think Media
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map(l => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm text-brand-muted hover:text-brand-text px-3 py-1.5 rounded-lg hover:bg-brand-bg transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-2 ml-auto">
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="btn-ghost text-xs gap-1.5"
          >
            <Globe size={14} />
            {lang === 'en' ? '🇮🇳 हिन्दी' : '🇬🇧 English'}
          </button>
          <Link href="/submit-tool" className="btn-primary">
            <PlusCircle size={14} />
            Submit Tool
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden ml-auto p-1.5 text-brand-muted"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-border bg-white px-4 py-3">
          {navLinks.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="block text-sm text-brand-muted hover:text-brand-text py-2.5 border-b border-brand-border last:border-0"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 mt-3">
            <Link href="/submit-tool" className="btn-primary flex-1 justify-center">
              Submit Tool
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
