import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { supabaseAdmin } from '@/lib/supabase'
import { logError } from '@/lib/error-logger'
import { generateLetterPDF } from '@/lib/pdf'
import { generateLetterDOCX } from '@/lib/docx'
import { extractPdfText } from '@/lib/extract-pdf-text'
import { SYSTEM_PROMPT, buildUserMessage } from '@/lib/claude-prompt'
import { resend, EMAIL_FROM } from '@/lib/resend'
import { ConfirmationEmail } from '@/components/email/confirmation-email'

export const runtime = 'nodejs'
export const maxDuration = 300

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

async function generateWithRetry(userMessage: string): Promise<string> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-5',
        max_tokens: 1500,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMessage }],
      })
      const content = response.content[0]
      if (content.type !== 'text') throw new Error('Unexpected response type')
      return content.text
    } catch (err) {
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 10000))
        continue
      }
      throw err
    }
  }
  throw new Error('Generation failed after retries')
}

export async function POST(req: NextRequest) {
  // Validate internal secret
  const secret = req.headers.get('x-internal-secret')
  if (secret !== (process.env.INTERNAL_SECRET || '')) {
    // Also allow from same origin (Vercel cron)
    const authHeader = req.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  let submissionId: string | undefined

  try {
    const { submissionId: sid } = await req.json()
    submissionId = sid

    if (!submissionId) return NextResponse.json({ error: 'Missing submissionId' }, { status: 400 })

    // Fetch submission
    const { data: submission, error: fetchError } = await supabaseAdmin
      .from('submissions')
      .select('*')
      .eq('id', submissionId)
      .single()

    if (fetchError || !submission) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 })
    }

    // Send confirmation email immediately
    try {
      await resend.emails.send({
        from: EMAIL_FROM,
        to: submission.email,
        subject: `We've received your objection request — ${submission.application_ref}`,
        react: ConfirmationEmail({
          firstName: submission.first_name || 'there',
          applicationRef: submission.application_ref || '',
          councilName: submission.council_name || '',
          email: submission.email,
        }) as React.ReactElement,
      })
    } catch (emailErr) {
      await logError({ submissionId, stage: 'generate-letter/confirmation-email', error: emailErr })
    }

    // Extract PDF text
    let applicationPdfText: string | null = null
    let localPlanPdfText: string | null = null

    if (submission.application_pdf_path) {
      try {
        const { data: fileData } = await supabaseAdmin.storage
          .from('uploads')
          .download(submission.application_pdf_path)
        if (fileData) {
          const buffer = await fileData.arrayBuffer()
          applicationPdfText = await extractPdfText(buffer, 8000)
        }
      } catch (err) {
        await logError({ submissionId, stage: 'generate-letter/extract-application-pdf', error: err })
      }
    }

    if (submission.local_plan_pdf_path) {
      try {
        const { data: fileData } = await supabaseAdmin.storage
          .from('uploads')
          .download(submission.local_plan_pdf_path)
        if (fileData) {
          const buffer = await fileData.arrayBuffer()
          localPlanPdfText = await extractPdfText(buffer, 12000)
        }
      } catch (err) {
        await logError({ submissionId, stage: 'generate-letter/extract-local-plan-pdf', error: err })
      }
    }

    // Build and send Claude prompt
    const today = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

    const userMessage = buildUserMessage({
      councilName: submission.council_name || '',
      applicationRef: submission.application_ref || '',
      applicationUrl: submission.application_url,
      firstName: submission.first_name || '',
      lastName: submission.last_name || '',
      address: submission.address || '',
      concerns: submission.concerns || [],
      concernDetails: (submission.concern_details as Record<string, string>) || {},
      additionalNotes: submission.additional_notes,
      applicationPdfText,
      localPlanPdfText,
      today,
    })

    let letterText: string
    try {
      letterText = await generateWithRetry(userMessage)
    } catch (claudeErr) {
      await logError({ submissionId, stage: 'generate-letter/claude', error: claudeErr })
      // Send user the delay email
      await resend.emails.send({
        from: EMAIL_FROM,
        to: submission.email,
        subject: `Update on your objection letter — ${submission.application_ref}`,
        html: `<p>Hi ${submission.first_name || 'there'},</p>
               <p>We're putting the finishing touches on your letter — you'll receive it within the hour.</p>
               <p>Apologies for the short delay.</p>
               <p>— The StopThePlan team</p>`,
      }).catch(() => {})
      await supabaseAdmin
        .from('submissions')
        .update({ status: 'failed' })
        .eq('id', submissionId)
      return NextResponse.json({ error: 'Letter generation failed' }, { status: 500 })
    }

    // Generate files
    const pdfBytes = await generateLetterPDF(letterText, submissionId)
    const docxBuffer = await generateLetterDOCX(letterText)
    const txtContent = letterText

    // Store files in Supabase Storage
    const basePath = `letters/${submissionId}`

    await Promise.all([
      supabaseAdmin.storage
        .from('letters')
        .upload(`${basePath}/letter.pdf`, pdfBytes, { contentType: 'application/pdf', upsert: true }),
      supabaseAdmin.storage
        .from('letters')
        .upload(`${basePath}/letter.docx`, docxBuffer, {
          contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          upsert: true,
        }),
      supabaseAdmin.storage
        .from('letters')
        .upload(`${basePath}/letter.txt`, Buffer.from(txtContent, 'utf-8'), {
          contentType: 'text/plain',
          upsert: true,
        }),
    ])

    // Update submission
    await supabaseAdmin
      .from('submissions')
      .update({
        status: 'completed',
        generated_letter_pdf_path: `${basePath}/letter.pdf`,
        generated_letter_docx_path: `${basePath}/letter.docx`,
        generated_letter_txt_path: `${basePath}/letter.txt`,
        letter_ready_at: new Date().toISOString(),
      })
      .eq('id', submissionId)

    return NextResponse.json({ success: true })
  } catch (err) {
    await logError({ submissionId, stage: 'generate-letter', error: err })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
