import { supabaseAdmin } from './supabase'

export async function logError(params: {
  submissionId?: string
  stage: string
  error: unknown
}) {
  const { submissionId, stage, error } = params
  const errorMessage = error instanceof Error ? error.message : String(error)
  const stackTrace = error instanceof Error ? error.stack || null : null

  await supabaseAdmin.from('error_logs').insert({
    submission_id: submissionId || null,
    stage,
    error_message: errorMessage,
    stack_trace: stackTrace,
  })

  // Alert founder
  const founderEmail = process.env.FOUNDER_EMAIL
  if (founderEmail) {
    try {
      const { resend, EMAIL_FROM } = await import('./resend')
      await resend.emails.send({
        from: EMAIL_FROM,
        to: founderEmail,
        subject: `[StopThePlan ERROR] ${stage}`,
        html: `<p><strong>Stage:</strong> ${stage}</p>
               <p><strong>Submission ID:</strong> ${submissionId || 'N/A'}</p>
               <p><strong>Error:</strong> ${errorMessage}</p>
               <pre>${stackTrace || ''}</pre>`,
      })
    } catch {
      // Don't throw if alert email fails
    }
  }
}
