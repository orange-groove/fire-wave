import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resendApiKey = process.env.RESEND_API_KEY
const contactEmail = process.env.CONTACT_EMAIL
const fromEmail =
  process.env.RESEND_FROM_EMAIL || 'Fire Wave <noreply@firewavesound.com>'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isDomainVerificationError(message?: string): boolean {
  if (!message) return false
  return /domain is not verified/i.test(message) || /verify your domain/i.test(message)
}

export async function POST(request: Request) {
  try {
    if (!resendApiKey) {
      console.error('Contact form error: RESEND_API_KEY is not set')
      return NextResponse.json(
        { error: 'Email service is not configured. Please email info@firewavesound.com.' },
        { status: 500 }
      )
    }

    if (!contactEmail) {
      console.error('Contact form error: CONTACT_EMAIL is not set')
      return NextResponse.json(
        { error: 'Email service is not configured. Please email info@firewavesound.com.' },
        { status: 500 }
      )
    }

    const { name, email, phone, message } = await request.json()

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    const resend = new Resend(resendApiKey)
    const safeName = escapeHtml(String(name))
    const safeEmail = escapeHtml(String(email))
    const safePhone = phone ? escapeHtml(String(phone)) : ''
    const safeMessage = escapeHtml(String(message)).replace(/\n/g, '<br>')

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [contactEmail],
      replyTo: String(email),
      subject: `New Contact Form Submission from ${String(name).trim()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #f97316;">New Contact Form Submission</h2>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ''}
            <p><strong>Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #f97316;">
              ${safeMessage}
            </p>
          </div>
          <p style="color: #666; font-size: 12px;">
            This message was sent from the Fire Wave contact form.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)

      if (isDomainVerificationError(error.message)) {
        return NextResponse.json(
          {
            error:
              'Email delivery is temporarily unavailable. Please email info@firewavesound.com directly.',
            code: 'DOMAIN_NOT_VERIFIED',
          },
          { status: 503 }
        )
      }

      return NextResponse.json(
        {
          error:
            'Failed to send email. Please try again or email info@firewavesound.com.',
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      data,
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      {
        error:
          'Internal server error. Please email info@firewavesound.com if this continues.',
      },
      { status: 500 }
    )
  }
}
