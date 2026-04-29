import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// Auth handled by middleware

export async function PATCH(req: NextRequest) {
  const { reviewId, approved } = await req.json()
  await supabaseAdmin.from('reviews').update({ approved }).eq('id', reviewId)
  return NextResponse.json({ success: true })
}
