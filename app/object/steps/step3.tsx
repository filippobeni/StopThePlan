'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { FormData } from '@/types/database'
import { CONCERNS } from '@/components/form/concerns-list'

interface Step3Props {
  formData: FormData
  update: (patch: Partial<FormData>) => void
  onNext: () => void
  onBack: () => void
}

export function Step3({ formData, update, onNext, onBack }: Step3Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const toggleConcern = (id: string, checked: boolean) => {
    const concerns = checked
      ? [...formData.concerns, id]
      : formData.concerns.filter((c) => c !== id)
    const details = { ...formData.concernDetails }
    if (!checked) delete details[id]
    update({ concerns, concernDetails: details })
  }

  const updateDetail = (id: string, value: string) => {
    update({ concernDetails: { ...formData.concernDetails, [id]: value } })
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (formData.concerns.length === 0) e.concerns = 'Please select at least one concern'
    if (!formData.firstName.trim()) e.firstName = 'First name is required'
    if (!formData.lastName.trim()) e.lastName = 'Last name is required'
    if (!formData.address.trim()) e.address = 'Address is required'
    if (!formData.email.trim()) e.email = 'Email is required'
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = 'Please enter a valid email address'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validate()) onNext()
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#1B2A4A] mb-2">What are your concerns?</h2>
      <p className="text-[#555555] mb-6 leading-relaxed">
        Select every concern that applies. Only issues that are valid planning considerations can be
        included — we&apos;ll make sure your letter stays on solid ground.
      </p>

      {errors.concerns && (
        <p className="text-red-600 text-sm mb-4">{errors.concerns}</p>
      )}

      <div className="space-y-3 mb-8">
        {CONCERNS.map((concern) => {
          const isChecked = formData.concerns.includes(concern.id)
          return (
            <div key={concern.id} className="border border-[#DDD8D0] rounded-md overflow-hidden">
              <div className="flex items-start gap-3 p-3 bg-white">
                <Checkbox
                  id={concern.id}
                  checked={isChecked}
                  onCheckedChange={(c) => toggleConcern(concern.id, Boolean(c))}
                  className="mt-0.5"
                />
                <label htmlFor={concern.id} className="text-sm cursor-pointer text-[#1A1A1A] leading-snug">
                  {concern.label}
                </label>
              </div>
              {isChecked && (
                <div className="px-3 pb-3 bg-[#F7F6F2] border-t border-[#DDD8D0]">
                  <Textarea
                    placeholder={concern.placeholder}
                    value={formData.concernDetails[concern.id] || ''}
                    onChange={(e) => updateDetail(concern.id, e.target.value)}
                    className="mt-2 min-h-[80px] text-sm"
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Additional notes */}
      <div className="space-y-1.5 mb-6">
        <Label htmlFor="additionalNotes">
          Anything else you&apos;d like us to know?
          <span className="ml-1.5 text-[#555555] font-normal text-xs">(optional)</span>
        </Label>
        <Textarea
          id="additionalNotes"
          placeholder="Any additional context that might be relevant to your objection…"
          value={formData.additionalNotes}
          onChange={(e) => update({ additionalNotes: e.target.value })}
          className="min-h-[100px]"
        />
      </div>

      {/* Contact details */}
      <div className="bg-white border border-[#DDD8D0] rounded-lg p-5 space-y-4">
        <h3 className="font-semibold text-[#1B2A4A]">Your details</h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="firstName">First name *</Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => update({ firstName: e.target.value })}
            />
            {errors.firstName && <p className="text-red-600 text-xs">{errors.firstName}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lastName">Last name *</Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => update({ lastName: e.target.value })}
            />
            {errors.lastName && <p className="text-red-600 text-xs">{errors.lastName}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address">
            Your address including postcode *
            <span className="block text-xs text-[#555555] font-normal mt-0.5">
              Demonstrates local standing — strengthens your objection
            </span>
          </Label>
          <Textarea
            id="address"
            value={formData.address}
            onChange={(e) => update({ address: e.target.value })}
            placeholder="e.g. 12 Oak Lane, Oxford, OX1 2AB"
            className="min-h-[80px]"
          />
          {errors.address && <p className="text-red-600 text-xs">{errors.address}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) => update({ email: e.target.value })}
          />
          {errors.email && <p className="text-red-600 text-xs">{errors.email}</p>}
          <p className="text-xs text-[#555555]">Your letter will be delivered here within 15 minutes.</p>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <Button variant="outline" size="lg" onClick={onBack}>
          ← Back
        </Button>
        <Button variant="default" size="lg" onClick={handleNext}>
          Continue →
        </Button>
      </div>
    </div>
  )
}
