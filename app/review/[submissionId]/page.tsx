'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { StarRating } from '@/components/landing/star-rating'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, CheckCircle } from 'lucide-react'

export default function ReviewPage() {
  const { submissionId } = useParams<{ submissionId: string }>()
  const [rating, setRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!rating) return
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          rating,
          reviewText,
          stage: 'post_letter_email',
        }),
      })
      if (!res.ok) throw new Error('Failed')
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16 px-4 sm:px-6">
        <div className="max-w-lg mx-auto">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-[#2E7D52] mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-[#1B2A4A] mb-3">Thank you!</h1>
              <p className="text-[#555555] leading-relaxed">
                Your review helps others in your situation find StopThePlan. We really appreciate it.
              </p>
            </div>
          ) : (
            <div className="bg-white border border-[#DDD8D0] rounded-lg p-8 shadow-sm">
              <h1 className="text-2xl font-bold text-[#1B2A4A] mb-2">Leave a review</h1>
              <p className="text-[#555555] mb-6 leading-relaxed">
                How was your experience with StopThePlan? Your feedback helps us improve and helps
                others in your situation find us.
              </p>

              <div className="mb-6">
                <p className="text-sm font-medium text-[#1A1A1A] mb-3">Your rating</p>
                <StarRating value={rating} onChange={setRating} size="lg" />
              </div>

              {rating > 0 && (
                <div className="mb-6">
                  <p className="text-sm font-medium text-[#1A1A1A] mb-2">
                    Tell us more <span className="text-[#555555] font-normal">(optional)</span>
                  </p>
                  <Textarea
                    placeholder="How did the letter turn out? Was it easy to use? Anything we could improve?"
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="min-h-[120px]"
                  />
                </div>
              )}

              {error && (
                <p className="text-red-600 text-sm mb-4">{error}</p>
              )}

              <Button
                variant="amber"
                size="lg"
                className="w-full"
                disabled={!rating || submitting}
                onClick={handleSubmit}
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting…
                  </span>
                ) : (
                  'Submit review'
                )}
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
