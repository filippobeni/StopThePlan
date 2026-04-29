'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { FormData } from '@/types/database'
import { ExternalLink } from 'lucide-react'

interface Step2Props {
  formData: FormData
  update: (patch: Partial<FormData>) => void
  onNext: () => void
  onBack: () => void
}

function getLocalPlanUrl(councilName: string): string {
  if (!councilName || councilName === '__other') {
    return 'https://www.google.com/search?q=local+plan+PDF'
  }
  const query = encodeURIComponent(`${councilName} local plan PDF`)
  return `https://www.google.com/search?q=${query}`
}

export function Step2({ formData, update, onNext, onBack }: Step2Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#1B2A4A] mb-2">Help us strengthen your letter</h2>
      <p className="text-[#555555] mb-2 leading-relaxed">
        The strongest objection letters cite your council&apos;s own Local Plan policies. Upload your
        council&apos;s Local Plan document and we&apos;ll reference specific policies in your letter —
        this is the same approach used by professional planning consultants.
      </p>

      {formData.councilName && formData.councilName !== '__other' && (
        <a
          href={getLocalPlanUrl(formData.councilName)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-[#1B2A4A] font-medium hover:underline mb-6"
        >
          Find {formData.councilName}&apos;s Local Plan →
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}

      {!formData.skipLocalPlan && (
        <div className="space-y-1.5 mb-6">
          <Label htmlFor="localPlan">
            Upload Local Plan PDF
            <span className="ml-1.5 text-[#555555] font-normal text-xs">(optional, max 50MB)</span>
          </Label>
          <Input
            id="localPlan"
            type="file"
            accept=".pdf"
            onChange={(e) => update({ localPlanPdf: e.target.files?.[0] || null })}
            className="cursor-pointer"
          />
          {formData.localPlanPdf && (
            <p className="text-xs text-[#555555]">Selected: {formData.localPlanPdf.name}</p>
          )}
        </div>
      )}

      <div className="flex items-start gap-2 mb-2">
        <input
          type="checkbox"
          id="skipLocalPlan"
          checked={formData.skipLocalPlan}
          onChange={(e) => update({ skipLocalPlan: e.target.checked, localPlanPdf: e.target.checked ? null : formData.localPlanPdf })}
          className="mt-1 cursor-pointer accent-[#1B2A4A]"
        />
        <div>
          <label htmlFor="skipLocalPlan" className="text-sm cursor-pointer text-[#1A1A1A]">
            Skip this step
          </label>
          {formData.skipLocalPlan && (
            <p className="text-sm text-[#555555] mt-0.5">
              Your letter will still be professional and well-argued — citing local policy simply adds
              an extra layer of strength.
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <Button variant="outline" size="lg" onClick={onBack}>
          ← Back
        </Button>
        <Button variant="default" size="lg" onClick={onNext}>
          Continue →
        </Button>
      </div>
    </div>
  )
}
