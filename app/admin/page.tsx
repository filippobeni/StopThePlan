import { supabaseAdmin } from '@/lib/supabase'
import { AdminDashboard } from './admin-dashboard'

// Auth is handled by middleware.ts

export default async function AdminPage() {
  const [submissionsResult, reviewsResult, errorsResult] = await Promise.all([
    supabaseAdmin
      .from('submissions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100),
    supabaseAdmin
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50),
    supabaseAdmin
      .from('error_logs')
      .select('*')
      .eq('resolved', false)
      .order('created_at', { ascending: false })
      .limit(50),
  ])

  return (
    <AdminDashboard
      submissions={submissionsResult.data || []}
      reviews={reviewsResult.data || []}
      errors={errorsResult.data || []}
    />
  )
}
