import { Navbar } from '@/components/landing/navbar'
import { Footer } from '@/components/landing/footer'
import { ObjectionForm } from './objection-form'
import { supabaseAdmin } from '@/lib/supabase'
import { Council } from '@/types/database'

async function getCouncils(): Promise<Council[]> {
  try {
    const { data } = await supabaseAdmin
      .from('councils')
      .select('*')
      .order('name')
    return data || []
  } catch {
    return []
  }
}

export default async function ObjectPage() {
  const councils = await getCouncils()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-10 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <ObjectionForm councils={councils} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
