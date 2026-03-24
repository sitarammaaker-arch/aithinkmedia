// app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { searchTools } from '@/lib/queries'

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || ''
  const limit = parseInt(req.nextUrl.searchParams.get('limit') || '10')

  if (q.length < 2) return NextResponse.json({ tools: [] })

  try {
    const tools = await searchTools(q, limit)
    return NextResponse.json({ tools }, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' }
    })
  } catch (err) {
    return NextResponse.json({ tools: [], error: 'Search failed' }, { status: 500 })
  }
}
