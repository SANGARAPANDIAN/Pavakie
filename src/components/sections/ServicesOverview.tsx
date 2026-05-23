'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  CodeBracketIcon, 
  DevicePhoneMobileIcon, 
  GlobeAltIcon, 
  CurrencyDollarIcon,
  BuildingOffice2Icon,
  ChevronRightIcon,
  PaintBrushIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    name: 'UI/UX Design',
    description: 'User-centered design solutions that create intuitive, engaging, and accessible digital experiences for web and mobile applications.',
    icon: PaintBrushIcon,
    href: '/services#uiux',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: 'from-pink-400 to-pink-600',
  },
  {
    name: 'Web Development',
    description: 'Custom web applications built with modern frameworks like React, Next.js, and Node.js for optimal performance and user experience.',
    icon: GlobeAltIcon,
    href: '/services#web',
    features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Modern UI/UX'],
    color: 'from-blue-400 to-blue-600',
  },
  {
    name: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android using React Native, Flutter, and native technologies.',
    icon: DevicePhoneMobileIcon,
    href: '/services#mobile',
    features: ['Cross-Platform', 'Native Performance', 'App Store Ready', 'Push Notifications'],
    color: 'from-green-400 to-green-600',
  },
  {
    name: 'Software Development',
    description: 'End-to-end software solutions including desktop applications, APIs, and system integrations tailored to your business needs.',
    icon: CodeBracketIcon,
    href: '/services#software',
    features: ['Custom Solutions', 'API Integration', 'Cloud Ready', 'Scalable Architecture'],
    color: 'from-purple-400 to-purple-600',
  },
  {
    name: 'Billing Software',
    description: 'Comprehensive billing and invoicing systems with payment processing, automated workflows, and financial reporting.',
    icon: CurrencyDollarIcon,
    href: '/services#billing',
    features: ['Automated Invoicing', 'Payment Gateway', 'Tax Compliance', 'Financial Reports'],
    color: 'from-yellow-400 to-yellow-600',
  },
  {
    name: 'ERP Solutions',
    description: 'Enterprise Resource Planning systems to streamline business processes, inventory management, and operational efficiency.',
    icon: BuildingOffice2Icon,
    href: '/services#erp',
    features: ['Process Automation', 'Inventory Management', 'Multi-Module', 'Real-time Analytics'],
    color: 'from-red-400 to-red-600',
  },
]

export default function ServicesOverview() {
  return (
    <div className="py-16 bg-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive software development services to transform your business 
            with cutting-edge technology solutions.
          </p>
        </motion.div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative p-8">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} mb-6`}>
                    <service.icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-gray-800">
                    {service.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-500">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-2`}></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium group/link"
                  >
                    Learn More
                    <ChevronRightIcon 
                      className="ml-1 w-4 h-4 transition-transform group-hover/link:translate-x-1" 
                      aria-hidden="true" 
                    />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Second row - 3 services */}
          <div className="mt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.slice(3).map((service, index) => (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: (index + 3) * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                  
                  <div className="relative p-8">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} mb-6`}>
                      <service.icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-gray-800">
                      {service.name}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-500">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} mr-2`}></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Link
                      href={service.href}
                      className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium group/link"
                    >
                      Learn More
                      <ChevronRightIcon 
                        className="ml-1 w-4 h-4 transition-transform group-hover/link:translate-x-1" 
                        aria-hidden="true" 
                      />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-all duration-200 hover:scale-105"
          >
            View All Services
            <ChevronRightIcon className="ml-2 w-5 h-5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
