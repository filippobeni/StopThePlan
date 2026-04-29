import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { logError } from '@/lib/error-logger'
import { stripe } from '@/lib/stripe'

const FREE_USER_THRESHOLD = 3
const MAX_APPLICATION_PDF_SIZE = 20 * 1024 * 1024 // 20MB
const MAX_LOCAL_PLAN_PDF_SIZE = 50 * 1024 * 1024 // 50MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const rawData = formData.get('data') as string
    const applicationPdfFile = formData.get('applicationPdf') as File | null
    const localPlanPdfFile = formData.get('localPlanPdf') as File | null

    if (!rawData) return NextResponse.json({ error: 'Missing form data' }, { status: 400 })

    const data = JSON.parse(rawData)
    const {
      applicationRef,
      councilName,
      applicationUrl,
      concerns,
      concernDetails,
      additionalNotes,
      firstName,
      lastName,
      address,
      email,
      preRating,
      preReviewText,
    } = data

    // Validate required fields
    if (!applicationRef || !councilName || !email || !firstName || !lastName || !address) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Validate file sizes
    if (applicationPdfFile && applicationPdfFile.size > MAX_APPLICATION_PDF_SIZE) {
      return NextResponse.json({ error: 'Application PDF must be under 20MB' }, { status: 400 })
    }
    if (localPlanPdfFile && localPlanPdfFile.size > MAX_LOCAL_PLAN_PDF_SIZE) {
      return NextResponse.json({ error: 'Local Plan PDF must be under 50MB' }, { status: 400 })
    }

    // Get next user number
    const { count } = await supabaseAdmin
      .from('submissions')
      .select('*', { count: 'exact', head: true })
    const userNumber = (count || 0) + 1
    const isFreeUser = userNumber <= FREE_USER_THRESHOLD

    // Create submission record
    const { data: submission, error: insertError } = await supabaseAdmin
      .from('submissions')
      .insert({
        email,
        first_name: firstName,
        last_name: lastName,
        address,
        council_name: councilName,
        application_ref: applicationRef,
        application_url: applicationUrl || null,
        concerns: concerns || [],
        concern_details: concernDetails || {},
        additional_notes: additionalNotes || null,
        is_free_user: isFreeUser,
        user_number: userNumber,
        status: 'pending',
        stripe_payment_status: isFreeUser ? 'unpaid' : 'unpaid',
      })
      .select()
      .single()

    if (insertError || !submission) {
      await logError({ stage: 'submit-form/insert', error: insertError })
      return NextResponse.json({ error: 'Failed to create submission' }, { status: 500 })
    }

    const submissionId = submission.id

    // Upload PDFs to Supabase Storage
    let applicationPdfPath: string | null = null
    let localPlanPdfPath: string | null = null

    if (applicationPdfFile) {
      const bytes = await applicationPdfFile.arrayBuffer()
      const path = `uploads/${submissionId}/application.pdf`
      const { error: uploadError } = await supabaseAdmin.storage
        .from('uploads')
        .upload(path, bytes, { contentType: 'application/pdf' })
      if (uploadError) {
        await logError({ submissionId, stage: 'submit-form/upload-application-pdf', error: uploadError })
      } else {
        applicationPdfPath = path
      }
    }

    if (localPlanPdfFile) {
      const bytes = await localPlanPdfFile.arrayBuffer()
      const path = `uploads/${submissionId}/local-plan.pdf`
      const { error: uploadError } = await supabaseAdmin.storage
        .from('uploads')
        .upload(path, bytes, { contentType: 'application/pdf' })
      if (uploadError) {
        await logError({ submissionId, stage: 'submit-form/upload-local-plan-pdf', error: uploadError })
      } else {
        localPlanPdfPath = path
      }
    }

    // Update file paths
    await supabaseAdmin
      .from('submissions')
      .update({
        application_pdf_path: applicationPdfPath,
        local_plan_pdf_path: localPlanPdfPath,
      })
      .eq('id', submissionId)

    // Save pre-submission review if provided
    if (preRating) {
      await supabaseAdmin.from('reviews').insert({
        submission_id: submissionId,
        rating: preRating,
        review_text: preReviewText || null,
        first_name: firstName,
        council_name: councilName,
        stage: 'step4_free',
      })
    }

    if (isFreeUser) {
      // Update status and trigger generation
      await supabaseAdmin
        .from('submissions')
        .update({ status: 'processing' })
        .eq('id', submissionId)

      // Trigger letter generation asynchronously
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'
      fetch(`${appUrl}/api/generate-letter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-internal-secret': process.env.INTERNAL_SECRET || '' },
        body: JSON.stringify({ submissionId }),
      }).catch((err) => logError({ submissionId, stage: 'submit-form/trigger-generation', error: err }))

      return NextResponse.json({ submissionId, isFreeUser: true })
    } else {
      // Create Stripe Checkout session
      const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'gbp',
              product_data: { name: 'Planning Objection Letter — StopThePlan' },
              unit_amount: 1900,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${appUrl}/processing?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${appUrl}/object?step=4`,
        metadata: { submission_id: submissionId },
        customer_email: email,
      })

      await supabaseAdmin
        .from('submissions')
        .update({ stripe_session_id: session.id })
        .eq('id', submissionId)

      return NextResponse.json({ submissionId, isFreeUser: false, checkoutUrl: session.url })
    }
  } catch (err) {
    await logError({ stage: 'submit-form', error: err })
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
