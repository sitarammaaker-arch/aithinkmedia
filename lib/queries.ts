// lib/queries.ts
import { createClient } from './supabase/server'
import type { Tool, Category, ToolFilters, BlogPost } from '@/types'
import { mockTools, mockCategories, mockBlogPosts } from './mock-data'

// ── TOOLS ──────────────────────────────────────────────

export async function getTools(filters: ToolFilters = {}) {
  try {
    const supabase = await createClient()
    const {
      category, pricing, search, featured,
      sort = 'newest', page = 1, limit = 24,
    } = filters

    let query = supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon), tags:tool_tags(tag:tags(id, name, slug))`, { count: 'exact' })

    if (category) {
      // First get category_id, then filter tools by it
      const { data: cat } = await supabase.from('categories').select('id').eq('slug', category).single()
      if (cat) query = query.eq('category_id', cat.id)
    }
    if (pricing) query = query.eq('pricing', pricing)
    if (featured !== undefined) query = query.eq('featured', featured)
    if (search) query = query.ilike('name', `%${search}%`)

    switch (sort) {
      case 'trending': query = query.order('monthly_visits', { ascending: false }); break
      case 'rating': query = query.order('rating', { ascending: false }); break
      case 'name': query = query.order('name', { ascending: true }); break
      default: query = query.order('created_at', { ascending: false })
    }

    const from = (page - 1) * limit
    query = query.range(from, from + limit - 1)

    const { data, error, count } = await query
    if (error) throw error
    return { tools: data as Tool[], count }
  } catch {
    // Fallback to mock data
    let tools = [...mockTools]
    const { category, pricing, search, sort = 'newest', page = 1, limit = 24 } = filters
    if (category) tools = tools.filter(t => t.category?.slug === category)
    if (pricing) tools = tools.filter(t => t.pricing === pricing)
    if (search) tools = tools.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    if (filters.featured !== undefined) tools = tools.filter(t => t.featured === filters.featured)
    switch (sort) {
      case 'trending': tools.sort((a, b) => (b.monthly_visits || 0) - (a.monthly_visits || 0)); break
      case 'rating': tools.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break
      case 'name': tools.sort((a, b) => a.name.localeCompare(b.name)); break
      default: tools.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }
    const from = (page - 1) * limit
    return { tools: tools.slice(from, from + limit), count: tools.length }
  }
}

export async function getToolBySlug(slug: string): Promise<Tool | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon), tags:tool_tags(tag:tags(id, name, slug))`)
      .eq('slug', slug)
      .single()
    if (error) throw error
    return data as Tool
  } catch {
    return mockTools.find(t => t.slug === slug) || null
  }
}

export async function getFeaturedTools(limit = 6): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .eq('featured', true)
      .order('monthly_visits', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    return mockTools.filter(t => t.featured).slice(0, limit)
  }
}

export async function getTrendingTools(limit = 10): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .order('monthly_visits', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    return [...mockTools].sort((a, b) => (b.monthly_visits || 0) - (a.monthly_visits || 0)).slice(0, limit)
  }
}

export async function getLatestTools(limit = 6): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    return mockTools.slice(-limit).reverse()
  }
}

export async function getAlternatives(toolId: string, categoryId: string, limit = 4): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .eq('category_id', categoryId)
      .neq('id', toolId)
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    return mockTools.filter(t => t.category_id === categoryId && t.id !== toolId).slice(0, limit)
  }
}

export async function getFreeTools(limit = 24): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .in('pricing', ['free', 'freemium'])
      .order('monthly_visits', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    return mockTools.filter(t => t.pricing === 'free' || t.pricing === 'freemium').slice(0, limit)
  }
}

export async function getToolsForYouTube(limit = 24): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .or('name.ilike.%video%,description.ilike.%youtube%,description.ilike.%creator%')
      .order('monthly_visits', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    return mockTools.filter(t =>
      t.name.toLowerCase().includes('video') ||
      t.description.toLowerCase().includes('youtube') ||
      t.description.toLowerCase().includes('creator')
    ).slice(0, limit)
  }
}

export async function searchTools(query: string, limit = 10): Promise<Tool[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('tools')
      .select(`*, category:categories(id, name, slug, icon)`)
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
      .limit(limit)
    if (error) throw error
    return (data || []) as Tool[]
  } catch {
    const q = query.toLowerCase()
    return mockTools.filter(t =>
      t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    ).slice(0, limit)
  }
}

export async function getAllToolSlugs(): Promise<string[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('tools').select('slug')
    if (error) throw error
    return (data || []).map(t => t.slug)
  } catch {
    return mockTools.map(t => t.slug)
  }
}

// ── CATEGORIES ──────────────────────────────────────────

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true })
    if (error) throw error
    return (data || []) as Category[]
  } catch {
    return mockCategories
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single()
    if (error) throw error
    return data as Category
  } catch {
    return mockCategories.find(c => c.slug === slug) || null
  }
}

export async function getAllCategorySlugs(): Promise<string[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('categories').select('slug')
    if (error) throw error
    return (data || []).map(c => c.slug)
  } catch {
    return mockCategories.map(c => c.slug)
  }
}

// ── BLOG ──────────────────────────────────────────────

export async function getBlogPosts(limit = 12): Promise<BlogPost[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data || []) as BlogPost[]
  } catch {
    return mockBlogPosts.filter(p => p.published).slice(0, limit)
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()
    if (error) throw error
    return data as BlogPost
  } catch {
    return mockBlogPosts.find(p => p.slug === slug && p.published) || null
  }
}
