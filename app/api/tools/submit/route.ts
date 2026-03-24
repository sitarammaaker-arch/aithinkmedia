// app/api/tools/submit/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, website_url, description, category, pricing, submitter_email } = body

    if (!name || !website_url || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const supabase = await createClient()
    const { error } = await supabase.from('tool_submissions').insert({
      name, website_url, description, category,
      pricing: pricing?.toLowerCase(),
      submitter_email,
      status: 'pending',
    })

    if (error) throw error

    return NextResponse.json({ success: true, message: 'Tool submitted successfully' })
  } catch (err) {
    console.error('Submit tool error:', err)
    return NextResponse.json({ error: 'Submission failed' }, { status: 500 })
  }
}
