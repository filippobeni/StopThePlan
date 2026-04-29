'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Council, FormState } from '@/types/database'
import { Step1 } from './steps/step1'
import { Step2 } from './steps/step2'
import { Step3 } from './steps/step3'
import { Step4 } from './steps/step4'

interface ObjectionFormProps {
  councils: Council[]
}

const STEPS = [
  'Application details',
  'Strengthen your letter',
  'Your concerns',
  'Review and pay',
]

const INITIAL_FORM: FormState = {
  applicationRef: '',
  councilName: '',
  applicationUrl: '',
  applicationPdf: null,
  noApplicationPdf: false,
  localPlanPdf: null,
  skipLocalPlan: false,
  concerns: [],
  concernDetails: {},
  additionalNotes: '',
  firstName: '',
  lastName: '',
  address: '',
  email: '',
  disclaimerAccepted: false,
}

export function ObjectionForm({ councils }: ObjectionFormProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const update = (patch: Partial<FormState>) => setFormData((prev) => ({ ...prev, ...patch }))

  const next = () => setStep((s) => Math.min(s + 1, 4))
  const back = () => setStep((s) => Math.max(s - 1, 1))
  const goTo = (s: number) => setStep(s)

  const handleSubmit = async () => {
    setSubmitting(true)
    setError(null)
    try {
      const fd = new window.FormData()
      fd.append('data', JSON.stringify({
        applicationRef: formData.applicationRef,
        councilName: formData.councilName,
        applicationUrl: formData.applicationUrl,
        concerns: formData.concerns,
        concernDetails: formData.concernDetails,
        additionalNotes: formData.additionalNotes,
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        email: formData.email,
        preRating: formData.preRating,
        preReviewText: formData.preReviewText,
      }))
      if (formData.applicationPdf) fd.append('applicationPdf', formData.applicationPdf)
      if (formData.localPlanPdf) fd.append('localPlanPdf', formData.localPlanPdf)

      const res = await fetch('/api/submit-form', { method: 'POST', body: fd })
      const json = await res.json()

      if (!res.ok) throw new Error(json.error || 'Submission failed')

      if (json.isFreeUser) {
        router.push(`/processing?submission_id=${json.submissionId}`)
      } else {
        window.location.href = json.checkoutUrl
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-[#555555] mb-2">
          {STEPS.map((label, i) => (
            <span
              key={label}
              className={`${i + 1 === step ? 'text-[#1B2A4A] font-semibold' : ''} hidden sm:block`}
            >
              {label}
            </span>
          ))}
        </div>
        <Progress value={progress} />
        <p className="text-xs text-[#555555] mt-1 sm:hidden">
          Step {step} of {STEPS.length}: {STEPS[step - 1]}
        </p>
      </div>

      {/* Steps */}
      {step === 1 && (
        <Step1 formData={formData} update={update} councils={councils} onNext={next} />
      )}
      {step === 2 && (
        <Step2 formData={formData} update={update} onNext={next} onBack={back} />
      )}
      {step === 3 && (
        <Step3 formData={formData} update={update} onNext={next} onBack={back} />
      )}
      {step === 4 && (
        <Step4
          formData={formData}
          update={update}
          onBack={back}
          goTo={goTo}
          onSubmit={handleSubmit}
          submitting={submitting}
          error={error}
        />
      )}
    </div>
  )
}
