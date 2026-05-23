import { Metadata } from 'next'
import TimelineAnimation from '@/components/sections/TimelineAnimation'
import LeadershipTeam from '@/components/sections/LeadershipTeam'

export const metadata: Metadata = {
  title: 'About Us - Pavakie | Our Story, Values & Team',
  description: 'Learn about Pavakie\'s journey, mission, vision, and the leadership team behind our innovative software solutions.',
  keywords: ['about pavakie', 'company story', 'team', 'values', 'achievements'],
  openGraph: {
    title: 'About Us - Pavakie | Our Story, Values & Team',
    description: 'Learn about Pavakie\'s journey, core values, team, and achievements in software development.',
    images: ['/og-about.png'],
  },
}

export default function AboutPage() {
  const leaders = [
    {
      name: 'Sanjan',
      role: 'Founder & CEO ',
        image: '/team/sanjan.jpg',
      description: 'Visionary leader driving our startup’s growth from concept to launch. Committed to creating impactful solutions, inspiring innovation, and building lasting client relationships.',
      linkedin: '#',
      expertise: ['Business Strategy', 'Digital Marketing', 'Leadership']
    },
    {
      name: 'Yaswanth Saran Sundar',
      role: 'Co-Founder & CTO',
        image: '/team/yaswanth.jpg',
      description: 'Tech visionary shaping our products from the ground up. Passionate about leveraging AI, cloud, and cutting-edge development to turn ambitious ideas into powerful, scalable solutions.',
      linkedin: '#',
      expertise: ['Full-Stack Development', 'AI/ML', 'Cloud Architecture']
    },
    {
      name: 'Sangarapandian',
      role: 'Co-Founder & COO',
        image: '/team/sangar.jpg',
      description: 'Strategic operator ensuring our projects run smoothly from concept to completion. Dedicated to delivering excellence, building strong teams, and keeping our clients delighted.',
      linkedin: '#',
      expertise: ['Operations Management', 'Quality Assurance', 'Team Leadership']
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-primary-900 to-blue-900 py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} className="w-full h-full"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <span className="text-primary-300 text-sm font-medium">Meet Our Team</span>
            </div> */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              About Pavakie
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              We are a passionate team of innovators, dedicated to transforming businesses through cutting-edge technology solutions that drive real impact.
            </p>
            
            {/* Stats */}
            {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">50+</div>
                <div className="text-sm text-gray-400">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">300+</div>
                <div className="text-sm text-gray-400">Students Trained</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">100+</div>
                <div className="text-sm text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">6+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              {/* <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium mb-4">
                Our Story
              </div> */}
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Building the Future</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From humble beginnings to industry leaders, our journey is marked by innovation, dedication, and a relentless pursuit of excellence.
              </p>
            </div>
            
            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-8 mb-20">
              <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                  <p className="text-gray-600 leading-relaxed">
Deliver intelligent, user-focused technology solutions that simplify complexity, empower businesses, and drive innovation by bridging ideas and execution through excellence, collaboration, and continuous improvement                 </p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-50 to-blue-50 rounded-tl-3xl opacity-50"></div>
              </div>
              
              <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
To revolutionize businesses globally by delivering intelligent, scalable, and future-ready technology solutions that inspire innovation, efficiency, and sustainable growth.                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-tl-3xl opacity-50"></div>
              </div>
            </div>

            {/* Timeline */}
            <div className="mb-20">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-4">
                  Our Journey
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">Timeline of Growth</h3>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Key milestones that have shaped our company and defined our path to success.
                </p>
              </div>
              <TimelineAnimation />
            </div>

            {/* Leadership Team */}
            <div className="mb-20">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                  Leadership Team
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Founders</h3>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  The visionary minds behind Pavakie, bringing together decades of experience in technology, business, and operations.
                </p>
              </div>
              
              <LeadershipTeam leaders={leaders} />
            </div>

            {/* Values */}
            <div className="mb-20">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                  Core Values
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">What Drives Us</h3>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Our fundamental principles that guide everything we do and shape our company culture.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="pt-4">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h4>
                    <p className="text-gray-600 leading-relaxed">We strive for excellence in every project, delivering solutions that exceed expectations and drive real results for our clients.</p>
                  </div>
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-50 to-blue-50 rounded-tl-3xl opacity-50"></div>
                </div>
                
                <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                  </div>
                  <div className="pt-4">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">Innovation</h4>
                    <p className="text-gray-600 leading-relaxed">We embrace cutting-edge technologies and innovative approaches to solve complex challenges and stay ahead of the curve.</p>
                  </div>
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-50 to-purple-50 rounded-tl-3xl opacity-50"></div>
                </div>
                
                <div className="group relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center">
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="pt-4">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">Integrity</h4>
                    <p className="text-gray-600 leading-relaxed">We conduct our business with the highest level of integrity, transparency, and ethical standards in all our relationships.</p>
                  </div>
                  <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-br from-green-50 to-blue-50 rounded-tl-3xl opacity-50"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-blue-700 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <span className="text-primary-300 text-sm font-medium">Let's Connect</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Work With Us?</h2>
            <p className="text-xl text-primary-100 mb-12 max-w-3xl mx-auto">
              Let's discuss how we can help transform your business with innovative technology solutions and expert support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="/contact"
                className="group relative bg-white text-primary-600 px-8 py-4 rounded-2xl font-semibold hover:bg-primary-50 transition-all duration-300 inline-flex items-center justify-center shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                <svg className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get in Touch
              </a>
              <a
                href="/services"
                className="group relative border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300 inline-flex items-center justify-center hover:-translate-y-1"
              >
                <svg className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                View Services
              </a>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
      </section>
    </div>
  )
}
