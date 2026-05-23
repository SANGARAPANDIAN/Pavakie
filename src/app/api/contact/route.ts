import { NextRequest, NextResponse } from 'next/server'
import { emailService } from '@/lib/emailService'

export async function POST(request: NextRequest) {
  try {
    console.log('Contact API called')
    
    // Parse the request body
    const body = await request.json()
    console.log('Request body:', body)
    
    // Validate required fields
    const { firstName, lastName, email, service, message } = body
    
    if (!firstName || !lastName || !email || !service || !message) {
      console.log('Missing required fields')
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      console.log('Invalid email format:', email)
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Check email service configuration
    console.log('Verifying email connection...')
    const connectionValid = await emailService.verifyConnection()
    console.log('Email connection status:', connectionValid)
    
    if (!connectionValid) {
      console.log('Email service configuration error')
      return NextResponse.json({
        success: true, // Still return success for form submission
        message: 'Contact form submitted successfully. We will get back to you soon.',
        warning: 'Email notification may be delayed due to configuration.'
      })
    }

    // Send confirmation email to user
    console.log('Sending confirmation email to user...')
    const userEmailSent = await emailService.sendContactConfirmation(body)
    console.log('User email sent:', userEmailSent)
    
    // Send notification email to team
    console.log('Sending notification email to team...')
    const teamEmailSent = await emailService.sendContactNotification(body)
    console.log('Team email sent:', teamEmailSent)

    // Return success even if emails fail (graceful degradation)
    return NextResponse.json({
      success: true,
      message: userEmailSent 
        ? 'Contact form submitted successfully. Confirmation email sent.'
        : 'Contact form submitted successfully. We will get back to you soon.',
      emailStatus: {
        userEmail: userEmailSent,
        teamEmail: teamEmailSent
      }
    })

  } catch (error) {
    console.error('Contact form submission error:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : String(error)
      },
      { status: 500 }
    )
  }
}
