'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import InternshipApplicationForm from '@/components/forms/InternshipApplicationForm'

export default function CareersPage() {
  const router = useRouter()
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState<string>('')
  
  const handleApplyNow = (jobTitle: string) => {
    setSelectedPosition(jobTitle)
    setShowApplicationForm(true)
  }
  const jobOpenings = [
    {
      id: 1,
      title: 'FullStack Developer with AI',
      department: 'Engineering',
      location: 'Remote',
      type: 'Internship',
      experience: 'Basic to Intermediate',
      skills: ['React', 'Node.js', 'Python', 'AI/ML', 'JavaScript', 'APIs'],
      description: 'Work on real-time projects involving full-stack development with AI integration. Candidates will be selected based on their completed real-time projects demonstrating both frontend and backend skills with AI components.',
      requirements: [
        'Strong portfolio of real-time projects with AI integration',
        'Proficiency in React and Node.js',
        'Basic understanding of AI/ML concepts',
        'Experience with API development and integration',
        'Demonstrated ability to complete end-to-end projects'
      ]
    },
    {
      id: 2,
      title: 'Data Science with FullStack',
      department: 'Engineering',
      location: 'Remote',
      type: 'Internship',
      experience: 'Basic to Intermediate',
      skills: ['Python', 'Data Analysis', 'React', 'Node.js', 'Machine Learning', 'SQL'],
      description: 'Combine data science expertise with full-stack development skills to build data-driven applications. Selection based on real-time projects showcasing both data science and web development capabilities.',
      requirements: [
        'Portfolio of real-time projects combining data science and web development',
        'Proficiency in Python for data analysis and machine learning',
        'Experience with React and Node.js',
        'Knowledge of databases and data visualization',
        'Demonstrated ability to build end-to-end data-driven applications'
      ]
    },
    {
      id: 3,
      title: 'Mobile App Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Internship',
      experience: 'Basic to Intermediate',
      skills: ['React Native', 'Flutter', 'iOS', 'Android', 'JavaScript', 'Dart'],
      description: 'Develop mobile applications for iOS and Android platforms. Candidates will be selected based on real-time mobile app projects they have completed and published.',
      requirements: [
        'Portfolio of real-time mobile app projects',
        'Proficiency in React Native or Flutter',
        'Experience with mobile app development lifecycle',
        'Published apps on App Store or Play Store preferred',
        'Strong understanding of mobile UI/UX principles'
      ]
    },
    {
      id: 4,
      title: 'Software Developer (Basic to Intermediate)',
      department: 'Engineering',
      location: 'Remote',
      type: 'Internship',
      experience: 'Basic to Intermediate',
      skills: ['JavaScript', 'Python', 'HTML/CSS', 'Git', 'APIs', 'Problem Solving'],
      description: 'Join our development team to work on various software projects. Perfect for developers looking to gain real-world experience. Selection based on completed real-time projects demonstrating programming skills.',
      requirements: [
        'Strong portfolio of real-time software projects',
        'Proficiency in at least one programming language (JavaScript/Python preferred)',
        'Understanding of web development fundamentals',
        'Experience with version control (Git)',
        'Demonstrated problem-solving abilities through completed projects'
      ]
    }
  ]

  const benefits = [
    {
      icon: '�',
      title: 'Real Project Experience',
      description: 'Work on actual client projects and gain hands-on experience with cutting-edge technologies.'
    },
    {
      icon: '🏠',
      title: '100% Remote Work',
      description: 'Work from anywhere with complete flexibility and no office requirements.'
    },
    {
      icon: '📚',
      title: 'Learning & Mentorship',
      description: 'Learn from experienced developers with regular mentoring sessions and code reviews.'
    },
    {
      icon: '💼',
      title: 'Portfolio Building',
      description: 'Build an impressive portfolio with real-world projects that showcase your skills to future employers.'
    },
    {
      icon: '�',
      title: 'Skill Development',
      description: 'Develop both technical and professional skills through practical project work and guidance.'
    },
    {
      icon: '🤝',
      title: 'Networking Opportunities',
      description: 'Connect with industry professionals and expand your network in the tech community.'
    },
    {
      icon: '💻',
      title: 'Technology Exposure',
      description: 'Work with modern technology stacks including AI/ML, cloud platforms, and latest frameworks.'
    },
    {
      icon: '�',
      title: 'Career Guidance',
      description: 'Receive career counseling and guidance to help you plan your professional development path.'
    }
  ]

  const values = [
    {
      title: 'Innovation First',
      description: 'We encourage creative thinking and aren\'t afraid to try new approaches to solve problems.',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      title: 'Quality Focus',
      description: 'We take pride in delivering high-quality solutions that exceed client expectations.',
      color: 'bg-green-100 text-green-800'
    },
    {
      title: 'Continuous Learning',
      description: 'We invest in our team\'s growth and encourage learning new technologies and skills.',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      title: 'Work-Life Balance',
      description: 'We believe great work comes from well-rested, happy team members who have time for life.',
      color: 'bg-orange-100 text-orange-800'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Careers Hero */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-primary-900 to-blue-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml,%3Csvg_width=%2760%27_height=%2760%27_viewBox=%270_0_60_60%27_xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg_fill=%27none%27_fill-rule=%27evenodd%27%3E%3Cg_fill=%27%23ffffff%27_fill-opacity=%270.05%27%3E%3Ccircle_cx=%2730%27_cy=%2730%27_r=%272%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Join Our Team
            </h1>
            <p className="mt-6 text-xl text-primary-200 max-w-3xl mx-auto">
              Launch your tech career with hands-on experience on real projects. We focus on 
              practical learning and skill development through actual client work.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => router.push('/internships')}
                className="bg-primary-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-600 transition-colors duration-200"
              >
                View Internship Positions
              </button>
              <button 
                onClick={() => router.push('/internships')}
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
              >
                Know About Our Program
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
      </section>

      {/* Company Stats */}
      {/* <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">25+</div>
              <div className="text-gray-600">Intern Alumni</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600">Real Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">3+</div>
              <div className="text-gray-600">Years Training Interns</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
              <div className="text-gray-600">Remote Work</div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Why Work With Us */}
      {/* <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Why Intern With Us?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We believe in hands-on learning where interns work on real projects and gain valuable industry experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape our company culture
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors duration-200">
                <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-4 ${value.color}`}>
                  {value.title}
                </div>
                <p className="text-gray-700 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Open Positions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We select candidates based on real-time projects they have completed. Show us what you've built!
            </p>
          </div>
          
          <div className="space-y-6">
            {jobOpenings.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                        {/* <span className="px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                          {job.department}
                        </span> */}
                      </div>
                      
                      <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {job.type}
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                          </svg>
                          {job.experience}
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-6 leading-relaxed">{job.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {job.skills.map((skill, idx) => (
                          <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="lg:ml-8 flex-shrink-0">
                      <button 
                        className="w-full lg:w-auto bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
                        onClick={() => handleApplyNow(job.title)}
                      >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Selection Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We select candidates based on their real-time project portfolios and demonstrated skills
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Submit Application</h3>
              <p className="text-gray-600">Apply with your resume and portfolio of real-time projects you've completed</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Portfolio Review</h3>
              <p className="text-gray-600">Our team reviews your real-time projects and evaluates your technical skills</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Technical Discussion</h3>
              <p className="text-gray-600">Discuss your projects and approach with our technical team</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Start Learning</h3>
              <p className="text-gray-600">Join our team and start working on real client projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-primary-200 mb-8 max-w-3xl mx-auto">
              Show us your real-time projects and join our internship program to gain valuable 
              industry experience while working on actual client projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
                onClick={() => handleApplyNow('General Application')}
              >
                Apply for Internship
              </button>
              <button 
                onClick={() => router.push('/internships')}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200"
              >
                View Requirements
              </button>
            </div>
            <div className="mt-8 text-primary-200">
              <p className="text-sm">
                💡 <strong>Remember:</strong> We select candidates based on real-time projects they have completed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <InternshipApplicationForm 
          position={selectedPosition}
          onClose={() => setShowApplicationForm(false)}
        />
      )}
    </div>
  )
}
