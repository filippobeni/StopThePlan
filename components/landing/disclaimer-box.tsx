import { ShieldAlert } from 'lucide-react'

interface DisclaimerBoxProps {
  compact?: boolean
}

export function DisclaimerBox({ compact = false }: DisclaimerBoxProps) {
  return (
    <div className="bg-[#FFF3CD] border-l-4 border-[#E8A020] rounded-md p-4 sm:p-5">
      <div className="flex gap-3">
        <ShieldAlert className="w-5 h-5 text-[#E8A020] shrink-0 mt-0.5" />
        <div className="text-[#856404] text-sm leading-relaxed">
          <p className="font-semibold mb-1">This is not legal advice.</p>
          {compact ? (
            <p>
              StopThePlan is an AI-assisted drafting tool. We are not a law firm. The letter we produce
              is a professional starting point — you should review it before submitting. We make no
              guarantee of outcome.
            </p>
          ) : (
            <p>
              StopThePlan is an AI-assisted drafting tool. We are not a law firm and are not regulated
              by the Solicitors Regulation Authority. The letter we produce is a professional starting
              point — you should review it before submitting. We make no guarantee of outcome. Planning
              decisions rest entirely with your local council.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
