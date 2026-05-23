'use client'

import { useEffect, useRef, useState } from 'react';
import '../../styles/timeline.css';

export default function TimelineAnimation() {
  // Timeline animation state
  const [progressHeight, setProgressHeight] = useState(0);
  const [mobileProgressHeight, setMobileProgressHeight] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    // Animation logic only runs on client
    const handleScroll = () => {
      const timelineContainer = timelineRef.current;
      if (!timelineContainer) return;
      const containerTop = timelineContainer.offsetTop;
      const containerHeight = timelineContainer.offsetHeight;
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const startTrigger = containerTop - windowHeight * 0.8;
      const endTrigger = containerTop + containerHeight - windowHeight * 0.2;
      const scrollProgress = Math.max(0, Math.min(1, (scrollTop - startTrigger) / (endTrigger - startTrigger)));
      setProgressHeight(scrollProgress * 100);
      setMobileProgressHeight(scrollProgress * 100);
      // Animate timeline items
      const items = timelineContainer.querySelectorAll('.timeline-item');
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          item.classList.add('opacity-100', 'translate-y-0');
          item.classList.remove('opacity-0', 'translate-y-8');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="timeline-container" ref={timelineRef}>
      {/* Desktop Timeline */}
      <div className="hidden lg:block relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 rounded-full"></div>
        {/* Animated Progress Line */}
        <div
          id="timeline-progress"
          className="timeline-progress absolute left-1/2 transform -translate-x-1/2 w-2 rounded-full transition-all duration-500 ease-out shadow-lg top-0"
          style={{
            height: hydrated ? `${progressHeight}%` : '0%',
          }}
        ></div>
        
        <div className="space-y-24">
          {/* 2019 - Foundation */}
          <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <div className="flex items-center">
              <div className="flex-1 text-right pr-12">
                <div className="inline-block">
                  <div className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
                    Jun 2024
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md ml-auto hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">The Foundation</h4>
                    <p className="text-gray-600 leading-relaxed">Delivered first major ERP solution and completed multiple company websites for early clients.</p>
                  </div>
                </div>
              </div>
              <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full border-4 border-white shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m0 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8h1m4 0h1" />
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
                    Sep 2024
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">First Milestones</h4>
                    <p className="text-gray-600 leading-relaxed">Launched e-commerce website projects and introduced chatbot integration services for businesses.</p>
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
                    Dec 2024
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md ml-auto hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Expanding Service Capabilities</h4>
                    <p className="text-gray-600 leading-relaxed">Onboarded new clients for mobile app development and enhanced ERP customization capabilities.</p>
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
                    Feb 2025
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Scaling Up Operations</h4>
                    <p className="text-gray-600 leading-relaxed">Deployed advanced ERP modules and delivered responsive mobile apps for enterprise clients.</p>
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
                    Jul 2025
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 max-w-md ml-auto hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ring-2 ring-primary-100">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Innovation Focus</h4>
                    <p className="text-gray-600 leading-relaxed">Driving innovation with scalable ERP systems, Billing Softwares, Custom websites, mobile apps, and AI-powered chatbots for diverse businesses.</p>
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
        <div className="absolute w-1 h-full bg-gray-200 rounded-full left-6"></div>
        {/* Animated Progress Line - Positioned to align with icon centers */}
        <div
          id="mobile-timeline-progress"
          className="mobile-timeline-progress absolute w-1 rounded-full transition-all duration-500 ease-out shadow-lg left-6 top-0"
          style={{
            height: hydrated ? `${mobileProgressHeight}%` : '0%',
          }}
        ></div>
        
        <div className="space-y-12">
          <div className="timeline-item relative opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <div className="flex items-center">
              <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full border-4 border-white shadow-lg flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m0 0h4M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8h1m4 0h1" />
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
  )
}
