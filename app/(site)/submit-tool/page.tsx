// app/(site)/submit-tool/page.tsx
'use client'
import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function SubmitToolPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    try {
      await fetch('/api/tools/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      setSubmitted(true)
    } catch {}
    setLoading(false)
  }

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-3">
            Submit Your AI Tool
          </h1>
          <p className="text-brand-muted">
            Get your AI tool listed in front of 50,000+ monthly creators. Free submissions reviewed within 48 hours.
          </p>
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-[14px] p-8 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h2 className="font-display text-xl font-bold text-green-800 mb-2">Submission Received!</h2>
            <p className="text-green-700 text-sm">We'll review your tool within 48 hours and notify you at your email.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-brand-border rounded-[14px] p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Tool Name *</label>
              <input name="name" required className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" placeholder="e.g. ChatGPT" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Website URL *</label>
              <input name="website_url" type="url" required className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" placeholder="https://your-tool.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Category *</label>
              <select name="category" required className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500">
                <option value="">Select a category</option>
                {['Video AI', 'AI Writing', 'Image Generation', 'Voice & TTS', 'Coding AI', 'Music Generation', 'Analytics', 'Chatbots', 'Social Media AI'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Pricing *</label>
              <div className="flex gap-3">
                {['Free', 'Freemium', 'Paid'].map(p => (
                  <label key={p} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="pricing" value={p.toLowerCase()} required className="accent-blue-600" />
                    <span className="text-sm text-brand-text">{p}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Description *</label>
              <textarea name="description" required rows={4} className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 resize-none" placeholder="Describe what your tool does in 2-3 sentences..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Your Email</label>
              <input name="submitter_email" type="email" className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500" placeholder="you@example.com (for submission updates)" />
            </div>
            <button type="submit" disabled={loading} className="w-full btn-primary py-3 rounded-lg text-[15px] justify-center">
              {loading ? 'Submitting...' : 'Submit Tool for Review →'}
            </button>
            <p className="text-xs text-brand-muted text-center">Free submissions reviewed within 48 hours. Featured placements available.</p>
          </form>
        )}
      </div>
      <Footer />
    </>
  )
}
