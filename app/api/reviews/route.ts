import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { submissionId, rating, reviewText, stage } = await req.json()

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Invalid rating' }, { status: 400 })
    }

    // Get submission to pull name/council
    const { data: submission } = submissionId
      ? await supabaseAdmin
          .from('submissions')
          .select('first_name, council_name')
          .eq('id', submissionId)
          .single()
      : { data: null }

    await supabaseAdmin.from('reviews').insert({
      submission_id: submissionId || null,
      rating,
      review_text: reviewText || null,
      first_name: submission?.first_name || null,
      council_name: submission?.council_name || null,
      stage: stage || 'processing_page',
      approved: true,
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to save review' }, { status: 500 })
  }
}
