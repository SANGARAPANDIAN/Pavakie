import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Pavakie | Our Story, Values & Team',
  description: 'Learn about Pavakie\'s journey, mission, vision, and the leadership team behind our innovative software solutions.',
  keywords: ['about pavakie', 'company story', 'team', 'values', 'achievements'],
  openGraph: {
    title: 'About Us - Pavakie | Our Story, Values & Team',
    description: 'Learn about Pavakie\'s journey, core values, team, and achievements in software development and training.',
    images: ['/og-about.png'],
  },
}

export default function AboutPage() {
  const leaders = [
    {
      name: 'Sanjan U',
      role: 'Co-Founder & CEO / CMO',
      image: '/team/sanjan.jpg',
      description: 'Visionary leader with expertise in business strategy and marketing',
    },
    {
      name: 'Yaswanth Saran Sundar P',
      role: 'Co-Founder & CTO',
      image: '/team/yaswanth.jpg',
      description: 'Technical expert specializing in software architecture and innovation',
    },
    {
      name: 'Sangarapandian M',
      role: 'Co-Founder & COO',
      image: '/team/sangarapandian.jpg',
      description: 'Operations specialist ensuring seamless project delivery and client satisfaction',
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-primary-600">Pavakie</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are a passionate team of innovators, dedicated to transforming businesses through cutting-edge technology solutions and comprehensive training programs.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">Our Story</h2>
            
            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To empower businesses and individuals with innovative technology solutions and world-class training that drives growth, efficiency, and success in the digital age.
                </p>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the leading technology partner and training provider, recognized globally for our innovation, quality, and commitment to transforming careers and businesses.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-16">Our Journey Timeline</h3>
              <div className="timeline-container">
                {/* Desktop Timeline */}
                <div className="hidden lg:block relative">
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 rounded-full"></div>
                  
                  {/* Animated Progress Line */}
                  <div 
                    id="timeline-progress" 
                    className="absolute left-1/2 transform -translate-x-1/2 w-2 rounded-full transition-all duration-500 ease-out shadow-lg"
                    style={{
                      height: '0%', 
                      top: '0',
                      background: 'linear-gradient(180deg, #f97316 0%, #3b82f6 25%, #10b981 50%, #8b5cf6 75%, #eab308 100%)',
                      boxShadow: '0 0 20px rgba(59, 130, 246, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.2)'
                    }}
                  ></div>
                  
                  <div className="space-y-24">
                    {/* 2019 - Foundation */}
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="flex-1 text-right pr-12">
                          <div className="inline-block">
                            <div className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
                              2019
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md ml-auto hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                              <h4 className="text-xl font-bold text-gray-900 mb-3">The Foundation</h4>
                              <p className="text-gray-600 leading-relaxed">Three co-founders united with a shared vision to revolutionize software development and bridge the technology gap</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full border-4 border-white shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m0 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8h1m4 0h1" />
                          </svg>
                        </div>
                        <div className="flex-1 pl-12"></div>
                      </div>
                    </div>
                    
                    {/* 2020 - First Milestones */}
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="flex-1 pr-12"></div>
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-4 border-white shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1 pl-12">
                          <div className="inline-block">
                            <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
                              2020
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                              <h4 className="text-xl font-bold text-gray-900 mb-3">First Milestones</h4>
                              <p className="text-gray-600 leading-relaxed">Completed first 10 projects and established our core service offerings across multiple domains</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 2021 - Training Division */}
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="flex-1 text-right pr-12">
                          <div className="inline-block">
                            <div className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
                              2021
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md ml-auto hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                              <h4 className="text-xl font-bold text-gray-900 mb-3">Training Division</h4>
                              <p className="text-gray-600 leading-relaxed">Launched comprehensive training programs to bridge the skills gap in emerging technologies</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-4 border-white shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <div className="flex-1 pl-12"></div>
                      </div>
                    </div>
                    
                    {/* 2023 - Expansion */}
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="flex-1 pr-12"></div>
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full border-4 border-white shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div className="flex-1 pl-12">
                          <div className="inline-block">
                            <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
                              2023
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                              <h4 className="text-xl font-bold text-gray-900 mb-3">Major Expansion</h4>
                              <p className="text-gray-600 leading-relaxed">Expanded to serve 50+ clients and trained over 300 students in cutting-edge technologies</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* 2025 - Innovation Focus */}
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="flex-1 text-right pr-12">
                          <div className="inline-block">
                            <div className="bg-gradient-to-r from-primary-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
                              2025
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md ml-auto hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ring-2 ring-primary-100">
                              <h4 className="text-xl font-bold text-gray-900 mb-3">Innovation Focus</h4>
                              <p className="text-gray-600 leading-relaxed">Leading in AI integration, GenAI solutions, and next-generation training programs</p>
                              <div className="mt-3 inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full border border-green-200">
                                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                                Current
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full border-4 border-white shadow-lg animate-pulse">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div className="flex-1 pl-12"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Mobile Timeline */}
                <div className="lg:hidden relative">
                  {/* Static Background Line - Positioned to align with icon centers */}
                  <div className="absolute w-1 h-full bg-gray-200 rounded-full" style={{left: '24px'}}></div>
                  
                  {/* Animated Progress Line - Positioned to align with icon centers */}
                  <div 
                    id="mobile-timeline-progress" 
                    className="absolute w-1 rounded-full transition-all duration-500 ease-out shadow-lg"
                    style={{
                      left: '24px',
                      height: '0%', 
                      top: '0',
                      background: 'linear-gradient(180deg, #f97316 0%, #3b82f6 25%, #10b981 50%, #8b5cf6 75%, #eab308 100%)',
                      boxShadow: '0 0 15px rgba(59, 130, 246, 0.3), inset 0 0 15px rgba(255, 255, 255, 0.2)'
                    }}
                  ></div>
                  
                  <div className="space-y-12">
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full border-4 border-white shadow-lg flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m0 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8h1m4 0h1" />
                          </svg>
                        </div>
                        <div className="ml-6">
                          <div className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                            2019
                          </div>
                          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">The Foundation</h4>
                            <p className="text-gray-600">Three co-founders united with a shared vision to revolutionize software development</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full border-4 border-white shadow-lg flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="ml-6">
                          <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                            2020
                          </div>
                          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">First Milestones</h4>
                            <p className="text-gray-600">Completed first 10 projects and established our core service offerings</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-4 border-white shadow-lg flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <div className="ml-6">
                          <div className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                            2021
                          </div>
                          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Training Division</h4>
                            <p className="text-gray-600">Launched comprehensive training programs to bridge the skills gap in technology</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full border-4 border-white shadow-lg flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                        </div>
                        <div className="ml-6">
                          <div className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                            2023
                          </div>
                          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Major Expansion</h4>
                            <p className="text-gray-600">Expanded to serve 50+ clients and trained over 300 students in cutting-edge technologies</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
                      <div className="flex items-center">
                        <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full border-4 border-white shadow-lg flex-shrink-0 animate-pulse">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div className="ml-6">
                          <div className="bg-gradient-to-r from-primary-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3 inline-block">
                            2025
                          </div>
                          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 ring-2 ring-primary-100">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Innovation Focus</h4>
                            <p className="text-gray-600">Leading in AI integration, GenAI solutions, and next-generation training programs</p>
                            <div className="mt-3 inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full border border-green-200">
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                              Current
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <script>
              {`
                // Timeline Animation Script
                document.addEventListener('DOMContentLoaded', function() {
                  const timelineItems = document.querySelectorAll('.timeline-item');
                  const progressLine = document.getElementById('timeline-progress');
                  const mobileProgressLine = document.getElementById('mobile-timeline-progress');
                  
                  // Timeline items fade-in animation
                  const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                      if (entry.isIntersecting) {
                        entry.target.classList.remove('opacity-0', 'translate-y-8');
                        entry.target.classList.add('opacity-100', 'translate-y-0');
                      }
                    });
                  }, {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                  });
                  
                  timelineItems.forEach(item => {
                    observer.observe(item);
                  });
                  
                  // Animated pipe progress on scroll
                  function updateTimelineProgress() {
                    const timelineContainer = document.querySelector('.timeline-container');
                    if (!timelineContainer) return;
                    
                    const containerTop = timelineContainer.offsetTop;
                    const containerHeight = timelineContainer.offsetHeight;
                    const scrollTop = window.scrollY;
                    const windowHeight = window.innerHeight;
                    
                    // Calculate scroll progress within the timeline section
                    const startTrigger = containerTop - windowHeight * 0.8;
                    const endTrigger = containerTop + containerHeight - windowHeight * 0.2;
                    const scrollProgress = Math.max(0, Math.min(1, (scrollTop - startTrigger) / (endTrigger - startTrigger)));
                    
                    // Update progress line height only
                    const progressHeight = scrollProgress * 100;
                    
                    if (progressLine) {
                      progressLine.style.height = progressHeight + '%';
                    }
                    if (mobileProgressLine) {
                      mobileProgressLine.style.height = progressHeight + '%';
                    }
                    
                    // Gradual icon color changes as color line approaches each icon
                    timelineItems.forEach((item, index) => {
                      // Calculate marker position based on actual DOM position
                      const itemRect = item.getBoundingClientRect();
                      const containerRect = timelineContainer.getBoundingClientRect();
                      const itemRelativePosition = (itemRect.top - containerRect.top + itemRect.height / 2) / containerHeight;
                      
                      const marker = item.querySelector('.bg-gradient-to-br');
                      const yearBadge = item.querySelector('[class*="bg-"]');
                      
                      if (marker && scrollProgress > 0) {
                        // Calculate how close we are to this icon (0 = far, 1 = reached)
                        const approach = Math.max(0, Math.min(1, scrollProgress / itemRelativePosition));
                        
                        // Define colors for each timeline milestone
                        const milestoneColors = [
                          { bg: 'from-orange-400 to-orange-600', shadow: 'rgba(249, 115, 22, 0.6)' }, // 2019 - Foundation
                          { bg: 'from-blue-400 to-blue-600', shadow: 'rgba(59, 130, 246, 0.6)' },     // 2020 - First Milestones  
                          { bg: 'from-green-400 to-green-600', shadow: 'rgba(16, 185, 129, 0.6)' },   // 2021 - Training
                          { bg: 'from-purple-400 to-purple-600', shadow: 'rgba(139, 92, 246, 0.6)' }, // 2023 - Expansion
                          { bg: 'from-yellow-400 to-orange-500', shadow: 'rgba(234, 179, 8, 0.6)' }   // 2025 - Innovation
                        ];
                        
                        const colorData = milestoneColors[index] || milestoneColors[0];
                        
                        if (approach > 0.7) {
                          // When color line is close to reaching the icon (70%+), start gradual transition
                          const intensity = (approach - 0.7) / 0.3; // 0 to 1 as we go from 70% to 100%
                          
                          // Gradual glow effect
                          marker.style.boxShadow = \`0 0 \${20 * intensity}px \${colorData.shadow}\`;
                          marker.style.transform = \`scale(\${1 + intensity * 0.1})\`;
                          marker.style.filter = \`brightness(\${1 + intensity * 0.2})\`;
                          marker.style.transition = 'all 0.3s ease-out';
                          
                        } else {
                          // Reset to normal state when color line hasn't reached yet
                          marker.style.boxShadow = '';
                          marker.style.transform = 'scale(1)';
                          marker.style.filter = 'brightness(1)';
                          marker.style.transition = 'all 0.5s ease-out';
                        }
                      }
                    });
                  }
                  
                  // Throttled scroll handler
                  let ticking = false;
                  function handleScroll() {
                    if (!ticking) {
                      requestAnimationFrame(() => {
                        updateTimelineProgress();
                        ticking = false;
                      });
                      ticking = true;
                    }
                  }
                  
                  window.addEventListener('scroll', handleScroll);
                  
                  // Initial call
                  updateTimelineProgress();
                });
              `}
            </script>

            {/* Leadership Team */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Leadership Team</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {leaders.map((leader, index) => (
                  <div key={index} className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-3xl font-bold text-white">
                        {leader.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{leader.name}</h4>
                    <p className="text-primary-600 font-medium mb-4">{leader.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{leader.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Values */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Our Core Values</h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Excellence</h4>
                  <p className="text-gray-600">We strive for excellence in every project, delivering solutions that exceed expectations and drive real results.</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Innovation</h4>
                  <p className="text-gray-600">We embrace cutting-edge technologies and innovative approaches to solve complex challenges.</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Integrity</h4>
                  <p className="text-gray-600">We conduct our business with the highest level of integrity, transparency, and ethical standards.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-primary-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Work With Us?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-primary-50 transition-colors duration-300 inline-flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 7.89a2 2 0 002.83 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Get in Touch
            </a>
            <a
              href="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-300 inline-flex items-center justify-center"
            >
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              View Services
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
