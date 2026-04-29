import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#1B2A4A] border-b border-[#0D1524]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-white font-bold text-xl tracking-tight">
          StopThePlan
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/#how-it-works"
            className="hidden sm:block text-white/80 hover:text-white text-sm transition-colors"
          >
            How it works
          </Link>
          <Button variant="amber" size="sm" asChild>
            <Link href="/object">Start your objection →</Link>
          </Button>
        </div>
      </div>
    </nav>
  )
}
