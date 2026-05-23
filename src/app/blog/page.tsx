'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'

export default function BlogPage() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  
  const postsPerPage = 6

  const blogPosts = [
    {
      id: 1,
      title: 'Best Practices for React Development in 2025',
      excerpt: 'Discover the latest patterns, hooks, and performance optimization techniques that will make your React applications faster and more maintainable.',
      content: `
        <h2>Introduction</h2>
        <p>React development has evolved significantly in 2025, with new patterns and best practices emerging to help developers build more efficient and maintainable applications. In this comprehensive guide, we'll explore the most important practices every React developer should adopt.</p>
        
        <h3>1. Embrace the New React 19 Features</h3>
        <p>React 19 introduces powerful new features including:</p>
        <ul>
          <li><strong>Server Components:</strong> Render components on the server for better performance</li>
          <li><strong>Actions:</strong> Simplified form handling and data mutations</li>
          <li><strong>use() Hook:</strong> Better resource management and suspense integration</li>
        </ul>

        <h3>2. Performance Optimization Strategies</h3>
        <p>Modern React applications demand optimal performance. Here are key strategies:</p>
        <ul>
          <li>Use React.memo() strategically for expensive components</li>
          <li>Implement proper code splitting with React.lazy()</li>
          <li>Optimize bundle size with dynamic imports</li>
          <li>Leverage the new React Compiler for automatic optimizations</li>
        </ul>

        <h3>3. State Management Best Practices</h3>
        <p>Choose the right state management approach:</p>
        <ul>
          <li><strong>useState & useContext:</strong> For simple, local state</li>
          <li><strong>Zustand:</strong> For medium complexity applications</li>
          <li><strong>Redux Toolkit:</strong> For complex, enterprise applications</li>
        </ul>

        <h3>Conclusion</h3>
        <p>By following these best practices, you'll build React applications that are not only performant but also maintainable and scalable. Remember to always measure performance impact and choose patterns that fit your specific use case.</p>
      `,
      category: 'Frontend',
      readTime: '8 min read',
      date: 'February 5, 2025',
      author: 'Yaswanth Saran Sundar P',
      tags: ['React', 'JavaScript', 'Performance', 'Best Practices'],
      featured: false,
      image: '/blog/react-2025.jpg'
    },
    {
      id: 2,
      title: 'The Complete Guide to Next.js 15 Features',
      excerpt: 'Explore the revolutionary new features in Next.js 15 including enhanced App Router, improved performance, and better developer experience.',
      content: `
        <h2>What's New in Next.js 15</h2>
        <p>Next.js 15 represents a significant leap forward in React framework capabilities, introducing groundbreaking features that revolutionize how we build web applications.</p>
        
        <h3>Enhanced App Router</h3>
        <p>The App Router has been completely redesigned with:</p>
        <ul>
          <li><strong>Parallel Routes:</strong> Render multiple pages simultaneously</li>
          <li><strong>Intercepting Routes:</strong> Advanced routing patterns</li>
          <li><strong>Route Groups:</strong> Better organization without affecting URL structure</li>
        </ul>

        <h3>Performance Improvements</h3>
        <p>Next.js 15 delivers unprecedented performance gains:</p>
        <ul>
          <li>40% faster cold starts with Turbopack</li>
          <li>Improved hydration performance</li>
          <li>Better caching strategies</li>
          <li>Optimized bundle splitting</li>
        </ul>

        <h3>Developer Experience Enhancements</h3>
        <p>Development workflow improvements include:</p>
        <ul>
          <li>Enhanced error messages with better stack traces</li>
          <li>Improved TypeScript support</li>
          <li>Better debugging tools</li>
          <li>Streamlined deployment process</li>
        </ul>

        <h3>Server Components Revolution</h3>
        <p>Server Components in Next.js 15 offer:</p>
        <ul>
          <li>Zero client-side JavaScript for static content</li>
          <li>Better SEO and initial page load</li>
          <li>Reduced bundle sizes</li>
          <li>Improved security with server-only code</li>
        </ul>

        <h3>Migration Guide</h3>
        <p>Upgrading to Next.js 15 is straightforward with the automated migration tool. Most applications can upgrade with minimal code changes.</p>
      `,
      category: 'Framework',
      readTime: '12 min read',
      date: 'January 28, 2025',
      author: 'Sanjan U',
      tags: ['Next.js', 'React', 'SSR', 'Performance'],
      featured: true,
      image: '/blog/nextjs-15.jpg'
    },
    {
      id: 3,
      title: 'Building Scalable Node.js Applications with TypeScript',
      excerpt: 'Learn how to architect robust backend applications using Node.js and TypeScript, with focus on scalability and maintainability.',
      content: `
        <h2>Why TypeScript for Node.js?</h2>
        <p>TypeScript brings type safety, better IDE support, and improved maintainability to Node.js applications. As applications grow, these benefits become essential for team productivity.</p>
        
        <h3>Project Setup and Configuration</h3>
        <p>Start with a solid foundation:</p>
        <ul>
          <li>Configure tsconfig.json for Node.js environment</li>
          <li>Set up proper build processes</li>
          <li>Implement hot reloading for development</li>
          <li>Configure path mapping for clean imports</li>
        </ul>

        <h3>Architecture Patterns</h3>
        <p>Implement scalable architecture patterns:</p>
        <ul>
          <li><strong>Layered Architecture:</strong> Separate concerns with controllers, services, and repositories</li>
          <li><strong>Dependency Injection:</strong> Use containers for better testability</li>
          <li><strong>Event-Driven Architecture:</strong> Implement pub/sub patterns for loose coupling</li>
        </ul>

        <h3>Database Integration</h3>
        <p>Choose the right database approach:</p>
        <ul>
          <li>Prisma ORM for type-safe database access</li>
          <li>Connection pooling for performance</li>
          <li>Migration strategies for production deployments</li>
        </ul>

        <h3>Error Handling and Logging</h3>
        <p>Implement comprehensive error handling:</p>
        <ul>
          <li>Centralized error handling middleware</li>
          <li>Structured logging with winston</li>
          <li>Health check endpoints</li>
          <li>Monitoring and alerting setup</li>
        </ul>
      `,
      category: 'Backend',
      readTime: '10 min read',
      date: 'January 20, 2025',
      author: 'Sangarapandian M',
      tags: ['Node.js', 'TypeScript', 'Backend', 'Architecture'],
      featured: false,
      image: '/blog/nodejs-typescript.jpg'
    },
    {
      id: 4,
      title: 'UI/UX Design Trends That Will Dominate 2025',
      excerpt: 'Stay ahead with the latest design trends including AI-powered interfaces, micro-interactions, and sustainable design practices.',
      content: `
        <h2>The Future of Digital Design</h2>
        <p>2025 marks a pivotal year for UI/UX design, with emerging technologies and changing user expectations driving innovative design approaches.</p>
        
        <h3>AI-Powered Interfaces</h3>
        <p>Artificial Intelligence is revolutionizing how users interact with digital products:</p>
        <ul>
          <li><strong>Predictive UI:</strong> Interfaces that adapt based on user behavior</li>
          <li><strong>Voice-First Design:</strong> Conversational interfaces becoming mainstream</li>
          <li><strong>Smart Personalization:</strong> AI-driven content and layout customization</li>
        </ul>

        <h3>Micro-Interactions and Animation</h3>
        <p>Subtle animations enhance user experience:</p>
        <ul>
          <li>Loading states that engage rather than frustrate</li>
          <li>Hover effects that provide visual feedback</li>
          <li>Transition animations that guide user attention</li>
        </ul>

        <h3>Sustainable Design Practices</h3>
        <p>Environmental consciousness shapes design decisions:</p>
        <ul>
          <li>Dark mode as default to reduce energy consumption</li>
          <li>Optimized images and reduced data transfer</li>
          <li>Minimalist design approaches</li>
        </ul>

        <h3>Accessibility-First Design</h3>
        <p>Inclusive design becomes the standard:</p>
        <ul>
          <li>High contrast color schemes</li>
          <li>Screen reader compatibility</li>
          <li>Keyboard navigation support</li>
        </ul>
      `,
      category: 'Design',
      readTime: '6 min read',
      date: 'January 15, 2025',
      author: 'Pavakie Design Team',
      tags: ['UI/UX', 'Design', 'Trends', 'AI'],
      featured: false,
      image: '/blog/ux-trends-2025.jpg'
    },
    {
      id: 5,
      title: 'Machine Learning Integration in Web Applications',
      excerpt: 'A comprehensive guide to integrating machine learning models into your web applications using modern JavaScript frameworks.',
      content: `
        <h2>ML in the Browser Era</h2>
        <p>Machine Learning is no longer confined to server-side processing. Modern web browsers support ML inference directly, opening new possibilities for intelligent web applications.</p>
        
        <h3>Client-Side ML Frameworks</h3>
        <p>Popular frameworks for browser-based ML:</p>
        <ul>
          <li><strong>TensorFlow.js:</strong> Comprehensive ML library for JavaScript</li>
          <li><strong>ONNX.js:</strong> Cross-platform ML model execution</li>
          <li><strong>MediaPipe:</strong> Google's framework for perception tasks</li>
        </ul>

        <h3>Common Use Cases</h3>
        <p>Practical applications of client-side ML:</p>
        <ul>
          <li>Image classification and object detection</li>
          <li>Natural language processing</li>
          <li>Real-time video analysis</li>
          <li>Personalized recommendations</li>
        </ul>

        <h3>Implementation Strategies</h3>
        <p>Best practices for ML integration:</p>
        <ul>
          <li>Model optimization for web deployment</li>
          <li>Progressive loading of ML models</li>
          <li>Fallback strategies for unsupported browsers</li>
        </ul>
      `,
      category: 'AI/ML',
      readTime: '15 min read',
      date: 'January 10, 2025',
      author: 'Yaswanth Saran Sundar P',
      tags: ['Machine Learning', 'AI', 'JavaScript', 'Integration'],
      featured: false,
      image: '/blog/ml-web-apps.jpg'
    },
    {
      id: 6,
      title: 'DevOps Best Practices for Small Teams',
      excerpt: 'Essential DevOps practices that small development teams can implement to improve deployment efficiency and code quality.',
      category: 'DevOps',
      readTime: '9 min read',
      date: 'January 5, 2025',
      author: 'Sangarapandian M',
      tags: ['DevOps', 'CI/CD', 'Docker', 'Automation'],
      featured: false,
      image: '/blog/devops-small-teams.jpg'
    },
    {
      id: 7,
      title: 'Building Progressive Web Apps in 2025',
      excerpt: 'Learn how to create fast, reliable, and engaging Progressive Web Apps using the latest web technologies and best practices.',
      category: 'Frontend',
      readTime: '11 min read',
      date: 'December 28, 2024',
      author: 'Sanjan U',
      tags: ['PWA', 'JavaScript', 'Service Workers', 'Performance'],
      featured: false,
      image: '/blog/pwa-2025.jpg'
    },
    {
      id: 8,
      title: 'Database Optimization Techniques for High Traffic Apps',
      excerpt: 'Advanced database optimization strategies to handle high traffic loads and improve application performance.',
      category: 'Backend',
      readTime: '13 min read',
      date: 'December 20, 2024',
      author: 'Yaswanth Saran Sundar P',
      tags: ['Database', 'Optimization', 'Performance', 'SQL'],
      featured: false,
      image: '/blog/database-optimization.jpg'
    },
    {
      id: 9,
      title: 'Mobile-First Design Principles for 2025',
      excerpt: 'Essential principles and strategies for creating mobile-first designs that provide exceptional user experiences across all devices.',
      category: 'Design',
      readTime: '7 min read',
      date: 'December 15, 2024',
      author: 'Pavakie Design Team',
      tags: ['Mobile Design', 'Responsive', 'UX', 'CSS'],
      featured: false,
      image: '/blog/mobile-first-design.jpg'
    }
  ]

  const categories = ['All', 'Frontend', 'Backend', 'Framework', 'Design', 'AI/ML', 'DevOps']

  // Filter and search functionality
  const filteredPosts = useMemo(() => {
    let filtered = blogPosts

    // Filter by category
    if (activeCategory !== 'All') {
      filtered = filtered.filter(post => post.category === activeCategory)
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query)) ||
        post.author.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [activeCategory, searchQuery])

  // Pagination
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage)
  const featuredPost = blogPosts.find(post => post.featured)

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setCurrentPage(1) // Reset to first page
  }

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1) // Reset to first page
  }

  // Handle newsletter subscription
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      // Reset success message after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  // Handle read more navigation
  const handleReadMore = (postId: number) => {
    router.push(`/blog/${postId}`)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Blog Hero */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-primary-900 to-blue-900 overflow-hidden">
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
              Our Blog
            </h1>
            <p className="mt-6 text-xl text-primary-200 max-w-3xl mx-auto">
              Stay updated with the latest tech insights, industry trends, 
              and software development tips from our expert team at Pavakie.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-primary-200">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full mr-2"></div>
                Weekly Updates
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full mr-2"></div>
                Expert Insights
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-primary-400 rounded-full mr-2"></div>
                Practical Tutorials
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
      </section>

      {/* Search and Categories Filter */}
      <section className="py-12 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search articles, tags, or authors..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearch('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button 
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-3 rounded-full font-medium transition-colors duration-200 ${
                  activeCategory === category 
                    ? 'bg-primary-600 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
                {category !== 'All' && (
                  <span className="ml-2 text-xs opacity-75">
                    ({blogPosts.filter(post => post.category === category).length})
                  </span>
                )}
              </button>
            ))}
          </div>
          
          {/* Search Results Info */}
          {(searchQuery || activeCategory !== 'All') && (
            <div className="text-center mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-600">
                {filteredPosts.length === 0 ? (
                  <>
                    No articles found. 
                    <button 
                      onClick={() => { 
                        setSearchQuery(''); 
                        setActiveCategory('All'); 
                        setCurrentPage(1); 
                      }} 
                      className="text-primary-600 hover:text-primary-700 font-medium ml-1"
                    >
                      Clear filters
                    </button>
                  </>
                ) : (
                  <>
                    Showing {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} 
                    {searchQuery && ` for "${searchQuery}"`}
                    {activeCategory !== 'All' && ` in ${activeCategory}`}
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (!searchQuery && activeCategory === 'All') && (
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
                Featured Article
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Latest Featured Post
              </h2>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-0">
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-4">
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                    {featuredPost.category}
                  </span>
                  <span className="text-gray-400 text-sm ml-4">{featuredPost.readTime}</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{featuredPost.title}</h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{featuredPost.excerpt}</p>
                
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-semibold text-sm">
                      {featuredPost.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{featuredPost.author}</div>
                    <div className="text-sm text-gray-500">{featuredPost.date}</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredPost.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <button 
                  onClick={() => handleReadMore(featuredPost.id)}
                  className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200"
                >
                  Read Full Article
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              
              <div className="h-64 lg:h-full bg-gradient-to-br from-primary-100 via-blue-100 to-purple-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 bg-primary-600 rounded-2xl flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <p className="text-primary-600 font-medium">Featured Content</p>
                  <p className="text-sm text-gray-500 mt-2">High-Quality Tech Insights</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Articles Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              {filteredPosts.length > 0 ? 'Latest Articles' : 'Articles'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Dive deep into technical tutorials, industry insights, and best practices from our experienced team
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {paginatedPosts.length === 0 ? (
              <div className="col-span-full text-center py-16">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.512.802-6.207 2.145C4.488 18.794 3.216 20.5 2 20.5" />
                </svg>
                <p className="text-gray-500 text-lg mb-4">No articles found matching your criteria</p>
                <button 
                  onClick={() => { 
                    setSearchQuery(''); 
                    setActiveCategory('All'); 
                    setCurrentPage(1); 
                  }}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  View All Articles
                </button>
              </div>
            ) : (
              paginatedPosts.filter(post => !post.featured || searchQuery || activeCategory !== 'All').map((post) => (
                <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 mx-auto mb-4 bg-primary-600 rounded-2xl flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <p className="text-xs text-gray-500">{post.category} Article</p>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-4">
                        {post.category}
                      </span>
                      <span className="text-gray-400 text-sm">{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{post.tags.length - 3} more
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{post.author}</div>
                        <div className="text-sm text-gray-500">{post.date}</div>
                      </div>
                      <button 
                        onClick={() => handleReadMore(post.id)}
                        className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center group"
                      >
                        Read More
                        <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && paginatedPosts.length > 0 && (
            <div className="flex justify-center items-center space-x-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 hover:border-primary-300'
                }`}
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === page
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 hover:border-primary-300'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  currentPage === totalPages
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 hover:border-primary-300'
                }`}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Stay Updated with Our Newsletter
            </h2>
            <p className="text-xl text-primary-200 mb-8 max-w-2xl mx-auto">
              Get the latest tech insights, tutorials, and industry updates delivered straight to your inbox
            </p>
            
            {isSubscribed ? (
              <div className="max-w-md mx-auto">
                <div className="bg-green-500 text-white p-4 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Thanks for subscribing! Check your inbox for confirmation.
                </div>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600 text-gray-900"
                  />
                  <button 
                    type="submit"
                    className="px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center"
                  >
                    Subscribe
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
            
            <p className="text-sm text-primary-200 mt-4">
              No spam, unsubscribe at any time. Privacy policy applies.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
