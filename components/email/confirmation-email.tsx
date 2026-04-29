import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Link,
} from '@react-email/components'

interface ConfirmationEmailProps {
  firstName: string
  applicationRef: string
  councilName: string
  email: string
}

export function ConfirmationEmail({
  firstName,
  applicationRef,
  councilName,
  email,
}: ConfirmationEmailProps) {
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
            <Text style={{ fontSize: 15, color: '#1A1A1A', lineHeight: 1.6 }}>
              We&apos;ve received your request and our team is reviewing your concerns now.
            </Text>
            <Text style={{ fontSize: 15, color: '#1A1A1A', lineHeight: 1.6 }}>
              You&apos;ll receive your completed objection letter within <strong>15 minutes</strong> at{' '}
              <strong>{email}</strong>.
            </Text>
            <Text style={{ fontSize: 15, color: '#1A1A1A', lineHeight: 1.6 }}>
              We&apos;ll make sure your concerns are correctly framed as material planning
              considerations and that the letter is ready to submit to{' '}
              <strong>{councilName} Planning Department</strong>.
            </Text>
            <Text style={{ fontSize: 13, color: '#555', lineHeight: 1.5, fontStyle: 'italic' }}>
              Reference: {applicationRef}
            </Text>

            <Hr style={{ borderColor: '#DDD8D0', margin: '20px 0' }} />

            <Text style={{ fontSize: 12, color: '#856404', backgroundColor: '#FFF3CD', padding: '10px 14px', borderRadius: 6, borderLeft: '3px solid #E8A020', lineHeight: 1.5 }}>
              This is not legal advice. StopThePlan is an AI-assisted drafting tool. The letter is a
              professional starting point — review it before submitting.
            </Text>

            <Text style={{ fontSize: 14, color: '#555', marginTop: 20 }}>
              Questions? Reply to this email and we&apos;ll get back to you.
            </Text>
          </Section>

          <Text style={{ fontSize: 12, color: '#999', textAlign: 'center', marginTop: 16 }}>
            © 2025 StopThePlan. Not a law firm.{' '}
            <Link href="https://stoptheplan.co.uk/privacy" style={{ color: '#999' }}>Privacy</Link>
          </Text>
        </Container>
      </Body>
    </Html>
  )
}
