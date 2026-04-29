'use client'

import { useState } from 'react'
import { Submission, Review, ErrorLog } from '@/types/database'
import { Button } from '@/components/ui/button'
import { Loader2, CheckCircle, RefreshCw, Eye, ToggleLeft, ToggleRight } from 'lucide-react'

interface AdminDashboardProps {
  submissions: Submission[]
  reviews: Review[]
  errors: ErrorLog[]
}

export function AdminDashboard({ submissions, reviews, errors }: AdminDashboardProps) {
  const totalRevenue = submissions
    .filter((s) => s.stripe_payment_status === 'paid')
    .length * 19

  const stats = {
    total: submissions.length,
    paid: submissions.filter((s) => !s.is_free_user && s.stripe_payment_status === 'paid').length,
    free: submissions.filter((s) => s.is_free_user).length,
    revenue: totalRevenue,
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-[#1B2A4A] mb-6">StopThePlan Admin</h1>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total submissions', value: stats.total },
            { label: 'Paid', value: stats.paid },
            { label: 'Free (founding)', value: stats.free },
            { label: 'Revenue', value: `£${stats.revenue}` },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white border border-[#DDD8D0] rounded-lg p-4 shadow-sm">
              <p className="text-xs text-[#555555] mb-1">{label}</p>
              <p className="text-2xl font-bold text-[#1B2A4A]">{value}</p>
            </div>
          ))}
        </div>

        {/* Errors */}
        {errors.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-semibold text-red-700 mb-3">
              Unresolved errors ({errors.length})
            </h2>
            <div className="space-y-2">
              {errors.map((err) => (
                <ErrorRow key={err.id} error={err} />
              ))}
            </div>
          </section>
        )}

        {/* Submissions table */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-[#1B2A4A] mb-3">Submissions</h2>
          <div className="bg-white border border-[#DDD8D0] rounded-lg overflow-x-auto shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-[#DDD8D0]">
                <tr>
                  {['Date', 'Name', 'Email', 'Council', 'Ref', '#', 'Free?', 'Status', 'Payment', 'Sent', 'Actions'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left text-xs font-medium text-[#555555] whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD8D0]">
                {submissions.map((s) => (
                  <SubmissionRow key={s.id} submission={s} />
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Reviews table */}
        <section>
          <h2 className="text-lg font-semibold text-[#1B2A4A] mb-3">Reviews</h2>
          <div className="bg-white border border-[#DDD8D0] rounded-lg overflow-x-auto shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-[#DDD8D0]">
                <tr>
                  {['Date', 'Name', 'Council', 'Rating', 'Review', 'Stage', 'Approved', 'Actions'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left text-xs font-medium text-[#555555] whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDD8D0]">
                {reviews.map((r) => (
                  <ReviewRow key={r.id} review={r} />
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

function SubmissionRow({ submission: s }: { submission: Submission }) {
  const [regenerating, setRegenerating] = useState(false)

  const regenerate = async () => {
    setRegenerating(true)
    await fetch('/api/admin/regenerate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submissionId: s.id }),
    })
    setRegenerating(false)
    window.location.reload()
  }

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-3 py-2 text-xs text-[#555555] whitespace-nowrap">
        {new Date(s.created_at).toLocaleDateString('en-GB')}
      </td>
      <td className="px-3 py-2 whitespace-nowrap">
        {s.first_name} {s.last_name}
      </td>
      <td className="px-3 py-2 text-xs text-[#555555]">{s.email}</td>
      <td className="px-3 py-2 text-xs whitespace-nowrap">{s.council_name}</td>
      <td className="px-3 py-2 text-xs font-mono">{s.application_ref}</td>
      <td className="px-3 py-2 text-center">{s.user_number}</td>
      <td className="px-3 py-2 text-center">{s.is_free_user ? '✓' : ''}</td>
      <td className="px-3 py-2">
        <span
          className={`inline-flex px-1.5 py-0.5 rounded text-xs font-medium ${
            s.status === 'completed'
              ? 'bg-green-100 text-green-800'
              : s.status === 'failed'
              ? 'bg-red-100 text-red-800'
              : s.status === 'processing'
              ? 'bg-blue-100 text-blue-800'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {s.status}
        </span>
      </td>
      <td className="px-3 py-2 text-xs">{s.stripe_payment_status || '—'}</td>
      <td className="px-3 py-2 text-xs text-[#555555]">
        {s.letter_sent_at ? new Date(s.letter_sent_at).toLocaleDateString('en-GB') : '—'}
      </td>
      <td className="px-3 py-2">
        <div className="flex items-center gap-1">
          {s.generated_letter_pdf_path && (
            <a
              href={`/api/admin/letter?id=${s.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:text-[#1B2A4A] text-[#555555]"
              title="View letter"
            >
              <Eye className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            onClick={regenerate}
            disabled={regenerating}
            className="p-1 hover:text-[#1B2A4A] text-[#555555] disabled:opacity-50"
            title="Regenerate letter"
          >
            {regenerating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </td>
    </tr>
  )
}

function ReviewRow({ review: r }: { review: Review }) {
  const [approved, setApproved] = useState(r.approved)
  const [toggling, setToggling] = useState(false)

  const toggle = async () => {
    setToggling(true)
    await fetch('/api/admin/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewId: r.id, approved: !approved }),
    })
    setApproved(!approved)
    setToggling(false)
  }

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-3 py-2 text-xs text-[#555555] whitespace-nowrap">
        {new Date(r.created_at).toLocaleDateString('en-GB')}
      </td>
      <td className="px-3 py-2">{r.first_name || '—'}</td>
      <td className="px-3 py-2 text-xs">{r.council_name || '—'}</td>
      <td className="px-3 py-2 text-center">{'⭐'.repeat(r.rating || 0)}</td>
      <td className="px-3 py-2 text-xs max-w-xs truncate">{r.review_text || '—'}</td>
      <td className="px-3 py-2 text-xs text-[#555555]">{r.stage || '—'}</td>
      <td className="px-3 py-2 text-center">
        {approved ? (
          <CheckCircle className="w-4 h-4 text-green-600 inline" />
        ) : (
          <span className="text-xs text-gray-400">Hidden</span>
        )}
      </td>
      <td className="px-3 py-2">
        <button
          onClick={toggle}
          disabled={toggling}
          className="p-1 hover:text-[#1B2A4A] text-[#555555] disabled:opacity-50"
          title={approved ? 'Hide review' : 'Approve review'}
        >
          {toggling ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : approved ? (
            <ToggleRight className="w-4 h-4 text-green-600" />
          ) : (
            <ToggleLeft className="w-4 h-4" />
          )}
        </button>
      </td>
    </tr>
  )
}

function ErrorRow({ error: e }: { error: ErrorLog }) {
  const [resolving, setResolving] = useState(false)
  const [resolved, setResolved] = useState(false)

  const resolve = async () => {
    setResolving(true)
    await fetch('/api/admin/errors', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ errorId: e.id }),
    })
    setResolved(true)
    setResolving(false)
  }

  if (resolved) return null

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs text-red-500 mb-0.5">
          {new Date(e.created_at).toLocaleString('en-GB')} · Stage: {e.stage}
          {e.submission_id && ` · Submission: ${e.submission_id.slice(0, 8)}…`}
        </p>
        <p className="text-sm text-red-800 font-medium">{e.error_message}</p>
        {e.stack_trace && (
          <pre className="text-xs text-red-600 mt-1 overflow-x-auto whitespace-pre-wrap max-h-20">
            {e.stack_trace.slice(0, 300)}
          </pre>
        )}
      </div>
      <Button size="sm" variant="outline" onClick={resolve} disabled={resolving}>
        {resolving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Resolve'}
      </Button>
    </div>
  )
}
