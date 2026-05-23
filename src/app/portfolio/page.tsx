'use client'

import { useState } from 'react'
import { Metadata } from 'next'

// Note: Metadata needs to be exported from a separate server component file for client components
// For now, we'll handle SEO through other means or create a separate metadata file

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'E-commerce',
      description: 'A comprehensive e-commerce solution with inventory management, payment processing, and customer analytics for a retail chain.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      results: ['300% increase in online sales', 'Reduced processing time by 70%', '10k+ active users'],
      image: 'bg-gradient-to-br from-blue-400 to-blue-600',
      icon: '🛒'
    },
    {
      id: 2,
      title: 'Healthcare Management System',
      category: 'ERP Solution',
      description: 'Complete hospital management system with patient records, appointment scheduling, billing, and staff management.',
      technologies: ['Angular', '.NET Core', 'SQL Server', 'Azure', 'SignalR'],
      results: ['50% faster patient processing', 'Digital record management', '99.9% uptime achieved'],
      image: 'bg-gradient-to-br from-green-400 to-green-600',
      icon: '🏥'
    },
    {
      id: 3,
      title: 'Food Delivery Mobile App',
      category: 'Mobile Application',
      description: 'Cross-platform mobile app connecting restaurants with customers, featuring real-time tracking and payment integration.',
      technologies: ['React Native', 'Firebase', 'Google Maps', 'Razorpay', 'Node.js'],
      results: ['500+ restaurants onboarded', '25k+ app downloads', '4.8 star rating'],
      image: 'bg-gradient-to-br from-orange-400 to-red-600',
      icon: '🍔'
    },
    {
      id: 4,
      title: 'Financial Dashboard',
      category: 'Web Application',
      description: 'Real-time financial analytics dashboard for investment firms with portfolio tracking and risk assessment tools.',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Redis', 'Chart.js'],
      results: ['Real-time data processing', '40% faster decision making', 'Multi-currency support'],
      image: 'bg-gradient-to-br from-purple-400 to-purple-600',
      icon: '📊'
    },
    {
      id: 5,
      title: 'Educational Learning Platform',
      category: 'Web Application',
      description: 'Online learning management system with video streaming, interactive quizzes, and progress tracking for educational institutions.',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AWS S3'],
      results: ['10k+ students enrolled', 'Interactive learning tools', 'Mobile-first design'],
      image: 'bg-gradient-to-br from-indigo-400 to-indigo-600',
      icon: '📚'
    },
    {
      id: 6,
      title: 'Inventory Management System',
      category: 'ERP Solution',
      description: 'Enterprise inventory management with barcode scanning, supplier management, and automated reordering system.',
      technologies: ['React', 'Express.js', 'MongoDB', 'Socket.io', 'Barcode API'],
      results: ['Zero stock-outs achieved', '80% reduction in manual work', 'Real-time tracking'],
      image: 'bg-gradient-to-br from-teal-400 to-teal-600',
      icon: '📦'
    }
  ]

  const categories = ['All', 'Web Application', 'Mobile Application', 'ERP Solution', 'E-commerce']

  // Filter projects based on active category
  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  return (
    <div className="min-h-screen bg-white">
      {/* Portfolio Hero */}
      <section className="relative bg-gradient-to-br from-gray-900 via-primary-900 to-blue-900 py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} className="w-full h-full"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Our Portfolio
            </h1>
            <p className="mt-6 text-xl text-primary-200 max-w-3xl mx-auto">
              Discover our successful projects and case studies that showcase our expertise 
              in software development and innovative solutions.
            </p>
            {/* <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center text-primary-200">
              <div className="flex items-center">
                <div className="text-2xl font-bold text-white mr-2">50+</div>
                <div>Projects Completed</div>
              </div>
              <div className="flex items-center">
                <div className="text-2xl font-bold text-white mr-2">100%</div>
                <div>Client Satisfaction</div>
              </div>
              <div className="flex items-center">
                <div className="text-2xl font-bold text-white mr-2">5+</div>
                <div>Industries Served</div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button 
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                  activeCategory === category 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Each project represents our commitment to delivering innovative solutions that drive business success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Project Image/Icon */}
                <div className={`h-48 ${project.image} flex items-center justify-center relative`}>
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">{project.icon}</div>
                    <div className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                      <span className="text-sm font-medium">{project.category}</span>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{project.description}</p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">Key Results</h4>
                    <ul className="space-y-2">
                      {project.results.map((result, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  {/* <button className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors duration-200 font-medium">
                    View Case Study
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our diverse portfolio spans across multiple industries, delivering tailored solutions for unique business needs
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { name: 'Healthcare', icon: '🏥', count: '12+' },
              { name: 'E-commerce', icon: '🛒', count: '18+' },
              { name: 'Education', icon: '📚', count: '8+' },
              { name: 'Finance', icon: '💰', count: '6+' },
              { name: 'Logistics', icon: '🚛', count: '10+' },
              { name: 'Food & Beverage', icon: '🍽️', count: '4+' }
            ].map((industry, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{industry.icon}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{industry.name}</h3>
                <p className="text-sm text-gray-500">{industry.count} Projects</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials from Projects */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Client Success Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              What our clients say about working with us on their projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "Pavakie transformed our entire business operations with their custom ERP solution. The efficiency gains have been remarkable.",
                author: "Ravi kumar",
                role: "Operation Manager",
                project: "Inventory Management System"
              },
              {
                quote: "The mobile app they developed exceeded our expectations. Our customer engagement increased by 400% within the first month.",
                author: "Anjali Mehta",
                role: "UI/UX Designer",
                project: "Food Delivery App"
              },
              {
                quote: "Their healthcare management system revolutionized our patient care process. Highly professional and reliable team.",
                author: "Dr. Bency Charles",
                role: "Hospital Administrator",
                project: "Healthcare Management System"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-6 italic">"{testimonial.quote}"</blockquote>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-sm text-primary-600 mt-1">{testimonial.project}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-primary-200 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your ideas to life with our proven expertise and innovative approach
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-primary-600 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              Discuss Your Project
            </a>
            <a
              href="/services"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-medium rounded-lg text-white hover:bg-white hover:text-primary-600 transition-colors duration-200"
            >
              View Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
