'use client'

import { useState } from 'react'

interface InternshipApplicationFormProps {
  position?: string
  onClose: () => void
}

interface Project {
  name: string
  description: string
  technologies: string
  url: string
}

export default function InternshipApplicationForm({ position = '', onClose }: InternshipApplicationFormProps) {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    
    // Academic Information
    college: '',
    course: '',
    year: '',
    cgpa: '',
    graduationYear: '',
    
    // Technical Information
    position: position,
    skills: [] as string[],
    experience: '',
    portfolioUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    
    // Additional Information
    availability: '',
    duration: '',
    motivation: '',
    expectations: '',
    
    // Resume file
    resume: null as File | null
  })

  const [projects, setProjects] = useState<Project[]>([
    { name: '', description: '', technologies: '', url: '' }
  ])

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState(0)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map(skill => skill.trim()).filter(Boolean)
    setFormData(prev => ({ ...prev, skills }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type and size
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      const maxSize = 5 * 1024 * 1024 // 5MB

      if (!allowedTypes.includes(file.type)) {
        setError('Please upload a PDF or Word document')
        return
      }

      if (file.size > maxSize) {
        setError('File size must be less than 5MB')
        return
      }

      setFormData(prev => ({ ...prev, resume: file }))
      setError('')
    }
  }

  const handleProjectChange = (index: number, field: keyof Project, value: string) => {
    setProjects(prev => prev.map((project, i) => 
      i === index ? { ...project, [field]: value } : project
    ))
  }

  const addProject = () => {
    setProjects(prev => [...prev, { name: '', description: '', technologies: '', url: '' }])
  }

  const removeProject = (index: number) => {
    setProjects(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setError('')

    try {
      const submitData = new FormData()
      
      // Add form data
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'skills') {
          submitData.append(key, JSON.stringify(value))
        } else if (key === 'resume' && value) {
          submitData.append(key, value as File)
        } else if (value) {
          submitData.append(key, value as string)
        }
      })

      // Add projects
      submitData.append('projects', JSON.stringify(projects.filter(p => p.name.trim())))

      const response = await fetch('/api/internship', {
        method: 'POST',
        body: submitData,
      })

      const result = await response.json()

      if (response.ok && result.success) {
        setStatus('success')
        setTimeout(() => onClose(), 3000)
      } else {
        setStatus('error')
        setError(result.error || 'Something went wrong')
      }
    } catch (err) {
      setStatus('error')
      setError('Network error. Please try again.')
    }
  }

  const tabs = ['Personal', 'Academic', 'Technical', 'Projects', 'Submit']

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-600 to-blue-600 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Internship Application</h2>
              <p className="text-primary-100">Position: {position}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex space-x-1 mt-4">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === index
                    ? 'bg-white text-primary-600'
                    : 'text-primary-100 hover:text-white hover:bg-primary-500'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[75vh]">
          <div className="p-6">
            {/* Personal Information Tab */}
            {activeTab === 0 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
               type="text"
               name="firstName"
               id="firstName"
               required
               value={formData.firstName}
               onChange={handleChange}
               className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
               placeholder="First Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      id="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                      placeholder="Last Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
               type="email"
               name="email"
               id="email"
               required
               value={formData.email}
               onChange={handleChange}
               className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
               placeholder="pavakie@gmail.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-gray-700 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      id="dateOfBirth"
                      required
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="gender" className="block text-sm font-semibold text-gray-700 mb-2">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      id="gender"
                      required
                      value={formData.gender}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer-not-to-say">Prefer not to say</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Academic Information Tab */}
            {activeTab === 1 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Academic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2">
                    <label htmlFor="college" className="block text-sm font-semibold text-gray-700 mb-2">
                      College/University *
                    </label>
                    <input
               type="text"
               name="college"
               id="college"
               required
               value={formData.college}
               onChange={handleChange}
               className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
               placeholder="College Name"
                    />
                  </div>
                  <div>
                    <label htmlFor="course" className="block text-sm font-semibold text-gray-700 mb-2">
                      Course/Degree *
                    </label>
                    <input
                      type="text"
                      name="course"
                      id="course"
                      required
                      value={formData.course}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                      placeholder="e.g., B.E Computer Science"
                    />
                  </div>
                  <div>
                    <label htmlFor="year" className="block text-sm font-semibold text-gray-700 mb-2">
                      Current Year *
                    </label>
                    <select
                      name="year"
                      id="year"
                      required
                      value={formData.year}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white"
                    >
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="Final Year">Final Year</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cgpa" className="block text-sm font-semibold text-gray-700 mb-2">
                      CGPA/Percentage *
                    </label>
                    <input
                      type="text"
                      name="cgpa"
                      id="cgpa"
                      required
                      value={formData.cgpa}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                      placeholder="e.g., 8.5 CGPA or 85%"
                    />
                  </div>
                  <div>
                    <label htmlFor="graduationYear" className="block text-sm font-semibold text-gray-700 mb-2">
                      Expected Graduation Year *
                    </label>
                    <input
                      type="number"
                      name="graduationYear"
                      id="graduationYear"
                      required
                      min="2024"
                      max="2030"
                      value={formData.graduationYear}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                      placeholder="2025"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Technical Information Tab */}
            {activeTab === 2 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Technical Information</h3>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="position" className="block text-sm font-semibold text-gray-700 mb-2">
                      Position Applied For *
                    </label>
                    <select
                      name="position"
                      id="position"
                      required
                      value={formData.position}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white"
                    >
                      <option value="">Select Position</option>
                      <option value="fullstack-ai">FullStack Developer with AI</option>
                      <option value="data-science">Data Science with FullStack</option>
                      <option value="mobile-app">Mobile App Developer</option>
                      <option value="software-developer">Software Developer (Basic to Intermediate)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="skills" className="block text-sm font-semibold text-gray-700 mb-2">
                      Technical Skills * <span className="text-sm font-normal text-gray-500">(comma separated)</span>
                    </label>
                    <input
                      type="text"
                      name="skills"
                      id="skills"
                      required
                      onChange={handleSkillsChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                      placeholder="React, Node.js, Python, JavaScript, etc."
                    />
                  </div>

                  <div>
                    <label htmlFor="experience" className="block text-sm font-semibold text-gray-700 mb-2">
                      Previous Experience *
                    </label>
                    <textarea
                      name="experience"
                      id="experience"
                      required
                      rows={4}
                      value={formData.experience}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none text-gray-900 bg-white placeholder-gray-500"
                      placeholder="Describe your previous experience, projects, or academic work..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="portfolioUrl" className="block text-sm font-semibold text-gray-700 mb-2">
                        Portfolio URL
                      </label>
                      <input
                        type="url"
                        name="portfolioUrl"
                        id="portfolioUrl"
                        value={formData.portfolioUrl}
                        onChange={handleChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                        placeholder="https://yourportfolio.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="githubUrl" className="block text-sm font-semibold text-gray-700 mb-2">
                        GitHub Profile *
                      </label>
                      <input
                        type="url"
                        name="githubUrl"
                        id="githubUrl"
                        required
                        value={formData.githubUrl}
                        onChange={handleChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                        placeholder="https://github.com/username"
                      />
                    </div>
                    <div>
                      <label htmlFor="linkedinUrl" className="block text-sm font-semibold text-gray-700 mb-2">
                        LinkedIn Profile
                      </label>
                      <input
                        type="url"
                        name="linkedinUrl"
                        id="linkedinUrl"
                        value={formData.linkedinUrl}
                        onChange={handleChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                        placeholder="https://linkedin.com/in/username"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="availability" className="block text-sm font-semibold text-gray-700 mb-2">
                        Availability *
                      </label>
                      <select
                        name="availability"
                        id="availability"
                        required
                        value={formData.availability}
                        onChange={handleChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white"
                      >
                        <option value="">Select Availability</option>
                        <option value="immediate">Immediate</option>
                        <option value="2-weeks">Within 2 weeks</option>
                        <option value="1-month">Within 1 month</option>
                        <option value="after-exams">After exams</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Duration *
                      </label>
                      <select
                        name="duration"
                        id="duration"
                        required
                        value={formData.duration}
                        onChange={handleChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white"
                      >
                        <option value="">Select Duration</option>
                        <option value="3-months">3 months</option>
                        <option value="6-months">6 months</option>
                        <option value="1-year">1 year</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="motivation" className="block text-sm font-semibold text-gray-700 mb-2">
                      Why do you want to intern at Pavakie? *
                    </label>
                    <textarea
                      name="motivation"
                      id="motivation"
                      required
                      rows={4}
                      value={formData.motivation}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none text-gray-900 bg-white placeholder-gray-500"
                      placeholder="What motivates you to apply for this internship?"
                    />
                  </div>

                  <div>
                    <label htmlFor="expectations" className="block text-sm font-semibold text-gray-700 mb-2">
                      What do you expect to learn? *
                    </label>
                    <textarea
                      name="expectations"
                      id="expectations"
                      required
                      rows={4}
                      value={formData.expectations}
                      onChange={handleChange}
                      className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none text-gray-900 bg-white placeholder-gray-500"
                      placeholder="What skills or knowledge do you hope to gain from this internship?"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">Projects</h3>
                  <button
                    type="button"
                    onClick={addProject}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Add Project
                  </button>
                </div>
                
                {projects.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6 relative">
                    {projects.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeProject(index)}
                        className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                    
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Project {index + 1}</h4>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Project Name
                          </label>
                          <input
                            type="text"
                            value={project.name}
                            onChange={(e) => handleProjectChange(index, 'name', e.target.value)}
                            className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                            placeholder="e.g., E-commerce Website"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Project URL
                          </label>
                          <input
                            type="url"
                            value={project.url}
                            onChange={(e) => handleProjectChange(index, 'url', e.target.value)}
                            className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                            placeholder="https://github.com/username/project"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Technologies Used
                        </label>
                        <input
                          type="text"
                          value={project.technologies}
                          onChange={(e) => handleProjectChange(index, 'technologies', e.target.value)}
                          className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors text-gray-900 bg-white placeholder-gray-500"
                          placeholder="React, Node.js, MongoDB, etc."
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          rows={3}
                          value={project.description}
                          onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                          className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none text-gray-900 bg-white placeholder-gray-500"
                          placeholder="Brief description of the project and your role..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Submit Tab */}
            {activeTab === 4 && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Resume & Submit</h3>
                
                <div>
                  <label htmlFor="resume" className="block text-sm font-semibold text-gray-700 mb-2">
                    Upload Resume * <span className="text-sm font-normal text-gray-500">(PDF or Word document, max 5MB)</span>
                  </label>
                  <input
                    type="file"
                    name="resume"
                    id="resume"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="block w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                  {formData.resume && (
                    <p className="text-sm text-green-600 mt-2">
                      ✓ {formData.resume.name} selected
                    </p>
                  )}
                </div>

                {/* Status Messages */}
                {status === 'sending' && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-3"></div>
                      <p className="text-blue-700 text-sm">Submitting your application...</p>
                    </div>
                  </div>
                )}

                {status === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p className="text-green-700 text-sm">Application submitted successfully! Check your email for confirmation.</p>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <p className="text-red-700 text-sm">{error || 'Failed to submit application. Please try again.'}</p>
                    </div>
                  </div>
                )}
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Before you submit:</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>✓ All required fields are filled</li>
                    <li>✓ Resume is uploaded (PDF/Word format)</li>
                    <li>✓ GitHub profile is accessible</li>
                    <li>✓ Email address is correct for confirmation</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="border-t border-gray-200 px-6 py-4 flex justify-between">
            <button
              type="button"
              onClick={() => setActiveTab(Math.max(0, activeTab - 1))}
              disabled={activeTab === 0}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            
            {activeTab < tabs.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveTab(Math.min(tabs.length - 1, activeTab + 1))}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={status === 'sending'}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {status === 'sending' ? 'Submitting...' : 'Submit Application'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
