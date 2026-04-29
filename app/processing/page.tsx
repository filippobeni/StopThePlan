'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/landing/navbar'
import { StarRating } from '@/components/landing/star-rating'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Loader2 } from 'lucide-react'

function ProcessingContent() {
  const searchParams = useSearchParams()
  const submissionId = searchParams.get('submission_id') || searchParams.get('session_id') || ''

  const [rating, setRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const submitReview = async () => {
    if (!rating) return
    setSubmitting(true)
    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          rating,
          reviewText,
          stage: 'processing_page',
        }),
      })
      setSubmitted(true)
    } catch {
      // Non-critical
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          {/* Status */}
          <div className="mb-10">
            <div className="w-16 h-16 rounded-full bg-[#1B2A4A]/10 flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-8 h-8 text-[#1B2A4A] animate-spin" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] mb-4">
              We&apos;re working on your letter.
            </h1>
            <p className="text-[#555555] text-lg leading-relaxed">
              Our team is reviewing your concerns and drafting your objection letter. You&apos;ll
              receive it at your inbox <strong>within 15 minutes</strong>. You can close this page.
            </p>
          </div>

          {/* Cosmetic progress bar */}
          <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden mb-12">
            <div className="absolute inset-y-0 left-0 w-1/3 bg-[#1B2A4A] rounded-full animate-progress" />
          </div>

          {/* Review prompt */}
          <div className="bg-white border border-[#DDD8D0] rounded-lg p-6 text-left shadow-sm">
            {submitted ? (
              <div className="text-center py-4">
                <p className="text-[#2E7D52] font-semibold text-lg mb-1">Thank you! ✓</p>
                <p className="text-[#555555] text-sm">
                  Your review helps others in your situation find us.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-semibold text-[#1B2A4A] mb-1">
                  While you wait — how was the experience so far?
                </h2>
                <p className="text-sm text-[#555555] mb-4">
                  You can also leave a review after you&apos;ve seen your letter.
                </p>
                <StarRating value={rating} onChange={setRating} size="lg" />
                {rating > 0 && (
                  <div className="mt-3">
                    <Textarea
                      placeholder="Any comments? (optional)"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="mb-3"
                    />
                    <Button
                      variant="default"
                      onClick={submitReview}
                      disabled={submitting}
                    >
                      {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Leave review'}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function ProcessingPage() {
  return (
    <Suspense>
      <ProcessingContent />
    </Suspense>
  )
}
