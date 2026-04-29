import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// Auth handled by middleware

export async function PATCH(req: NextRequest) {
  const { errorId } = await req.json()
  await supabaseAdmin.from('error_logs').update({ resolved: true }).eq('id', errorId)
  return NextResponse.json({ success: true })
}
