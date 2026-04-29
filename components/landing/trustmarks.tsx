import { Lock, CheckCircle, Clock, FileText, Mail } from 'lucide-react'

interface TrustmarksProps {
  variant?: 'default' | 'email'
  email?: string
}

export function Trustmarks({ variant = 'default', email }: TrustmarksProps) {
  const items =
    variant === 'email' && email
      ? [
          { icon: Lock, label: 'Secure payment via Stripe' },
          { icon: FileText, label: 'Letter delivered within 15 minutes' },
          { icon: Mail, label: `Sent to ${email}` },
        ]
      : [
          { icon: Lock, label: 'Secure payment' },
          { icon: CheckCircle, label: 'Reviewed before delivery' },
          { icon: Clock, label: 'Delivered within 15 minutes' },
        ]

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm text-[#555555]">
      {items.map(({ icon: Icon, label }) => (
        <span key={label} className="flex items-center gap-1.5">
          <Icon className="w-4 h-4 text-[#1B2A4A]" />
          {label}
        </span>
      ))}
    </div>
  )
}
