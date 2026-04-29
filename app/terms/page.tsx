import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[#1B2A4A] mb-2">Terms of Service</h1>
          <p className="text-[#555555] mb-8">Last updated: April 2025</p>

          <div className="prose prose-sm max-w-none space-y-6 text-[#1A1A1A]">
            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">1. Service description</h2>
              <p className="text-[#555555] leading-relaxed">
                StopThePlan is an AI-assisted document drafting service that generates planning
                objection letters for submission to local planning authorities in England and Wales.
                The service is operated by StopThePlan (&quot;we&quot;, &quot;us&quot;,
                &quot;our&quot;).
              </p>
              <p className="text-[#555555] leading-relaxed mt-2">
                Our service is available at stoptheplan.co.uk. By using our service, you agree to
                these terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">2. Not legal advice</h2>
              <p className="text-[#555555] leading-relaxed">
                StopThePlan is not a law firm and is not regulated by the Solicitors Regulation
                Authority. Nothing produced by our service constitutes legal advice. The letters we
                generate are professional starting points for your own review and submission.
              </p>
              <p className="text-[#555555] leading-relaxed mt-2">
                We make no guarantee of any planning outcome. Planning decisions rest entirely with
                your local planning authority. You are responsible for reviewing the letter before
                submitting it.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">3. Payment and refunds</h2>
              <p className="text-[#555555] leading-relaxed">
                The standard price is £19 (nineteen pounds sterling) per letter, processed securely
                via Stripe. Prices include VAT where applicable.
              </p>
              <p className="text-[#555555] leading-relaxed mt-2">
                We do not offer refunds on delivered letters, as the service is performed immediately
                upon payment. If you are dissatisfied with the letter you receive, contact us and we
                will revise it for free. If we are unable to generate your letter due to a technical
                fault on our side, you will receive a full refund.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">4. Acceptable use</h2>
              <p className="text-[#555555] leading-relaxed">
                You must not use StopThePlan to generate letters based on false or misleading
                information. You are responsible for the accuracy of the information you provide.
                You must not use our service for any unlawful purpose.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">5. Data retention</h2>
              <p className="text-[#555555] leading-relaxed">
                We retain your submission data, uploaded documents, and generated letters for 90 days
                from the date of your submission, after which they are permanently deleted. You may
                request deletion at any time by contacting us at the email address below.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">6. Intellectual property</h2>
              <p className="text-[#555555] leading-relaxed">
                The letter generated for you is yours to use, modify, and submit. We retain no
                rights over the content of your generated letter.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">7. Limitation of liability</h2>
              <p className="text-[#555555] leading-relaxed">
                To the fullest extent permitted by law, StopThePlan shall not be liable for any
                indirect, incidental, or consequential loss arising from your use of our service. Our
                total liability in connection with any single transaction shall not exceed the amount
                you paid for that transaction.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">8. Governing law</h2>
              <p className="text-[#555555] leading-relaxed">
                These terms are governed by the law of England and Wales. Any disputes shall be
                subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">9. Contact</h2>
              <p className="text-[#555555] leading-relaxed">
                For questions about these terms, email us at:{' '}
                <a href="mailto:hello@stoptheplan.co.uk" className="text-[#1B2A4A] underline">
                  hello@stoptheplan.co.uk
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
