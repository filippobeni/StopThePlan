import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// Auth handled by middleware

export async function POST(req: NextRequest) {
  const { submissionId } = await req.json()

  await supabaseAdmin
    .from('submissions')
    .update({ status: 'processing', letter_ready_at: null })
    .eq('id', submissionId)

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'
  await fetch(`${appUrl}/api/generate-letter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-internal-secret': process.env.INTERNAL_SECRET || '',
    },
    body: JSON.stringify({ submissionId }),
  })

  return NextResponse.json({ success: true })
}
