'use client'

import { useState } from 'react'
import InternshipApplicationForm from '@/components/forms/InternshipApplicationForm'

export default function InternshipsPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [selectedPosition, setSelectedPosition] = useState('')

  const handleApplyNow = (position: string) => {
    setSelectedPosition(position)
    setShowApplicationForm(true)
  }

  const internshipPositions = [
    {
      id: 1,
      title: 'FullStack Developer with AI',
      duration: '3-6 months',
      // stipend: '₹8,000 - ₹10,000/month',
      requirements: [
        'Strong foundation in JavaScript/TypeScript',
        'Experience with React.js and Node.js',
        'Basic understanding of AI/ML concepts',
        'Knowledge of databases (SQL/NoSQL)',
        'Familiarity with Git and version control'
      ],
      projects: [
        'Build AI-powered web applications',
        'Develop chatbot integrations',
        'Create recommendation systems',
        'Work on real-time data processing'
      ]
    },
    {
      id: 2,
      title: 'Data Science with FullStack',
      duration: '3-6 months',
      // stipend: '₹18,000 - ₹28,000/month',
      requirements: [
        'Strong foundation in Python/R',
        'Knowledge of data analysis libraries (Pandas, NumPy)',
        'Understanding of machine learning algorithms',
        'Experience with data visualization tools',
        'Basic web development skills (HTML, CSS, JavaScript)'
      ],
      projects: [
        'Build predictive analytics dashboards',
        'Create data visualization web apps',
        'Develop ML model deployment systems',
        'Work on business intelligence solutions'
      ]
    },
    {
      id: 3,
      title: 'Mobile App Developer',
      duration: '3-6 months',
      // stipend: '₹12,000 - ₹22,000/month',
      requirements: [
        'Strong foundation in mobile development',
        'Experience with React Native or Flutter',
        'Understanding of mobile UI/UX principles',
        'Knowledge of API integration',
        'Familiarity with app store deployment'
      ],
      projects: [
        'Develop cross-platform mobile applications',
        'Create e-commerce mobile solutions',
        'Build social networking apps',
        'Work on IoT mobile interfaces'
      ]
    },
    {
      id: 4,
      title: 'Software Developer (Basic to Intermediate)',
      duration: '3-6 months',
      // stipend: '₹10,000 - ₹20,000/month',
      requirements: [
        'Strong programming fundamentals',
        'Knowledge of any programming language (Java, Python, C++)',
        'Understanding of data structures and algorithms',
        'Basic knowledge of software development lifecycle',
        'Problem-solving and analytical thinking'
      ],
      projects: [
        'Build desktop applications',
        'Create automation tools',
        'Develop API integrations',
        'Work on system optimization projects'
      ]
    }
  ]

  const selectionCriteria = [
    {
      title: 'Project Portfolio',
      description: 'Demonstrate your skills through real-time projects you have completed',
      icon: '💼',
      weight: '40%'
    },
    {
      title: 'Technical Foundation',
      description: 'Strong understanding of core concepts in your chosen domain',
      icon: '🔧',
      weight: '30%'
    },
    {
      title: 'Problem-Solving',
      description: 'Ability to think critically and solve complex problems',
      icon: '🧠',
      weight: '20%'
    },
    {
      title: 'Communication',
      description: 'Clear communication skills and ability to work in a team',
      icon: '💬',
      weight: '10%'
    }
  ]

  const benefits = [
    'Paid internship with competitive stipends',
    'Work on real client projects',
    'Mentorship from industry experts',
    'Flexible working hours',
    'Remote work opportunity',
    'Certificate of completion',
    'Performance-based incentives',
    'Potential for future collaboration'
  ]

  const applicationProcess = [
    {
      step: 1,
      title: 'Submit Application',
      description: 'Fill out the application form with your details and portfolio'
    },
    {
      step: 2,
      title: 'Portfolio Review',
      description: 'Our team reviews your projects and technical skills'
    },
    {
      step: 3,
      title: 'Technical Interview',
      description: 'Discuss your projects and demonstrate your problem-solving abilities'
    },
    {
      step: 4,
      title: 'Project Assignment',
      description: 'Complete a small project to showcase your practical skills'
    },
    {
      step: 5,
      title: 'Final Selection',
      description: 'Get selected and start your internship journey with us'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-primary-900 to-blue-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-[url('data:image/svg+xml,%3Csvg_width=%2760%27_height=%2760%27_viewBox=%270_0_60_60%27_xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg_fill=%27none%27_fill-rule=%27evenodd%27%3E%3Cg_fill=%27%23ffffff%27_fill-opacity=%270.05%27%3E%3Ccircle_cx=%2730%27_cy=%2730%27_r=%272%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Internship Program
            </h1>
            <p className="mt-6 text-xl text-primary-200 max-w-3xl mx-auto">
              Launch your tech career with our comprehensive paid internship program. 
              Work on real projects, learn from industry experts, and build your portfolio.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button 
                onClick={() => document.getElementById('positions')?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-lg bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
              >
                View Positions
              </button>
              <button 
                onClick={() => document.getElementById('application-process')?.scrollIntoView({ behavior: 'smooth' })}
                className="rounded-lg border border-primary-300 px-6 py-3 text-base font-semibold text-primary-200 hover:bg-primary-800"
              >
                Application Process
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
      </section>

      {/* Program Overview */}
      {/* <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Our Internship Program?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We believe in learning through real-world experience and hands-on projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Selection Criteria */}
      {/* <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Selection Criteria
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Candidates are selected based on real-time projects they have completed and their technical foundation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {selectionCriteria.map((criteria, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{criteria.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{criteria.title}</h3>
                <p className="text-gray-600 mb-4">{criteria.description}</p>
                <div className="text-2xl font-bold text-primary-600">{criteria.weight}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-primary-50 rounded-2xl p-8">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-primary-900 mb-4">
                🚀 Project-Based Selection
              </h3>
              <p className="text-lg text-gray-800 max-w-3xl mx-auto">
                We strongly emphasize <strong>real-time projects</strong> you have completed. Your portfolio 
                of projects demonstrates your practical skills, problem-solving ability, and readiness to 
                contribute to our team. Make sure to showcase your best work!
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Available Positions */}
      <section id="positions" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Available Internship Positions
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Choose from our diverse range of internship opportunities
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {internshipPositions.map((position) => (
              <div key={position.id} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-shadow">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{position.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {position.duration}
                      </span>
                      {/* <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                        {position.stipend}
                      </span> */}
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Requirements:</h4>
                  <ul className="space-y-2">
                    {position.requirements.map((req, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Projects You'll Work On:</h4>
                  <ul className="space-y-2">
                    {position.projects.map((project, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-primary-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700">{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => handleApplyNow(position.id === 1 ? 'fullstack-ai' : position.id === 2 ? 'data-science' : position.id === 3 ? 'mobile-app' : 'software-developer')}
                  className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section id="application-process" className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Application Process
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Simple and transparent selection process focused on your skills and potential
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {applicationProcess.map((process, index) => (
              <div key={process.step} className="flex items-center mb-8 last:mb-0">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {process.step}
                  </div>
                </div>
                <div className="ml-6 flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
                </div>
                {index < applicationProcess.length - 1 && (
                  <div className="absolute left-8 mt-16 w-0.5 h-8 bg-gray-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What makes your internship program different?
                </h3>
                <p className="text-gray-600">
                  Our program focuses on real-world project experience rather than just theoretical learning. 
                  You'll work on actual client projects and contribute meaningfully to our business.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Do you provide full-time employment after internship?
                </h3>
                <p className="text-gray-600">
                  Currently, we focus on internship opportunities. However, exceptional performers may be 
                  considered for future project-based collaborations or freelance opportunities.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Is this internship completely remote?
                </h3>
                <p className="text-gray-600">
                  Yes, all our internship positions are fully remote. You can work from anywhere with a 
                  stable internet connection and the necessary tools.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What if I don't have many completed projects?
                </h3>
                <p className="text-gray-600">
                  While we prefer candidates with a portfolio of projects, we also consider your potential 
                  and willingness to learn. Focus on showcasing any projects, no matter how small, 
                  and demonstrate your problem-solving approach.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How are stipends determined?
                </h3>
                <p className="text-gray-600">
                  Stipends are based on your skill level, experience, and the complexity of projects you'll 
                  be working on. We also have performance-based incentives for exceptional contributors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-6 text-xl text-primary-200">
              Join our internship program and kick-start your tech career with real-world experience
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button 
                onClick={() => handleApplyNow('fullstack-ai')}
                className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary-600 shadow-sm hover:bg-gray-50"
              >
                Apply Now
              </button>
              <a 
                href="mailto:support@pavakie.com"
                className="rounded-lg border border-primary-300 px-6 py-3 text-base font-semibold text-white hover:bg-primary-700"
              >
                Contact Us
              </a>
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
