import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[#1B2A4A] mb-2">Privacy Policy</h1>
          <p className="text-[#555555] mb-8">Last updated: April 2025</p>

          <div className="space-y-6 text-[#1A1A1A]">
            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">1. Data controller</h2>
              <p className="text-[#555555] leading-relaxed">
                StopThePlan is the data controller for personal data collected through this website.
                Contact: <a href="mailto:hello@stoptheplan.co.uk" className="text-[#1B2A4A] underline">hello@stoptheplan.co.uk</a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">2. Data we collect</h2>
              <p className="text-[#555555] leading-relaxed mb-2">We collect the following data when you use our service:</p>
              <ul className="list-disc pl-5 space-y-1 text-[#555555]">
                <li>Your full name</li>
                <li>Your address (including postcode)</li>
                <li>Your email address</li>
                <li>Planning application reference and council name</li>
                <li>Your stated planning concerns and supporting details</li>
                <li>Uploaded documents (application PDF, Local Plan PDF) — if provided</li>
                <li>The generated objection letter</li>
                <li>Payment information (processed by Stripe — we do not store card details)</li>
                <li>Optional review/rating if submitted</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">3. How we use your data</h2>
              <p className="text-[#555555] leading-relaxed">
                Your data is used solely to generate and deliver your planning objection letter and to
                communicate with you about your submission. We do not use your data for marketing
                without your consent, and we do not sell or share your data with third parties except
                as described below.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">4. Third-party processors</h2>
              <ul className="list-disc pl-5 space-y-1 text-[#555555]">
                <li><strong>Supabase</strong> — database and file storage (EU region)</li>
                <li><strong>Stripe</strong> — payment processing (PCI-DSS compliant)</li>
                <li><strong>Anthropic</strong> — AI letter generation (data processed in Anthropic&apos;s systems and not retained for training per their API terms)</li>
                <li><strong>Resend</strong> — email delivery</li>
                <li><strong>Vercel</strong> — hosting and serverless functions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">5. Storage and retention</h2>
              <p className="text-[#555555] leading-relaxed">
                Your data is stored in Supabase&apos;s EU region. We retain your data for 90 days
                from your submission date, after which all data including uploaded documents and
                generated letters is permanently deleted.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">6. Your rights (UK GDPR)</h2>
              <p className="text-[#555555] leading-relaxed mb-2">You have the right to:</p>
              <ul className="list-disc pl-5 space-y-1 text-[#555555]">
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (we will action this within 30 days)</li>
                <li>Object to processing of your data</li>
                <li>Lodge a complaint with the ICO (ico.org.uk)</li>
              </ul>
              <p className="text-[#555555] leading-relaxed mt-2">
                To exercise any of these rights, email us at:{' '}
                <a href="mailto:hello@stoptheplan.co.uk" className="text-[#1B2A4A] underline">
                  hello@stoptheplan.co.uk
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">7. Cookies</h2>
              <p className="text-[#555555] leading-relaxed">
                We use only technically necessary cookies (session management). We do not use
                tracking or advertising cookies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[#1B2A4A] mb-2">8. Data security</h2>
              <p className="text-[#555555] leading-relaxed">
                All data is transmitted over HTTPS. Uploaded files and generated letters are stored
                in private Supabase Storage buckets and accessed only via short-lived signed URLs.
                Access to the database is restricted to service role credentials stored as
                environment variables.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
