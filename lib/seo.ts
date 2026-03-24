// lib/seo.ts
import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from './utils'

export function buildToolMeta(tool: {
  name: string; description: string; slug: string; pricing: string; logo_url?: string
}): Metadata {
  const title = `${tool.name} — AI Tool Review, Features & Pricing | ${SITE_NAME}`
  const description = `${tool.description.slice(0, 155)}... Reviews, features, pricing, alternatives & more.`
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/tools/${tool.slug}`,
      siteName: SITE_NAME,
      images: tool.logo_url ? [{ url: tool.logo_url, width: 400, height: 400 }] : [],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: `${SITE_URL}/tools/${tool.slug}` },
  }
}

export function buildCategoryMeta(category: {
  name: string; slug: string; description?: string
}): Metadata {
  const title = `Best ${category.name} Tools in 2026 — Ranked & Reviewed | ${SITE_NAME}`
  const description = category.description || `Discover the best ${category.name} AI tools. Reviewed, ranked, and tested for creators in India and globally.`
  return {
    title,
    description,
    openGraph: { title, description, url: `${SITE_URL}/categories/${category.slug}`, siteName: SITE_NAME, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
    alternates: { canonical: `${SITE_URL}/categories/${category.slug}` },
  }
}

export function buildPageMeta(title: string, description: string, path: string): Metadata {
  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: `${SITE_URL}${path}`, siteName: SITE_NAME, type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description },
    alternates: { canonical: `${SITE_URL}${path}` },
  }
}

export function buildToolSchema(tool: {
  name: string; description: string; slug: string; website_url: string
  logo_url?: string; rating?: number; review_count?: number; pricing: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description,
    url: tool.website_url,
    image: tool.logo_url,
    applicationCategory: 'AIApplication',
    offers: {
      '@type': 'Offer',
      price: tool.pricing === 'free' ? '0' : undefined,
      priceCurrency: 'USD',
      availability: 'https://schema.org/OnlineOnly',
    },
    aggregateRating: tool.rating ? {
      '@type': 'AggregateRating',
      ratingValue: tool.rating,
      reviewCount: tool.review_count || 1,
    } : undefined,
  }
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}
