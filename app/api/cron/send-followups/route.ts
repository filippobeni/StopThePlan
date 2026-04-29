import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { logError } from '@/lib/error-logger'
import { resend, EMAIL_FROM } from '@/lib/resend'
import { FollowUpEmail } from '@/components/email/follow-up-email'

export const runtime = 'nodejs'
export const maxDuration = 60

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Find submissions where letter was sent > 24 hours ago, follow-up not yet sent
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

  const { data: submissions, error } = await supabaseAdmin
    .from('submissions')
    .select('*')
    .not('letter_sent_at', 'is', null)
    .is('follow_up_sent_at', null)
    .lt('letter_sent_at', cutoff)
    .limit(10)

  if (error) {
    await logError({ stage: 'cron/send-followups/query', error })
    return NextResponse.json({ error: 'Query failed' }, { status: 500 })
  }

  let sent = 0

  for (const submission of submissions || []) {
    try {
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'

      await resend.emails.send({
        from: EMAIL_FROM,
        to: submission.email,
        subject: `Did you get a chance to submit your objection?`,
        react: FollowUpEmail({
          firstName: submission.first_name || 'there',
          applicationRef: submission.application_ref || '',
          reviewUrl: `${appUrl}/review/${submission.id}`,
        }) as React.ReactElement,
      })

      await supabaseAdmin
        .from('submissions')
        .update({ follow_up_sent_at: new Date().toISOString() })
        .eq('id', submission.id)

      sent++
    } catch (err) {
      await logError({ submissionId: submission.id, stage: 'cron/send-followups/send', error: err })
    }
  }

  return NextResponse.json({ sent })
}
