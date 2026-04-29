export function MockLetter() {
  return (
    <div className="relative bg-white border border-[#DDD8D0] rounded-lg shadow-md overflow-hidden max-w-sm mx-auto">
      {/* Header */}
      <div className="bg-[#1B2A4A] px-5 py-3 flex items-center justify-between">
        <span className="text-white font-bold text-sm">StopThePlan</span>
        <span className="text-white/60 text-xs">stoptheplan.co.uk</span>
      </div>
      <div className="h-px bg-[#1B2A4A]" />

      {/* Letter content */}
      <div className="px-5 py-4 font-serif text-xs text-[#1A1A1A] leading-relaxed space-y-2">
        <p className="text-[#555] text-[10px]">28 April 2025</p>
        <p>
          The Planning Department,
          <br />
          South Oxfordshire District Council
        </p>
        <p className="font-semibold text-[#1B2A4A] text-[10px] uppercase tracking-wide">
          Re: Planning Application 2025/1234/FUL — Formal Objection
        </p>
        <p>Dear Sir/Madam,</p>
        <p>
          I write to formally object to the above planning application on behalf of
          local residents adjacent to the proposed development site at...
        </p>

        {/* Blurred section */}
        <div className="relative mt-2">
          <div className="blur-sm select-none space-y-1.5">
            <p className="font-bold text-[#1B2A4A]">1. Impact on Highway Safety</p>
            <p>
              The proposed development of 45 residential units would generate
              significant additional traffic movements on a road network that is
              already operating at capacity during peak hours. Policy T1 of the...
            </p>
            <p className="font-bold text-[#1B2A4A]">2. Design and Character</p>
            <p>
              The proposed four-storey development is wholly out of character with
              the surrounding two-storey Victorian terraces. NPPF para. 130 requires
              that development...
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white flex items-end justify-center pb-3">
            <span className="text-[#1B2A4A] text-xs font-semibold bg-white/90 px-3 py-1 rounded-full border border-[#DDD8D0] shadow-sm">
              Your letter awaits →
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
