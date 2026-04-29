import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'
import { logError } from '@/lib/error-logger'
import Stripe from 'stripe'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig) return NextResponse.json({ error: 'No signature' }, { status: 400 })

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    await logError({ stage: 'webhook/stripe/construct', error: err })
    return NextResponse.json({ error: 'Webhook verification failed' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    const submissionId = session.metadata?.submission_id

    if (!submissionId) {
      await logError({ stage: 'webhook/stripe/no-submission-id', error: 'No submission_id in metadata' })
      return NextResponse.json({ error: 'No submission_id' }, { status: 400 })
    }

    // Check idempotency — skip if already processed
    const { data: existing } = await supabaseAdmin
      .from('submissions')
      .select('status, stripe_payment_status')
      .eq('id', submissionId)
      .single()

    if (existing?.stripe_payment_status === 'paid') {
      return NextResponse.json({ received: true })
    }

    // Update submission
    await supabaseAdmin
      .from('submissions')
      .update({
        stripe_payment_status: 'paid',
        status: 'processing',
        stripe_session_id: session.id,
      })
      .eq('id', submissionId)

    // Trigger letter generation
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'
    try {
      await fetch(`${appUrl}/api/generate-letter`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-internal-secret': process.env.INTERNAL_SECRET || '',
        },
        body: JSON.stringify({ submissionId }),
      })
    } catch (err) {
      await logError({ submissionId, stage: 'webhook/stripe/trigger-generation', error: err })
    }
  }

  return NextResponse.json({ received: true })
}
