'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FormData, Council } from '@/types/database'
import { Info } from 'lucide-react'

interface Step1Props {
  formData: FormData
  update: (patch: Partial<FormData>) => void
  councils: Council[]
  onNext: () => void
}

export function Step1({ formData, update, councils, onNext }: Step1Props) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!formData.applicationRef.trim()) e.applicationRef = 'Application reference is required'
    if (!formData.councilName.trim()) e.councilName = 'Council is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validate()) onNext()
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#1B2A4A] mb-2">Tell us about the application</h2>
      <p className="text-[#555555] mb-8">
        We&apos;ll use this information to identify the application and tailor your objection letter.
      </p>

      <div className="space-y-6">
        {/* Application ref */}
        <div className="space-y-1.5">
          <Label htmlFor="appRef">Planning application reference number *</Label>
          <Input
            id="appRef"
            placeholder="e.g. 2025/1234/FUL"
            value={formData.applicationRef}
            onChange={(e) => update({ applicationRef: e.target.value })}
          />
          {errors.applicationRef && <p className="text-red-600 text-xs">{errors.applicationRef}</p>}
        </div>

        {/* Council */}
        <div className="space-y-1.5">
          <Label htmlFor="council">Council name *</Label>
          {councils.length > 0 ? (
            <Select
              value={formData.councilName}
              onValueChange={(v) => update({ councilName: v })}
            >
              <SelectTrigger id="council">
                <SelectValue placeholder="Select your council…" />
              </SelectTrigger>
              <SelectContent>
                {councils.map((c) => (
                  <SelectItem key={c.id} value={c.name}>
                    {c.name}
                  </SelectItem>
                ))}
                <SelectItem value="__other">Other / Not listed</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <Input
              id="council"
              placeholder="e.g. South Oxfordshire District Council"
              value={formData.councilName}
              onChange={(e) => update({ councilName: e.target.value })}
            />
          )}
          {errors.councilName && <p className="text-red-600 text-xs">{errors.councilName}</p>}
        </div>

        {/* Application URL */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <Label htmlFor="appUrl">Planning portal link</Label>
            <span className="text-[#555555] text-xs">(optional)</span>
            <div className="group relative inline-block">
              <Info className="w-3.5 h-3.5 text-[#999] cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 w-56 text-xs bg-[#1B2A4A] text-white rounded px-2 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                Paste the URL from your council&apos;s planning portal if you have it. This helps us find additional detail.
              </div>
            </div>
          </div>
          <Input
            id="appUrl"
            type="url"
            placeholder="https://planning.yourcouncil.gov.uk/..."
            value={formData.applicationUrl}
            onChange={(e) => update({ applicationUrl: e.target.value })}
          />
        </div>

        {/* PDF upload */}
        {!formData.noApplicationPdf && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <Label htmlFor="appPdf">Upload application documents PDF</Label>
              <span className="text-[#555555] text-xs">(optional, max 20MB)</span>
              <div className="group relative inline-block">
                <Info className="w-3.5 h-3.5 text-[#999] cursor-help" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 w-56 text-xs bg-[#1B2A4A] text-white rounded px-2 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                  Download the application PDF from your council&apos;s planning portal and upload it here. This significantly improves the quality of your letter.
                </div>
              </div>
            </div>
            <Input
              id="appPdf"
              type="file"
              accept=".pdf"
              onChange={(e) => update({ applicationPdf: e.target.files?.[0] || null })}
              className="cursor-pointer"
            />
            {formData.applicationPdf && (
              <p className="text-xs text-[#555555]">Selected: {formData.applicationPdf.name}</p>
            )}
          </div>
        )}

        {/* No PDF checkbox */}
        <div className="flex items-start gap-2">
          <Checkbox
            id="noPdf"
            checked={formData.noApplicationPdf}
            onCheckedChange={(c) =>
              update({ noApplicationPdf: Boolean(c), applicationPdf: c ? null : formData.applicationPdf })
            }
          />
          <div>
            <label htmlFor="noPdf" className="text-sm cursor-pointer text-[#1A1A1A]">
              I don&apos;t have the PDF
            </label>
            {formData.noApplicationPdf && (
              <p className="text-sm text-[#555555] mt-0.5">
                No problem — we&apos;ll work from the details you provide.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <Button variant="default" size="lg" onClick={handleNext}>
          Continue →
        </Button>
      </div>
    </div>
  )
}
