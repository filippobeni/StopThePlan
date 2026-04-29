export type SubmissionStatus = 'pending' | 'processing' | 'completed' | 'failed'
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded'
export type ReviewStage = 'step4_free' | 'processing_page' | 'post_letter_email' | 'follow_up_email'

export interface Submission {
  id: string
  created_at: string
  email: string
  first_name: string | null
  last_name: string | null
  address: string | null
  council_name: string | null
  application_ref: string | null
  application_url: string | null
  concerns: string[] | null
  concern_details: Record<string, string> | null
  additional_notes: string | null
  application_pdf_path: string | null
  local_plan_pdf_path: string | null
  generated_letter_pdf_path: string | null
  generated_letter_docx_path: string | null
  generated_letter_txt_path: string | null
  stripe_session_id: string | null
  stripe_payment_status: PaymentStatus | null
  is_free_user: boolean
  user_number: number | null
  status: SubmissionStatus
  letter_ready_at: string | null
  letter_sent_at: string | null
  follow_up_sent_at: string | null
  review_requested: boolean
}

export interface Review {
  id: string
  created_at: string
  submission_id: string | null
  rating: number | null
  review_text: string | null
  first_name: string | null
  council_name: string | null
  stage: ReviewStage | null
  approved: boolean
}

export interface ErrorLog {
  id: string
  created_at: string
  submission_id: string | null
  stage: string | null
  error_message: string | null
  stack_trace: string | null
  resolved: boolean
}

export interface Council {
  id: number
  name: string
  region: string | null
  planning_portal_url: string | null
  local_plan_url: string | null
  submission_email: string | null
  submission_portal_url: string | null
}

export interface FormState {
  // Step 1
  applicationRef: string
  councilName: string
  applicationUrl: string
  applicationPdf: File | null
  noApplicationPdf: boolean
  // Step 2
  localPlanPdf: File | null
  skipLocalPlan: boolean
  // Step 3
  concerns: string[]
  concernDetails: Record<string, string>
  additionalNotes: string
  firstName: string
  lastName: string
  address: string
  email: string
  // Step 4
  disclaimerAccepted: boolean
  preRating?: number
  preReviewText?: string
}
