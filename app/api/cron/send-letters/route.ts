import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { logError } from '@/lib/error-logger'
import { resend, EMAIL_FROM } from '@/lib/resend'
import { LetterDeliveryEmail } from '@/components/email/letter-delivery-email'
import { getOrdinal } from '@/lib/utils'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function GET(req: NextRequest) {
  // Verify Vercel cron secret
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Find submissions ready for delivery (completed > 12 minutes ago, not yet sent)
  const cutoff = new Date(Date.now() - 12 * 60 * 1000).toISOString()

  const { data: submissions, error } = await supabaseAdmin
    .from('submissions')
    .select('*')
    .eq('status', 'completed')
    .is('letter_sent_at', null)
    .lt('letter_ready_at', cutoff)
    .limit(10)

  if (error) {
    await logError({ stage: 'cron/send-letters/query', error })
    return NextResponse.json({ error: 'Query failed' }, { status: 500 })
  }

  let sent = 0

  for (const submission of submissions || []) {
    try {
      if (!submission.generated_letter_pdf_path || !submission.generated_letter_docx_path) {
        continue
      }

      // Generate signed URLs (1 hour)
      const [pdfUrl, docxUrl, txtUrl] = await Promise.all([
        supabaseAdmin.storage.from('letters').createSignedUrl(submission.generated_letter_pdf_path, 3600),
        supabaseAdmin.storage.from('letters').createSignedUrl(submission.generated_letter_docx_path, 3600),
        supabaseAdmin.storage.from('letters').createSignedUrl(submission.generated_letter_txt_path, 3600),
      ])

      // Download attachments
      const [pdfData, docxData, txtData] = await Promise.all([
        supabaseAdmin.storage.from('letters').download(submission.generated_letter_pdf_path),
        supabaseAdmin.storage.from('letters').download(submission.generated_letter_docx_path),
        supabaseAdmin.storage.from('letters').download(submission.generated_letter_txt_path),
      ])

      const attachments = []
      if (pdfData.data) {
        const buf = Buffer.from(await pdfData.data.arrayBuffer())
        attachments.push({ filename: 'planning-objection.pdf', content: buf.toString('base64'), type: 'application/pdf' })
      }
      if (docxData.data) {
        const buf = Buffer.from(await docxData.data.arrayBuffer())
        attachments.push({ filename: 'planning-objection.docx', content: buf.toString('base64'), type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })
      }
      if (txtData.data) {
        const buf = Buffer.from(await txtData.data.arrayBuffer())
        attachments.push({ filename: 'planning-objection.txt', content: buf.toString('base64'), type: 'text/plain' })
      }

      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'
      const ordinal = getOrdinal(submission.user_number || 1)

      await resend.emails.send({
        from: EMAIL_FROM,
        to: submission.email,
        subject: `Your planning objection letter is ready — ${submission.application_ref}`,
        react: LetterDeliveryEmail({
          firstName: submission.first_name || 'there',
          applicationRef: submission.application_ref || '',
          councilName: submission.council_name || '',
          submissionId: submission.id,
          userOrdinal: ordinal,
          reviewUrl: `${appUrl}/review/${submission.id}`,
          councilPortalUrl: submission.application_url || null,
        }) as React.ReactElement,
        attachments,
      })

      await supabaseAdmin
        .from('submissions')
        .update({ letter_sent_at: new Date().toISOString() })
        .eq('id', submission.id)

      sent++
    } catch (err) {
      await logError({ submissionId: submission.id, stage: 'cron/send-letters/send', error: err })
    }
  }

  return NextResponse.json({ sent })
}
