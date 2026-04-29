import Link from 'next/link'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { Trustmarks } from '@/components/landing/trustmarks'
import { DisclaimerBox } from '@/components/landing/disclaimer-box'
import { MockLetter } from '@/components/landing/mock-letter'
import { StarRating } from '@/components/landing/star-rating'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { supabaseAdmin } from '@/lib/supabase'
import { Review } from '@/types/database'

async function getStats() {
  try {
    const { count } = await supabaseAdmin
      .from('submissions')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed')
    return { completedCount: count || 0 }
  } catch {
    return { completedCount: 0 }
  }
}

async function getReviews(): Promise<Review[]> {
  try {
    const { data } = await supabaseAdmin
      .from('reviews')
      .select('*')
      .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(6)
    return data || []
  } catch {
    return []
  }
}

export const revalidate = 60

export default async function HomePage() {
  const [{ completedCount }, reviews] = await Promise.all([getStats(), getReviews()])

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((a, r) => a + (r.rating || 0), 0) / reviews.length
      : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#F7F6F2] py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B2A4A] leading-tight mb-5">
                Stop the planning application before it&apos;s too late.
              </h1>
              <p className="text-lg text-[#555555] mb-8 leading-relaxed">
                Generate a professional, policy-grounded objection letter in 15 minutes.{' '}
                <strong className="text-[#1B2A4A]">Reviewed by our team before it reaches you.</strong>
              </p>
              <Button variant="amber" size="xl" asChild className="w-full sm:w-auto mb-6">
                <Link href="/object">Start your objection →</Link>
              </Button>
              <Trustmarks />
            </div>
            <div className="hidden lg:block">
              <MockLetter />
            </div>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      {(completedCount > 0 || reviews.length >= 3) && (
        <section className="bg-white border-y border-[#DDD8D0] py-4">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-6 text-sm text-[#555555]">
            {completedCount > 0 && (
              <span className="font-medium text-[#1B2A4A]">
                {completedCount} objection letter{completedCount !== 1 ? 's' : ''} generated
              </span>
            )}
            {reviews.length >= 3 && avgRating > 0 && (
              <span className="flex items-center gap-2">
                <StarRating value={Math.round(avgRating)} readonly size="sm" />
                <span>
                  {avgRating.toFixed(1)} from {reviews.length} reviews
                </span>
              </span>
            )}
          </div>
        </section>
      )}

      {/* Trust statement */}
      <section className="bg-[#1B2A4A] py-12 sm:py-16 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-lg sm:text-xl leading-relaxed">
            Every letter is reviewed by our team before delivery. We check that your concerns are
            correctly framed as material planning considerations, that relevant NPPF policies are
            cited, and that the letter is ready to submit. You receive it within 15 minutes.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] text-center mb-12">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Fill in your details',
                desc: 'Tell us about the application, your concerns, and upload any supporting documents. Takes about 5 minutes.',
              },
              {
                step: '2',
                title: 'Our team reviews your letter',
                desc: 'We check your concerns are valid planning considerations, cite the right NPPF policies, and ensure the letter is ready to submit. Up to 15 minutes.',
              },
              {
                step: '3',
                title: 'Download and submit',
                desc: 'Receive your letter by email as PDF and Word document. Review it, then submit to your council planning department.',
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-white border border-[#DDD8D0] rounded-lg p-6 shadow-sm text-center">
                <div className="w-10 h-10 rounded-full bg-[#1B2A4A] text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {step}
                </div>
                <h3 className="font-semibold text-[#1B2A4A] mb-2">{title}</h3>
                <p className="text-sm text-[#555555] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="amber" size="lg" asChild>
              <Link href="/object">Start your objection — £19</Link>
            </Button>
            <p className="text-xs text-[#555555] mt-3">First 3 users free. Secure payment via Stripe.</p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-10 bg-white border-y border-[#DDD8D0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <DisclaimerBox />
        </div>
      </section>

      {/* Reviews */}
      {reviews.length >= 3 && (
        <section className="py-16 bg-[#F7F6F2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] text-center mb-10">
              What our users say
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white border border-[#DDD8D0] rounded-lg p-5 shadow-sm"
                >
                  <StarRating value={review.rating || 0} readonly size="sm" />
                  <p className="mt-3 text-sm text-[#1A1A1A] leading-relaxed">
                    &ldquo;{review.review_text}&rdquo;
                  </p>
                  <p className="mt-3 text-xs text-[#555555] font-medium">
                    {review.first_name} · {review.council_name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16 bg-white border-t border-[#DDD8D0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] mb-8">
            Frequently asked questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {[
              {
                q: 'What is a material planning consideration?',
                a: 'Material planning considerations are factors that are legally relevant to assessing a planning application — such as impact on traffic, design, privacy, noise, and effect on the natural environment. Non-material considerations (like loss of view or impact on property value) cannot be included in a formal objection. StopThePlan ensures only valid material considerations appear in your letter.',
              },
              {
                q: 'Will this work for my council?',
                a: 'Yes — our letters cite the National Planning Policy Framework (NPPF), which applies to all local planning authorities in England. If you upload your council\'s Local Plan, we can also cite specific local policies, which strengthens the letter further.',
              },
              {
                q: 'What if I want to make changes to the letter?',
                a: 'Your letter is delivered as both a PDF and an editable Word document (.docx). You can make any changes you like in Word before submitting. If you\'d like us to revise it, simply reply to the delivery email and we\'ll update it at no extra charge.',
              },
              {
                q: 'Is this legal advice?',
                a: 'No. StopThePlan is an AI-assisted drafting tool. We are not a law firm and are not regulated by the Solicitors Regulation Authority. The letter we produce is a professional starting point — you are responsible for reviewing it before submitting to your council.',
              },
              {
                q: 'How do I submit the letter once I have it?',
                a: 'Most councils accept objections via their online planning portal (the same place you found the application), or by email to the planning department. Your letter will include the correct reference number and address. We include submission guidance in the delivery email.',
              },
              {
                q: 'What is your refund policy?',
                a: 'We do not offer refunds on delivered letters, as the service is performed immediately. If you are unhappy with the letter, reply to your delivery email and we will revise it for free. If we are unable to generate your letter due to a technical fault, you will receive a full refund.',
              },
            ].map(({ q, a }, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{q}</AccordionTrigger>
                <AccordionContent>{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  )
}
