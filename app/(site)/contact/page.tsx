// app/(site)/contact/page.tsx
'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <nav className="flex items-center gap-1.5 text-xs text-brand-muted mb-6">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={12} />
          <span className="text-brand-text font-medium">Contact</span>
        </nav>

        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-text mb-3">
            Get in <span className="text-blue-600">Touch</span>
          </h1>
          <p className="text-brand-muted max-w-lg mx-auto">
            Have a question, suggestion, or business inquiry? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {[
            { icon: Mail, title: 'Email', desc: 'hello@aithinkmedia.com', sub: 'We reply within 24 hours' },
            { icon: MapPin, title: 'Location', desc: 'India', sub: 'Serving creators globally' },
            { icon: MessageCircle, title: 'Social', desc: '@aithinkmedia', sub: 'DM us anytime' },
          ].map(item => (
            <div key={item.title} className="bg-white border border-brand-border rounded-xl p-6 text-center">
              <item.icon size={24} className="text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-brand-text">{item.title}</h3>
              <p className="text-sm text-brand-text mt-1">{item.desc}</p>
              <p className="text-xs text-brand-muted mt-0.5">{item.sub}</p>
            </div>
          ))}
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-[14px] p-8 text-center">
            <div className="text-4xl mb-3">✅</div>
            <h2 className="font-display text-xl font-bold text-green-800 mb-2">Message Sent!</h2>
            <p className="text-green-700 text-sm">Thanks for reaching out. We'll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border border-brand-border rounded-[14px] p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-brand-text mb-1.5">Name *</label>
                <input name="name" required className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-text mb-1.5">Email *</label>
                <input name="email" type="email" required className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Subject *</label>
              <select name="subject" required className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500">
                <option value="">Select a topic</option>
                <option value="general">General Inquiry</option>
                <option value="tool-submission">Tool Submission</option>
                <option value="advertising">Advertising</option>
                <option value="partnership">Partnership</option>
                <option value="bug-report">Bug Report</option>
                <option value="feedback">Feedback</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-text mb-1.5">Message *</label>
              <textarea name="message" required rows={5} className="w-full border border-brand-border rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-blue-500 resize-none" placeholder="Tell us what's on your mind..." />
            </div>
            <button type="submit" className="w-full btn-primary py-3 rounded-lg text-[15px] justify-center">
              Send Message
            </button>
          </form>
        )}
      </div>

      <Footer />
    </>
  )
}
