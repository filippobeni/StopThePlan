import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { submissionId, email } = await req.json()
    if (!submissionId) return NextResponse.json({ error: 'Missing submissionId' }, { status: 400 })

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

    return NextResponse.json({ url: session.url })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
  }
}
