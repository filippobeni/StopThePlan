import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET() {
  const { count } = await supabaseAdmin
    .from('submissions')
    .select('*', { count: 'exact', head: true })

  return NextResponse.json({ nextUserNumber: (count || 0) + 1 })
}
