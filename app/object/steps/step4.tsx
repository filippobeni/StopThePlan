'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { DisclaimerBox } from '@/components/landing/disclaimer-box'
import { Trustmarks } from '@/components/landing/trustmarks'
import { StarRating } from '@/components/landing/star-rating'
import { FormData } from '@/types/database'
import { CONCERNS } from '@/components/form/concerns-list'
import { Pencil, Loader2 } from 'lucide-react'

interface Step4Props {
  formData: FormData
  update: (patch: Partial<FormData>) => void
  onBack: () => void
  goTo: (step: number) => void
  onSubmit: () => void
  submitting: boolean
  error: string | null
}

const FREE_USER_THRESHOLD = 3

export function Step4({ formData, update, onBack, goTo, onSubmit, submitting, error }: Step4Props) {
  const [userNumber, setUserNumber] = useState<number | null>(null)
  const [loadingUserNum, setLoadingUserNum] = useState(true)

  useEffect(() => {
    fetch('/api/user-count')
      .then((r) => r.json())
      .then((d) => setUserNumber(d.nextUserNumber))
      .catch(() => setUserNumber(FREE_USER_THRESHOLD + 1))
      .finally(() => setLoadingUserNum(false))
  }, [])

  const isFreeUser = userNumber !== null && userNumber <= FREE_USER_THRESHOLD

  const selectedConcernLabels = formData.concerns.map(
    (id) => CONCERNS.find((c) => c.id === id)?.label || id
  )

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#1B2A4A] mb-2">Almost done — review your submission</h2>
      <p className="text-[#555555] mb-6">
        Check your details are correct before we generate your letter.
      </p>

      {/* Free user banner */}
      {!loadingUserNum && isFreeUser && (
        <div className="bg-[#1B2A4A] text-white rounded-lg p-4 mb-6">
          <p className="font-semibold mb-1">
            🎉 Your letter is FREE — you are one of our first {FREE_USER_THRESHOLD} founding users.
          </p>
          <p className="text-sm text-white/80">
            In return, we&apos;d love a review once you&apos;ve received your letter. No obligation —
            just 10 seconds of your time if you&apos;re happy with it.
          </p>
          <div className="mt-4 bg-white/10 rounded-md p-3">
            <p className="text-sm mb-2">Leave a quick rating now (optional):</p>
            <StarRating
              value={formData.preRating || 0}
              onChange={(v) => update({ preRating: v })}
            />
            {(formData.preRating || 0) > 0 && (
              <Textarea
                className="mt-2 bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm"
                placeholder="Any comments? (optional)"
                value={formData.preReviewText || ''}
                onChange={(e) => update({ preReviewText: e.target.value })}
              />
            )}
          </div>
        </div>
      )}

      {/* Summary card */}
      <div className="bg-white border border-[#DDD8D0] rounded-lg divide-y divide-[#DDD8D0] mb-6">
        <SummaryRow
          label="Application reference"
          value={formData.applicationRef}
          onEdit={() => goTo(1)}
        />
        <SummaryRow
          label="Council"
          value={formData.councilName}
          onEdit={() => goTo(1)}
        />
        {formData.applicationUrl && (
          <SummaryRow
            label="Planning portal link"
            value={formData.applicationUrl}
            onEdit={() => goTo(1)}
          />
        )}
        <SummaryRow
          label="Application PDF"
          value={formData.noApplicationPdf ? 'Not provided' : formData.applicationPdf?.name || 'Not uploaded'}
          onEdit={() => goTo(1)}
        />
        <SummaryRow
          label="Local Plan PDF"
          value={formData.skipLocalPlan ? 'Skipped' : formData.localPlanPdf?.name || 'Not uploaded'}
          onEdit={() => goTo(2)}
        />
        <SummaryRow
          label="Concerns"
          value={selectedConcernLabels.join(', ') || 'None selected'}
          onEdit={() => goTo(3)}
        />
        <SummaryRow
          label="Name"
          value={`${formData.firstName} ${formData.lastName}`}
          onEdit={() => goTo(3)}
        />
        <SummaryRow
          label="Address"
          value={formData.address}
          onEdit={() => goTo(3)}
        />
        <SummaryRow
          label="Email"
          value={formData.email}
          onEdit={() => goTo(3)}
        />
      </div>

      {/* Disclaimer */}
      <div className="mb-6">
        <DisclaimerBox compact />
      </div>

      {/* Required checkbox */}
      <div className="flex items-start gap-2 mb-6">
        <Checkbox
          id="disclaimer"
          checked={formData.disclaimerAccepted}
          onCheckedChange={(c) => update({ disclaimerAccepted: Boolean(c) })}
        />
        <label htmlFor="disclaimer" className="text-sm cursor-pointer text-[#1A1A1A] leading-relaxed">
          I confirm I have read the disclaimer, understand this is not legal advice, and that I am
          responsible for reviewing this letter before submitting it to my council.
        </label>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-4 py-3 mb-4">
          {error}
        </div>
      )}

      {/* CTA */}
      {loadingUserNum ? (
        <div className="flex items-center gap-2 text-[#555555]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-sm">Loading…</span>
        </div>
      ) : (
        <Button
          variant="amber"
          size="xl"
          className="w-full"
          disabled={!formData.disclaimerAccepted || submitting}
          onClick={onSubmit}
        >
          {submitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing…
            </span>
          ) : isFreeUser ? (
            'Generate my letter — FREE →'
          ) : (
            'Pay £19 and generate my letter →'
          )}
        </Button>
      )}

      <div className="mt-4">
        <Trustmarks variant="email" email={formData.email} />
      </div>

      <div className="mt-8 flex justify-start">
        <Button variant="outline" size="sm" onClick={onBack} disabled={submitting}>
          ← Back
        </Button>
      </div>
    </div>
  )
}

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string
  value: string
  onEdit: () => void
}) {
  return (
    <div className="flex items-start justify-between px-4 py-3 gap-4">
      <div className="min-w-0">
        <p className="text-xs text-[#555555] mb-0.5">{label}</p>
        <p className="text-sm text-[#1A1A1A] break-words">{value || '—'}</p>
      </div>
      <button
        onClick={onEdit}
        className="shrink-0 text-[#1B2A4A] hover:text-[#E8A020] transition-colors"
        aria-label={`Edit ${label}`}
      >
        <Pencil className="w-4 h-4" />
      </button>
    </div>
  )
}
