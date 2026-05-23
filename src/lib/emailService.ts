// Email service configuration using Nodemailer with Hostinger SMTP
import * as nodemailer from 'nodemailer'

export interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  service: string
  budget?: string
  message: string
}

export interface InternshipApplicationData {
  // Personal Information
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: string
  
  // Academic Information
  college: string
  course: string
  year: string
  cgpa: string
  graduationYear: string
  
  // Technical Information
  position: string
  skills: string[]
  experience: string
  portfolioUrl?: string
  githubUrl: string
  linkedinUrl?: string
  
  // Project Information
  projects: Array<{
    name: string
    description: string
    technologies: string
    url: string
  }>
  
  // Additional Information
  availability: string
  duration: string
  motivation: string
  expectations: string
  
  // Resume file path
  resumePath?: string
}

class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    // Check if environment variables are properly set
    const requiredEnvVars = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM']
    const missingVars = requiredEnvVars.filter(varName => !process.env[varName] || process.env[varName] === 'your_email_password_here')
    
    if (missingVars.length > 0) {
      console.error('Missing or placeholder email environment variables:', missingVars)
      console.error('Please configure your .env.local file with actual email credentials')
    }

    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // mail.pavakie.com
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER, // support@pavakie.com
        pass: process.env.SMTP_PASS, // your email password
      },
      tls: {
        rejectUnauthorized: false
      }
    })
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      // Check if email is properly configured
      if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_PASS === 'your_email_password_here') {
        console.log('Email not configured properly, skipping email send')
        return false
      }

      const mailOptions = {
        from: `"Pavakie" <${process.env.SMTP_FROM}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
      }

      console.log('Sending email to:', options.to)
      const result = await this.transporter.sendMail(mailOptions)
      console.log('Email sent successfully:', result.messageId)
      return true
    } catch (error) {
      console.error('Email sending failed:', error)
      if (error instanceof Error) {
        console.error('Error details:', error.message)
      }
      return false
    }
  }

  // Contact form confirmation email to user
  async sendContactConfirmation(data: ContactFormData): Promise<boolean> {
    const html = this.getContactConfirmationTemplate(data)
    
    return this.sendEmail({
      to: data.email,
      subject: 'Thank you for contacting Pavakie',
      html,
      text: `Dear ${data.firstName}, we have received your inquiry about ${data.service} and will get back to you within 24 hours.`
    })
  }

  // Internal notification email about new contact
  async sendContactNotification(data: ContactFormData): Promise<boolean> {
    const html = this.getContactNotificationTemplate(data)
    
    return this.sendEmail({
      to: process.env.SMTP_FROM || 'support@pavakie.com',
      subject: `New Contact Form Submission - ${data.service}`,
      html,
      text: `New contact from ${data.firstName} ${data.lastName} (${data.email}) about ${data.service}`
    })
  }

  // Comprehensive internship application emails (new format)
  async sendInternshipApplicationEmails(data: InternshipApplicationData): Promise<void> {
    // Send confirmation email to applicant
    const userEmailSent = await this.sendInternshipApplicationConfirmation(data)
    
    // Send notification email to team
    const teamEmailSent = await this.sendInternshipApplicationNotification(data)

    if (!userEmailSent) {
      console.error('Failed to send confirmation email to applicant')
    }
    
    if (!teamEmailSent) {
      console.error('Failed to send notification email to team')
    }
  }

  // New comprehensive confirmation email
  private async sendInternshipApplicationConfirmation(data: InternshipApplicationData): Promise<boolean> {
    const html = this.getComprehensiveInternshipConfirmationTemplate(data)
    
    return this.sendEmail({
      to: data.email,
      subject: `Application Received - ${data.position} Internship at Pavakie`,
      html,
      text: `Dear ${data.firstName}, we have received your application for ${data.position}. We will review it and get back to you within 3-5 business days.`
    })
  }

  // New comprehensive notification email
  private async sendInternshipApplicationNotification(data: InternshipApplicationData): Promise<boolean> {
    const html = this.getComprehensiveInternshipNotificationTemplate(data)
    
    return this.sendEmail({
      to: process.env.SMTP_FROM || 'support@pavakie.com',
      subject: `New Internship Application - ${data.position} - ${data.firstName} ${data.lastName}`,
      html,
      text: `New comprehensive internship application from ${data.firstName} ${data.lastName} (${data.email}) for ${data.position}`
    })
  }

  // Legacy internship application functions (for backward compatibility)
  async sendInternshipConfirmation(data: { name: string; email: string; phone: string; position: string; portfolio: string; experience: string }): Promise<boolean> {
    const html = this.getInternshipConfirmationTemplate(data)
    
    return this.sendEmail({
      to: data.email,
      subject: 'Internship Application Received - Pavakie',
      html,
      text: `Dear ${data.name}, we have received your application for ${data.position}. We will review it and get back to you soon.`
    })
  }

  // Internal notification about internship application (legacy)
  async sendInternshipNotification(data: { name: string; email: string; phone: string; position: string; portfolio: string; experience: string }): Promise<boolean> {
    const html = this.getInternshipNotificationTemplate(data)
    
    return this.sendEmail({
      to: process.env.SMTP_FROM || 'support@pavakie.com',
      subject: `New Internship Application - ${data.position}`,
      html,
      text: `New internship application from ${data.name} (${data.email}) for ${data.position}`
    })
  }

  // Email Templates
  private getContactConfirmationTemplate(data: ContactFormData): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Thank you for contacting Pavakie</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: white; }
        .header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 40px 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 28px; font-weight: 600; }
        .content { padding: 40px 30px; }
        .content h2 { color: #1e40af; margin-top: 0; }
        .info-box { background: #f8fafc; border-left: 4px solid #3b82f6; padding: 20px; margin: 20px 0; }
        .footer { background: #f8fafc; padding: 30px; text-align: center; color: #666; border-top: 1px solid #e5e7eb; }
        .button { display: inline-block; padding: 12px 24px; background: #3b82f6; color: white; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 20px 0; }
        .social-links { margin: 20px 0; }
        .social-links a { color: #3b82f6; text-decoration: none; margin: 0 10px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="https://pavakie.com/logo_white.png" alt="Pavakie Logo" style="height: 40px; margin-bottom: 15px;" />
          <h1>Thank you for contacting Pavakie!</h1>
          <p>We've received your inquiry and will respond soon</p>
        </div>
        <div class="content">
          <h2>Dear ${data.firstName},</h2>
          <p>Thank you for reaching out to Pavakie. We have successfully received your inquiry about <strong>${data.service}</strong> and appreciate your interest in our services.</p>
          
          <div class="info-box">
            <h3>What happens next?</h3>
            <ul>
              <li>Our team will review your requirements within 24 hours</li>
              <li>We'll prepare a personalized response addressing your specific needs</li>
              <li>You'll receive a detailed proposal with timelines and pricing</li>
              <li>We'll schedule a free consultation call if needed</li>
            </ul>
          </div>

          <p><strong>Your submission details:</strong></p>
          <ul>
            <li><strong>Name:</strong> ${data.firstName} ${data.lastName}</li>
            <li><strong>Service:</strong> ${data.service}</li>
            ${data.budget ? `<li><strong>Budget:</strong> ${data.budget}</li>` : ''}
            <li><strong>Message:</strong> ${data.message}</li>
          </ul>

          <p>If you have any urgent questions, feel free to reach out to us directly at support@pavakie.com or call us at +91 8870307764.</p>
          
          <a href="https://pavakie.com/services" class="button">Explore Our Services</a>
          
          <p>Best regards,<br><strong>The Pavakie Team</strong></p>
        </div>
        <div class="footer">
          <p><strong>Pavakie Pvt. Ltd.</strong><br>
          Right Grand City, Coimbatore, Tamil Nadu 641202<br>
          📧 support@pavakie.com | 📞 +91 8870307764</p>
          
          <div class="social-links">
            <a href="https://pavakie.com">Website</a> •
            <a href="https://pavakie.com/about">About Us</a> •
            <a href="https://pavakie.com/blog">Blog</a>
          </div>
          
          <p style="font-size: 12px; color: #999;">
            This is an automated message. Please do not reply directly to this email.
          </p>
        </div>
      </div>
    </body>
    </html>
    `
  }

  private getContactNotificationTemplate(data: ContactFormData): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Contact Form Submission</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #dc2626; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
        .field { margin: 15px 0; padding: 10px; background: white; border-radius: 4px; }
        .field strong { color: #374151; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="https://pavakie.com/logo_icon.png" alt="Pavakie Logo" style="height: 30px; margin-bottom: 10px;" />
          <h2>🔔 New Contact Form Submission</h2>
        </div>
        <div class="content">
          <div class="field"><strong>Name:</strong> ${data.firstName} ${data.lastName}</div>
          <div class="field"><strong>Email:</strong> ${data.email}</div>
          ${data.phone ? `<div class="field"><strong>Phone:</strong> ${data.phone}</div>` : ''}
          <div class="field"><strong>Service Interest:</strong> ${data.service}</div>
          ${data.budget ? `<div class="field"><strong>Budget:</strong> ${data.budget}</div>` : ''}
          <div class="field"><strong>Message:</strong><br>${data.message}</div>
          <div class="field"><strong>Submitted:</strong> ${new Date().toLocaleString()}</div>
        </div>
      </div>
    </body>
    </html>
    `
  }

  private getInternshipConfirmationTemplate(data: { name: string; email: string; phone: string; position: string; portfolio: string; experience: string }): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Internship Application Received</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: white; }
        .header { background: linear-gradient(135deg, #059669, #10b981); color: white; padding: 40px 30px; text-align: center; }
        .content { padding: 40px 30px; }
        .timeline { background: #f0fdf4; border-left: 4px solid #10b981; padding: 20px; margin: 20px 0; }
        .footer { background: #f8fafc; padding: 30px; text-align: center; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="https://pavakie.com/logo_white.png" alt="Pavakie Logo" style="height: 40px; margin-bottom: 15px;" />
          <h1>🎉 Application Received!</h1>
          <p>Thank you for applying to our internship program</p>
        </div>
        <div class="content">
          <h2>Dear ${data.name},</h2>
          <p>Congratulations! We have successfully received your application for the <strong>${data.position}</strong> internship position.</p>
          
          <div class="timeline">
            <h3>Selection Timeline:</h3>
            <ul>
              <li><strong>Week 1:</strong> Application review and portfolio assessment</li>
              <li><strong>Week 2:</strong> Technical interview (if shortlisted)</li>
              <li><strong>Week 3:</strong> Project assignment</li>
              <li><strong>Week 4:</strong> Final selection and onboarding</li>
            </ul>
          </div>

          <p>We will carefully review your application and portfolio. If you are shortlisted, we will contact you within 5-7 business days to schedule your technical interview.</p>
          
          <p>Meanwhile, we encourage you to:</p>
          <ul>
            <li>Continue working on your projects</li>
            <li>Stay updated with the latest technologies</li>
            <li>Follow our blog for industry insights</li>
          </ul>

          <p>Best of luck with your application!</p>
          <p>Best regards,<br><strong>Pavakie Recruitment Team</strong></p>
        </div>
        <div class="footer">
          <p><strong>Pavakie Pvt. Ltd.</strong><br>
          📧 support@pavakie.com | 📞 +91 8870307764</p>
        </div>
      </div>
    </body>
    </html>
    `
  }

  private getInternshipNotificationTemplate(data: { name: string; email: string; phone: string; position: string; portfolio: string; experience: string }): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Internship Application</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #7c3aed; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
        .field { margin: 15px 0; padding: 10px; background: white; border-radius: 4px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="https://pavakie.com/logo_icon.png" alt="Pavakie Logo" style="height: 30px; margin-bottom: 10px;" />
          <h2>💼 New Internship Application</h2>
        </div>
        <div class="content">
          <div class="field"><strong>Name:</strong> ${data.name}</div>
          <div class="field"><strong>Email:</strong> ${data.email}</div>
          <div class="field"><strong>Phone:</strong> ${data.phone}</div>
          <div class="field"><strong>Position:</strong> ${data.position}</div>
          <div class="field"><strong>Portfolio:</strong> <a href="${data.portfolio}" target="_blank">${data.portfolio}</a></div>
          <div class="field"><strong>Experience:</strong> ${data.experience}</div>
          <div class="field"><strong>Applied:</strong> ${new Date().toLocaleString()}</div>
        </div>
      </div>
    </body>
    </html>
    `
  }

  // New comprehensive templates
  private getComprehensiveInternshipConfirmationTemplate(data: InternshipApplicationData): string {
    const fullName = `${data.firstName} ${data.lastName}`
    const positionTitles: { [key: string]: string } = {
      'fullstack-ai': 'FullStack Developer with AI',
      'data-science': 'Data Science with FullStack',
      'mobile-app': 'Mobile App Developer',
      'software-developer': 'Software Developer (Basic to Intermediate)'
    }
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Internship Application Received - Pavakie</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f8fafc; }
        .container { max-width: 650px; margin: 0 auto; background: white; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 40px 30px; text-align: center; }
        .header h1 { margin: 0; font-size: 28px; font-weight: 600; }
        .header p { margin: 10px 0 0; font-size: 16px; opacity: 0.9; }
        .content { padding: 40px 30px; }
        .content h2 { color: #1e40af; margin-top: 0; font-size: 22px; }
        .highlight-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 20px; margin: 25px 0; border-radius: 0 8px 8px 0; }
        .timeline { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 25px; margin: 25px 0; }
        .timeline h3 { color: #166534; margin-top: 0; }
        .timeline ul li { margin: 8px 0; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0; }
        .info-item { background: #f8fafc; padding: 15px; border-radius: 6px; border: 1px solid #e2e8f0; }
        .info-item strong { color: #374151; }
        .button { display: inline-block; padding: 14px 28px; background: #3b82f6; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; margin: 25px 0; text-align: center; }
        .footer { background: #1f2937; color: #d1d5db; padding: 30px; text-align: center; }
        .footer strong { color: white; }
        .social-links { margin: 20px 0; }
        .social-links a { color: #60a5fa; text-decoration: none; margin: 0 10px; }
        @media (max-width: 600px) {
          .info-grid { grid-template-columns: 1fr; }
          .content { padding: 20px; }
          .header { padding: 20px; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="https://pavakie.com/logo_white.png" alt="Pavakie Logo" style="height: 45px; margin-bottom: 15px;" />
          <h1>🎉 Application Received!</h1>
          <p>Welcome to the Pavakie internship selection process</p>
        </div>
        <div class="content">
          <h2>Dear ${data.firstName},</h2>
          <p>Thank you for your interest in joining Pavakie Technologies! We have successfully received your comprehensive application for the <strong>${positionTitles[data.position] || data.position}</strong> internship position.</p>
          
          <div class="highlight-box">
            <h3>🚀 Application Summary</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Position:</strong><br>${positionTitles[data.position] || data.position}
              </div>
              <div class="info-item">
                <strong>College:</strong><br>${data.college}
              </div>
              <div class="info-item">
                <strong>Course:</strong><br>${data.course} (${data.year})
              </div>
              <div class="info-item">
                <strong>Skills:</strong><br>${data.skills.slice(0, 3).join(', ')}${data.skills.length > 3 ? ` +${data.skills.length - 3} more` : ''}
              </div>
            </div>
          </div>

          <div class="timeline">
            <h3>📅 Selection Timeline (Next 2-3 Weeks)</h3>
            <ul>
              <li><strong>Day 1-3:</strong> Application and portfolio review by our technical team</li>
              <li><strong>Day 4-7:</strong> Technical interview for shortlisted candidates</li>
              <li><strong>Week 2:</strong> Practical project assignment</li>
              <li><strong>Week 3:</strong> Final selection and onboarding process</li>
            </ul>
          </div>

          <p><strong>What makes our internship special:</strong></p>
          <ul>
            <li>🏢 Work on real client projects with immediate impact</li>
            <li>👨‍💻 Direct mentorship from industry professionals</li>
            <li>💰 Competitive paid internship with performance bonuses</li>
            <li>🌐 100% remote work flexibility</li>
            <li>📜 Industry-recognized completion certificate</li>
            <li>🚀 Potential for long-term project collaborations</li>
          </ul>

          <p><strong>Next Steps:</strong></p>
          <ol>
            <li>Our technical team will review your projects and GitHub profile within 3 business days</li>
            <li>If shortlisted, you'll receive an email with interview details</li>
            <li>Continue working on your projects to strengthen your portfolio</li>
          </ol>

          <div style="background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 20px; margin: 25px 0;">
            <h3 style="color: #92400e; margin-top: 0;">📋 Pro Tips for Your Interview</h3>
            <ul style="margin-bottom: 0; color: #92400e;">
              <li>Be ready to explain your project architectures and technical decisions</li>
              <li>Prepare to discuss challenges you faced and how you solved them</li>
              <li>Have your GitHub repositories well-documented and organized</li>
            </ul>
          </div>

          <a href="https://pavakie.com/internships" class="button">View Internship Details</a>
          
          <p>If you have any questions about the process, feel free to reach out to us at support@pavakie.com.</p>
          
          <p>We're excited about your application and look forward to potentially welcoming you to our team!</p>
          
          <p>Best regards,<br><strong>The Pavakie Recruitment Team</strong></p>
        </div>
        <div class="footer">
          <p><strong>Pavakie Technologies</strong><br>
          Arsha Grand, Right Grand City<br>
          Coimbatore, Tamil Nadu 641202, India</p>
          
          <p>📧 support@pavakie.com | 📞 +91 8870307764</p>
          
          <div class="social-links">
            <a href="https://pavakie.com">🌐 Website</a> •
            <a href="https://pavakie.com/about">👥 About Us</a> •
            <a href="https://pavakie.com/careers">💼 Careers</a>
          </div>
          
          <p style="font-size: 12px; color: #9ca3af; margin-top: 20px;">
            This is an automated confirmation. Please do not reply directly to this email.<br>
            For any queries, contact us at support@pavakie.com
          </p>
        </div>
      </div>
    </body>
    </html>
    `
  }

  private getComprehensiveInternshipNotificationTemplate(data: InternshipApplicationData): string {
    const fullName = `${data.firstName} ${data.lastName}`
    const positionTitles: { [key: string]: string } = {
      'fullstack-ai': 'FullStack Developer with AI',
      'data-science': 'Data Science with FullStack',
      'mobile-app': 'Mobile App Developer',
      'software-developer': 'Software Developer (Basic to Intermediate)'
    }
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Internship Application - ${fullName}</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.5; color: #333; margin: 0; background: #f8fafc; }
        .container { max-width: 800px; margin: 20px auto; background: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #7c3aed, #a855f7); color: white; padding: 25px 30px; border-radius: 12px 12px 0 0; }
        .header h1 { margin: 0; font-size: 24px; }
        .header p { margin: 10px 0 0; opacity: 0.9; }
        .content { padding: 30px; }
        .section { margin-bottom: 30px; }
        .section h3 { color: #374151; margin-bottom: 15px; font-size: 18px; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px; }
        .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; }
        .info-card { background: #f9fafb; padding: 18px; border-radius: 8px; border-left: 4px solid #7c3aed; }
        .info-card strong { color: #1f2937; display: block; margin-bottom: 5px; }
        .skills-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
        .skill-tag { background: #ede9fe; color: #6b21a8; padding: 4px 10px; border-radius: 16px; font-size: 12px; font-weight: 500; }
        .projects-section { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 20px; }
        .project-item { background: white; padding: 15px; margin: 10px 0; border-radius: 6px; border-left: 3px solid #10b981; }
        .urgent-banner { background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 15px; margin-bottom: 20px; }
        .urgent-banner strong { color: #dc2626; }
        .actions { background: #fffbeb; border: 1px solid #fed7aa; border-radius: 8px; padding: 20px; text-align: center; margin-top: 25px; }
        .button { display: inline-block; background: #7c3aed; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600; margin: 5px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="https://pavakie.com/logo_icon.png" alt="Pavakie Logo" style="height: 35px; margin-bottom: 10px;" />
          <h1>🎯 New Internship Application</h1>
          <p>Comprehensive application for ${positionTitles[data.position] || data.position}</p>
        </div>
        
        <div class="content">
          <div class="urgent-banner">
            <strong>⏰ Action Required:</strong> Review this application within 3 business days as per our commitment to candidates.
          </div>

          <div class="section">
            <h3>👤 Personal Information</h3>
            <div class="info-grid">
              <div class="info-card">
                <strong>Full Name</strong>
                ${fullName}
              </div>
              <div class="info-card">
                <strong>Email</strong>
                <a href="mailto:${data.email}">${data.email}</a>
              </div>
              <div class="info-card">
                <strong>Phone</strong>
                <a href="tel:${data.phone}">${data.phone}</a>
              </div>
              <div class="info-card">
                <strong>Date of Birth</strong>
                ${data.dateOfBirth} (Age: ${new Date().getFullYear() - new Date(data.dateOfBirth).getFullYear()} years)
              </div>
            </div>
          </div>

          <div class="section">
            <h3>🎓 Academic Background</h3>
            <div class="info-grid">
              <div class="info-card">
                <strong>College/University</strong>
                ${data.college}
              </div>
              <div class="info-card">
                <strong>Course & Year</strong>
                ${data.course} - ${data.year} Year
              </div>
              <div class="info-card">
                <strong>CGPA/Percentage</strong>
                ${data.cgpa}
              </div>
              <div class="info-card">
                <strong>Expected Graduation</strong>
                ${data.graduationYear}
              </div>
            </div>
          </div>

          <div class="section">
            <h3>💻 Technical Profile</h3>
            <div class="info-card">
              <strong>Position Applied For</strong>
              ${positionTitles[data.position] || data.position}
            </div>
            <div class="info-card">
              <strong>Experience Level</strong>
              ${data.experience}
            </div>
            <div class="info-card">
              <strong>Technical Skills</strong>
              <div class="skills-list">
                ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
              </div>
            </div>
            <div class="info-grid" style="margin-top: 15px;">
              ${data.githubUrl ? `
              <div class="info-card">
                <strong>GitHub Profile</strong>
                <a href="${data.githubUrl}" target="_blank">${data.githubUrl}</a>
              </div>
              ` : ''}
              ${data.portfolioUrl ? `
              <div class="info-card">
                <strong>Portfolio</strong>
                <a href="${data.portfolioUrl}" target="_blank">${data.portfolioUrl}</a>
              </div>
              ` : ''}
              ${data.linkedinUrl ? `
              <div class="info-card">
                <strong>LinkedIn</strong>
                <a href="${data.linkedinUrl}" target="_blank">${data.linkedinUrl}</a>
              </div>
              ` : ''}
            </div>
          </div>

          <div class="section">
            <div class="projects-section">
              <h3 style="color: #166534; margin-top: 0;">🚀 Projects Portfolio (${data.projects.length} project${data.projects.length > 1 ? 's' : ''})</h3>
              ${data.projects.map((project, index) => `
                <div class="project-item">
                  <h4 style="margin-top: 0; color: #1f2937;">${project.name}</h4>
                  <p><strong>Technologies:</strong> ${project.technologies}</p>
                  <p><strong>Description:</strong> ${project.description}</p>
                  ${project.url ? `<p><strong>URL:</strong> <a href="${project.url}" target="_blank">${project.url}</a></p>` : ''}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="section">
            <h3>📋 Internship Preferences</h3>
            <div class="info-grid">
              <div class="info-card">
                <strong>Availability</strong>
                ${data.availability}
              </div>
              <div class="info-card">
                <strong>Preferred Duration</strong>
                ${data.duration}
              </div>
            </div>
          </div>

          <div class="section">
            <h3>💭 Motivation & Expectations</h3>
            <div class="info-card">
              <strong>Why Pavakie?</strong>
              <p style="margin: 10px 0 0;">${data.motivation}</p>
            </div>
            <div class="info-card" style="margin-top: 15px;">
              <strong>Expectations from Internship</strong>
              <p style="margin: 10px 0 0;">${data.expectations}</p>
            </div>
          </div>

          ${data.resumePath ? `
          <div class="section">
            <h3>📄 Resume</h3>
            <div class="info-card">
              <strong>Resume File</strong>
              Resume uploaded successfully (${data.resumePath})
            </div>
          </div>
          ` : ''}

          <div class="actions">
            <h3 style="margin-top: 0; color: #92400e;">🎯 Next Actions</h3>
            <p>Review the application and GitHub profile, then proceed with the interview process if suitable.</p>
            <a href="mailto:${data.email}?subject=Internship Interview - ${positionTitles[data.position] || data.position} - Pavakie" class="button">
              📧 Schedule Interview
            </a>
            ${data.githubUrl ? `<a href="${data.githubUrl}" target="_blank" class="button">👨‍💻 View GitHub</a>` : ''}
            ${data.portfolioUrl ? `<a href="${data.portfolioUrl}" target="_blank" class="button">🌐 View Portfolio</a>` : ''}
          </div>

          <div style="margin-top: 25px; padding: 15px; background: #f3f4f6; border-radius: 6px; font-size: 14px; color: #6b7280;">
            <strong>Application submitted:</strong> ${new Date().toLocaleString()}<br>
            <strong>Application ID:</strong> ${fullName.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}
          </div>
        </div>
      </div>
    </body>
    </html>
    `
  }

  // Test email connection
  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify()
      return true
    } catch (error) {
      console.error('Email connection failed:', error)
      return false
    }
  }
}

export const emailService = new EmailService()

// Export specific functions for convenience
export const sendContactEmails = async (data: ContactFormData) => {
  await emailService.sendContactConfirmation(data)
  await emailService.sendContactNotification(data)
}

export const sendInternshipApplicationEmails = async (data: InternshipApplicationData) => {
  await emailService.sendInternshipApplicationEmails(data)
}

export default EmailService
