import { NextRequest, NextResponse } from 'next/server'
import { sendInternshipApplicationEmails } from '@/lib/emailService'
import path from 'path'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    // Extract form fields
    const applicationData = {
      // Personal Information
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      dateOfBirth: formData.get('dateOfBirth') as string,
      gender: formData.get('gender') as string,
      
      // Academic Information
      college: formData.get('college') as string,
      course: formData.get('course') as string,
      year: formData.get('year') as string,
      cgpa: formData.get('cgpa') as string,
      graduationYear: formData.get('graduationYear') as string,
      
      // Technical Information
      position: formData.get('position') as string,
      skills: JSON.parse(formData.get('skills') as string || '[]'),
      experience: formData.get('experience') as string,
      portfolioUrl: formData.get('portfolioUrl') as string,
      githubUrl: formData.get('githubUrl') as string,
      linkedinUrl: formData.get('linkedinUrl') as string,
      
      // Project Information
      projects: JSON.parse(formData.get('projects') as string || '[]'),
      
      // Additional Information
      availability: formData.get('availability') as string,
      duration: formData.get('duration') as string,
      motivation: formData.get('motivation') as string,
      expectations: formData.get('expectations') as string,
    }

    // Handle resume file
    const resumeFile = formData.get('resume') as File
    let resumePath = ''
    
    if (resumeFile && resumeFile.size > 0) {
      // Create uploads directory if it doesn't exist
      const uploadsDir = path.join(process.cwd(), 'uploads', 'resumes')
      if (!existsSync(uploadsDir)) {
        await mkdir(uploadsDir, { recursive: true })
      }

      // Generate unique filename
      const timestamp = Date.now()
      const sanitizedName = `${applicationData.firstName}_${applicationData.lastName}`.replace(/[^a-zA-Z0-9]/g, '_')
      const fileExtension = path.extname(resumeFile.name)
      const fileName = `${sanitizedName}_${timestamp}${fileExtension}`
      
      // Save file
      resumePath = path.join(uploadsDir, fileName)
      const bytes = await resumeFile.arrayBuffer()
      const buffer = Buffer.from(bytes)
      await writeFile(resumePath, buffer)
      
      console.log('Resume saved to:', resumePath)
    }

    // Basic validation
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'position', 'college', 'course']
    for (const field of requiredFields) {
      if (!applicationData[field as keyof typeof applicationData]) {
        return NextResponse.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        )
      }
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(applicationData.email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    // Send emails
    await sendInternshipApplicationEmails({
      ...applicationData,
      resumePath: resumePath || undefined
    })

    return NextResponse.json(
      { 
        success: true, 
        message: 'Application submitted successfully! You will receive a confirmation email shortly.' 
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('Internship application submission error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to submit application. Please try again later.' 
      },
      { status: 500 }
    )
  }
}
