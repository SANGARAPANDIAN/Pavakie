import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Learning Programs - Pavakie | Software Development Courses',
  description: 'Master cutting-edge technologies with Pavakie\'s comprehensive courses in Data Science, GenAI, Full Stack Development, DSA, DevOps, and MLOps.',
  keywords: ['Data Science course', 'GenAI course', 'Full Stack AI', 'DSA bootcamp', 'DevOps course', 'MLOps certification'],
}

export default function TrainingPage() {
  const trainings = [
    {
      id: 1,
      title: 'Data Science',
      description: 'Master data analysis, machine learning, and statistical modeling with hands-on projects using real-world datasets.',
      icon: '📊',
      skills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'SQL', 'Tableau'],
      features: [
        'Statistical Analysis & Visualization',
        'Machine Learning Algorithms',
        'Data Preprocessing & Cleaning',
        'Real-world Project Portfolio',
        'Industry Case Studies',
        'Job Placement Assistance'
      ],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 2,
      title: 'GenAI',
      description: 'Explore the future of AI with Generative AI, Large Language Models, and cutting-edge AI applications.',
      icon: '🤖',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Langchain', 'Vector Databases', 'Prompt Engineering'],
      features: [
        'Large Language Models (LLMs)',
        'Prompt Engineering Techniques',
        'AI Application Development',
        'RAG Systems Implementation',
        'Fine-tuning Models',
        'Ethics in AI Development'
      ],
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 3,
      title: 'Fullstack with AI',
      description: 'Build modern web applications integrated with AI capabilities using the latest technologies and frameworks.',
      icon: '🚀',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Express', 'AI APIs', 'Cloud Deployment'],
      features: [
        'Modern Frontend Development',
        'Backend API Development',
        'AI Integration & APIs',
        'Database Design & Management',
        'Cloud Deployment (AWS/Azure)',
        'Real-time Applications'
      ],
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 4,
      title: 'DSA (Data Structures & Algorithms)',
      description: 'Master problem-solving skills with comprehensive coverage of data structures and algorithms for technical interviews.',
      icon: '🧩',
      skills: ['Python/Java', 'Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 'System Design'],
      features: [
        'Fundamental Data Structures',
        'Algorithm Design Patterns',
        'Time & Space Complexity',
        'Problem Solving Techniques',
        'Technical Interview Preparation',
        'Competitive Programming'
      ],
      color: 'from-orange-500 to-red-600'
    },
    {
      id: 5,
      title: 'DevOps',
      description: 'Learn modern DevOps practices, automation, and cloud infrastructure management for scalable applications.',
      icon: '⚙️',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Terraform', 'Ansible', 'Monitoring Tools'],
      features: [
        'Containerization with Docker',
        'Kubernetes Orchestration',
        'CI/CD Pipeline Setup',
        'Infrastructure as Code',
        'Cloud Platform Management',
        'Monitoring & Logging'
      ],
      color: 'from-indigo-500 to-blue-600'
    },
    {
      id: 6,
      title: 'MLOps',
      description: 'Bridge the gap between machine learning and operations with MLOps best practices and tools.',
      icon: '🔧',
      skills: ['MLflow', 'Kubeflow', 'Docker', 'Kubernetes', 'Git', 'Python', 'Cloud Platforms'],
      features: [
        'ML Model Deployment',
        'Model Versioning & Management',
        'Automated ML Pipelines',
        'Model Monitoring & Maintenance',
        'A/B Testing for ML Models',
        'Production ML Systems'
      ],
      color: 'from-teal-500 to-green-600'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Training Hero */}
      <section className="py-24 bg-gradient-to-br from-primary-900 via-blue-900 to-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Training Programs
            </h1>
            <p className="mt-6 text-xl text-primary-200 max-w-3xl mx-auto">
              Master cutting-edge technologies with our comprehensive training programs designed by industry experts. 
              Get hands-on experience and job-ready skills.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-primary-200">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full mr-2"></div>
                Industry Expert Trainers
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full mr-2"></div>
                Hands-on Projects
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full mr-2"></div>
                Job Placement Support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Trainings Offered to Students
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from our comprehensive training programs designed to make you industry-ready
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainings.map((training) => (
              <div key={training.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`h-2 bg-gradient-to-r ${training.color}`}></div>
                
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">{training.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-900">{training.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{training.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Key Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {training.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">What You'll Learn</h4>
                    <ul className="space-y-2">
                      {training.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <svg className="w-4 h-4 text-primary-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="space-y-3">
                    <button className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200">
                      Enroll Now
                    </button>
                    <button className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
                      View Curriculum
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Training */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Why Choose Our Training Programs?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive, industry-focused training that prepares you for real-world challenges
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Industry Experts</h3>
              <p className="text-gray-600 text-sm">Learn from professionals with years of industry experience and real-world project insights</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Hands-on Projects</h3>
              <p className="text-gray-600 text-sm">Build real-world projects and create a portfolio that showcases your skills to employers</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V6m8 0V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Placement</h3>
              <p className="text-gray-600 text-sm">Get dedicated job placement assistance with interview preparation and career guidance</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Certification</h3>
              <p className="text-gray-600 text-sm">Earn industry-recognized certificates upon successful completion of training programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-xl text-primary-200 mb-8 max-w-3xl mx-auto">
              Join thousands of students who have transformed their careers with our training programs. 
              Get started today and unlock your potential in technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200">
                Schedule a Consultation
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
