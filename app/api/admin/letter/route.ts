import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// Auth handled by middleware

export async function GET(req: NextRequest) {

  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const { data: submission } = await supabaseAdmin
    .from('submissions')
    .select('generated_letter_pdf_path')
    .eq('id', id)
    .single()

  if (!submission?.generated_letter_pdf_path) {
    return NextResponse.json({ error: 'No letter found' }, { status: 404 })
  }

  const { data: signedUrl } = await supabaseAdmin.storage
    .from('letters')
    .createSignedUrl(submission.generated_letter_pdf_path, 3600)

  if (!signedUrl?.signedUrl) {
    return NextResponse.json({ error: 'Could not generate URL' }, { status: 500 })
  }

  return NextResponse.redirect(signedUrl.signedUrl)
}
