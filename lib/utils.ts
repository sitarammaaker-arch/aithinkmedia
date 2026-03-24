// lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
}

export function getPricingColor(pricing: string) {
  switch (pricing) {
    case 'free': return 'bg-green-50 text-green-800 border-green-200'
    case 'freemium': return 'bg-blue-50 text-blue-800 border-blue-200'
    case 'paid': return 'bg-purple-50 text-purple-800 border-purple-200'
    default: return 'bg-gray-50 text-gray-700 border-gray-200'
  }
}

export function getPricingLabel(pricing: string) {
  switch (pricing) {
    case 'free': return 'Free'
    case 'freemium': return 'Freemium'
    case 'paid': return 'Paid'
    default: return pricing
  }
}

export const SITE_URL = 'https://www.aithinkmedia.com'
export const SITE_NAME = 'AI Think Media'
export const SITE_DESCRIPTION = 'Discover 1,200+ AI tools for Indian and global creators. Find the best AI tools for video, writing, voice, image generation, and more.'
