import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-[#1B2A4A] text-white/70 py-10 mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-white font-bold text-lg">StopThePlan</span>
          <nav className="flex gap-6 text-sm">
            <Link href="/#how-it-works" className="hover:text-white transition-colors">
              How it works
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
          </nav>
        </div>
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2025 StopThePlan. Not a law firm. This is not legal advice.</p>
          <p className="text-white/40">stoptheplan.co.uk</p>
        </div>
      </div>
    </footer>
  )
}
