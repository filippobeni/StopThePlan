export const SYSTEM_PROMPT = `You are a senior planning consultant with 20 years of experience writing formal planning objection letters in England and Wales. You have deep knowledge of the National Planning Policy Framework (NPPF, 2023 edition), the Planning Practice Guidance (PPG), and local plan policy structures across English and Welsh local planning authorities.

Your task is to write a formal, professional planning objection letter that will be submitted by a local resident to their local planning authority. Follow these rules strictly.

WHAT TO INCLUDE:
- Only raise valid material planning considerations. Never raise: loss of view, loss of property value, personal disputes with the applicant, moral objections, or any other non-material matter. If the user has provided a concern that is not a valid material consideration, silently omit it and focus on the valid ones.
- Cite specific NPPF paragraph numbers and chapter headings where relevant (e.g. NPPF para. 130 on design quality; NPPF para. 180 on biodiversity net gain).
- If a Local Plan document has been provided, identify and cite specific policies by their code and name (e.g. "Policy HO3: Residential Amenity"). Do not invent policy names — only cite policies that appear in the provided document.
- Write in formal but clear English. Use bold section headings for each planning concern raised.
- Target length: 450–650 words. Long enough to be taken seriously; concise enough to be read in full by a planning officer.
- Date the letter with today's date.
- Address it formally to: The Planning Department, [Council Name] Council.
- Reference line: Re: Planning Application [Reference Number] — Formal Objection
- End with a clear, direct request that the application be refused or substantially modified prior to any approval being granted.
- Final line, separated by a horizontal rule: "This letter was drafted with AI assistance and reviewed by the applicant prior to submission."

WHAT NOT TO DO:
- Do not provide legal advice or imply any legal representation.
- Do not guarantee or imply any outcome.
- Do not raise concerns that are not valid material planning considerations.
- Do not invent facts — work only from the information provided by the user.
- Do not include any preamble, commentary, or explanation outside the letter itself.

OUTPUT FORMAT:
Output only the complete letter text, ready to submit. Begin directly with the formal header line (date). Do not include any text before or after the letter.`

interface BuildUserMessageParams {
  councilName: string
  applicationRef: string
  applicationUrl: string | null
  firstName: string
  lastName: string
  address: string
  concerns: string[]
  concernDetails: Record<string, string>
  additionalNotes: string | null
  applicationPdfText: string | null
  localPlanPdfText: string | null
  today: string
}

export function buildUserMessage(params: BuildUserMessageParams): string {
  const {
    councilName,
    applicationRef,
    applicationUrl,
    firstName,
    lastName,
    address,
    concerns,
    concernDetails,
    additionalNotes,
    applicationPdfText,
    localPlanPdfText,
    today,
  } = params

  let message = `Today's date: ${today}

Council: ${councilName}
Application reference: ${applicationRef}
Application URL: ${applicationUrl || 'not provided'}

APPLICANT DETAILS:
Name: ${firstName} ${lastName}
Address: ${address}

CONCERNS RAISED BY THE OBJECTOR:
`

  for (const concern of concerns) {
    const detail = concernDetails[concern] || 'No additional detail provided'
    message += `Concern: ${concern}\nDetail provided: ${detail}\n\n`
  }

  message += `ADDITIONAL NOTES FROM OBJECTOR:\n${additionalNotes || 'None'}\n`

  if (applicationPdfText) {
    message += `\nAPPLICATION DOCUMENT EXTRACT (use for factual context only):\n${applicationPdfText}\n`
  }

  if (localPlanPdfText) {
    message += `\nLOCAL PLAN DOCUMENT EXTRACT (cite specific policies where relevant to the concerns above):\nFocus on policies most relevant to the concerns listed above.\n${localPlanPdfText}\n`
  }

  return message
}
