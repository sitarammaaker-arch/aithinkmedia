// types/index.ts

export interface Tool {
  id: string
  name: string
  slug: string
  description: string
  long_description?: string
  category_id: string
  category?: Category
  pricing: 'free' | 'freemium' | 'paid'
  website_url: string
  logo_url?: string
  featured: boolean
  verified: boolean
  rating?: number
  review_count?: number
  monthly_visits?: number
  tags?: Tag[]
  pros?: string[]
  cons?: string[]
  use_cases?: string[]
  pricing_details?: PricingPlan[]
  faqs?: FAQ[]
  alternatives?: Tool[]
  affiliate_url?: string
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  name_hindi?: string
  slug: string
  description?: string
  icon?: string
  color?: string
  tool_count?: number
  created_at: string
}

export interface Tag {
  id: string
  name: string
  slug: string
}

export interface Review {
  id: string
  tool_id: string
  user_name: string
  rating: number
  comment: string
  created_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  cover_image?: string
  published: boolean
  tags?: string[]
  tools_mentioned?: string[]
  created_at: string
  updated_at: string
}

export interface PricingPlan {
  name: string
  price: string
  features: string[]
  cta: string
  highlighted?: boolean
}

export interface FAQ {
  question: string
  answer: string
}

export interface SearchResult {
  tools: Tool[]
  categories: Category[]
  total: number
}

export interface ToolFilters {
  category?: string
  pricing?: string
  tags?: string[]
  search?: string
  featured?: boolean
  sort?: 'newest' | 'trending' | 'rating' | 'name'
  page?: number
  limit?: number
}
