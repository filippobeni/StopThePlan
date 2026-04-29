import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Link,
  Button,
} from '@react-email/components'

interface LetterDeliveryEmailProps {
  firstName: string
  applicationRef: string
  councilName: string
  submissionId: string
  userOrdinal: string
  reviewUrl: string
  councilPortalUrl: string | null
}

export function LetterDeliveryEmail({
  firstName,
  applicationRef,
  councilName,
  userOrdinal,
  reviewUrl,
  councilPortalUrl,
}: LetterDeliveryEmailProps) {
  return (
    <Html lang="en">
      <Head />
      <Body style={{ backgroundColor: '#F7F6F2', fontFamily: 'Inter, Arial, sans-serif' }}>
        <Container style={{ maxWidth: 560, margin: '0 auto', padding: '32px 20px' }}>
          {/* Header */}
          <Section style={{ backgroundColor: '#1B2A4A', borderRadius: 8, padding: '16px 24px', marginBottom: 24 }}>
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', margin: 0 }}>
              StopThePlan
            </Text>
          </Section>

          {/* Body */}
          <Section style={{ backgroundColor: '#fff', borderRadius: 8, padding: '24px', border: '1px solid #DDD8D0' }}>
            <Text style={{ fontSize: 16, color: '#1A1A1A', marginBottom: 16 }}>
              Hi {firstName},
            </Text>
            <Text style={{ fontSize: 15, color: '#1A1A1A', lineHeight: 1.6, fontWeight: 'bold' }}>
              Your planning objection letter is attached and ready to submit.
            </Text>
            <Text style={{ fontSize: 14, color: '#555', lineHeight: 1.6 }}>
              <strong>What to do next:</strong>
            </Text>
            <Text style={{ fontSize: 14, color: '#555', lineHeight: 1.6 }}>
              1. Review the letter and personalise any sections you wish.<br />
              2. Submit it via{' '}
              {councilPortalUrl ? (
                <Link href={councilPortalUrl} style={{ color: '#1B2A4A' }}>
                  {councilName}&apos;s planning portal
                </Link>
              ) : (
                `${councilName}'s planning portal`
              )}{' '}
              before the consultation deadline.<br />
              3. Save a copy for your records.
            </Text>

            <Hr style={{ borderColor: '#DDD8D0', margin: '20px 0' }} />

            {/* Review request */}
            <Section style={{ backgroundColor: '#F7F6F2', borderRadius: 8, padding: '16px 20px' }}>
              <Text style={{ fontSize: 14, color: '#1A1A1A', lineHeight: 1.6, margin: '0 0 12px' }}>
                You are our <strong>{userOrdinal} user</strong>. We&apos;re a small team trying to help
                as many people as possible fight planning applications they care about. If your letter
                was useful, a quick review would help others in your situation find us — it takes about
                10 seconds.
              </Text>
              <Button
                href={reviewUrl}
                style={{
                  backgroundColor: '#E8A020',
                  color: '#fff',
                  borderRadius: 6,
                  padding: '10px 20px',
                  fontSize: 14,
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                ⭐ Leave a review →
              </Button>
            </Section>

            <Hr style={{ borderColor: '#DDD8D0', margin: '20px 0' }} />

            <Text style={{ fontSize: 12, color: '#856404', backgroundColor: '#FFF3CD', padding: '10px 14px', borderRadius: 6, borderLeft: '3px solid #E8A020', lineHeight: 1.5 }}>
              This is not legal advice. StopThePlan is an AI-assisted drafting tool. Review the letter
              before submitting. Reference: {applicationRef}
            </Text>
          </Section>

          <Text style={{ fontSize: 12, color: '#999', textAlign: 'center', marginTop: 16 }}>
            © 2025 StopThePlan. Not a law firm.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}
