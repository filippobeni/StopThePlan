import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'StopThePlan — Professional Planning Objection Letters',
  description:
    'Generate a professional, policy-grounded planning objection letter in 15 minutes. Reviewed by our team before it reaches you.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://stoptheplan.co.uk'),
  openGraph: {
    title: 'StopThePlan',
    description: 'Professional planning objection letters. Delivered in 15 minutes.',
    siteName: 'StopThePlan',
    locale: 'en_GB',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body className="bg-[#F7F6F2] antialiased">{children}</body>
    </html>
  )
}
