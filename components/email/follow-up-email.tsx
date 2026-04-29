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

interface FollowUpEmailProps {
  firstName: string
  applicationRef: string
  reviewUrl: string
}

export function FollowUpEmail({ firstName, applicationRef, reviewUrl }: FollowUpEmailProps) {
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

          <Section style={{ backgroundColor: '#fff', borderRadius: 8, padding: '24px', border: '1px solid #DDD8D0' }}>
            <Text style={{ fontSize: 16, color: '#1A1A1A', marginBottom: 16 }}>
              Hi {firstName},
            </Text>
            <Text style={{ fontSize: 15, color: '#1A1A1A', lineHeight: 1.6 }}>
              Just checking in — did you get a chance to submit your objection letter for{' '}
              <strong>{applicationRef}</strong>?
            </Text>
            <Text style={{ fontSize: 14, color: '#555', lineHeight: 1.6 }}>
              Don&apos;t forget to check the consultation deadline on your council&apos;s planning
              portal. Most consultations close within 21 days of the application being publicised.
            </Text>
            <Text style={{ fontSize: 14, color: '#555', lineHeight: 1.6 }}>
              If you&apos;d like any changes to the letter, just reply to this email with what
              you&apos;d like adjusted — we&apos;ll update it and resend for free.
            </Text>

            <Hr style={{ borderColor: '#DDD8D0', margin: '20px 0' }} />

            <Text style={{ fontSize: 14, color: '#555', lineHeight: 1.6 }}>
              If you haven&apos;t already, we&apos;d really appreciate a quick review:
            </Text>
            <Button
              href={reviewUrl}
              style={{
                backgroundColor: '#1B2A4A',
                color: '#fff',
                borderRadius: 6,
                padding: '10px 20px',
                fontSize: 14,
                fontWeight: 'bold',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Leave a review →
            </Button>

            <Hr style={{ borderColor: '#DDD8D0', margin: '20px 0' }} />
            <Text style={{ fontSize: 12, color: '#999', lineHeight: 1.5 }}>
              This is not legal advice. StopThePlan is an AI-assisted drafting tool.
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
