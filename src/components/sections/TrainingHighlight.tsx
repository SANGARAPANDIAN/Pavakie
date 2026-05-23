'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  CpuChipIcon, 
  UserGroupIcon, 
  StarIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const trainingPrograms = [
  {
    title: 'AI-Powered Web Experiences',
    level: 'Intermediate to Enterprise',
    description: 'Transform your online presence with websites that integrate real-time AI features — from chatbots to personalized content — delivering smarter, faster user experiences.',
    highlights: ['AI-Driven Personalization','Intelligent Chat & Support Systems','Predictive Recommendations','Seamless API Integrations'],
    popular: false,
  },
  {
    title: 'Data-Driven Decision Platforms',
    level: 'Beginner to Advanced',
    description: 'Turn raw data into business intelligence with platforms that analyze trends, forecast outcomes, and support strategic decisions.',
highlights: [
  'Real-Time Analytics Dashboards',
  'Machine Learning Insights',
  'KPI & Goal Tracking',
  'Automated Reporting Systems'
],
    popular: true,
  },
  {
    title: 'Automation & Process Optimization',
    level: 'Beginner to Expert',
    description: 'Streamline operations, reduce manual tasks, and scale faster with AI-enhanced automation tools tailored to your workflows.',
highlights: [
  'Workflow Automation',
  'AI Process Mapping',
  'Integration with CRMs & ERPs',
  'Cost & Time Efficiency Boost'
],
popular: false,
  },
]

const stats = [
  { label: 'Students Trained', value: '500+' },
  { label: 'Job Placement Rate', value: '92%' },
  { label: 'Training Programs', value: '15+' },
  { label: 'Industry Partners', value: '25+' },
]

export default function TrainingHighlight() {
  return (
    <div className="py-16 bg-gray-50 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <CpuChipIcon className="w-12 h-12 text-primary-600" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            High-Impact Solutions to Transform Your Business
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            From strategy to execution, we deliver cutting-edge solutions designed to give your business a competitive edge in today’s digital-first world.
          </p>
        </motion.div>

        {/* Stats */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center bg-white rounded-lg p-6 shadow-sm"
            >
              <div className="text-2xl font-bold text-primary-600 sm:text-3xl">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div> */}

        {/* Training Programs */}
        <div className="mt-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {trainingPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-visible h-full flex flex-col ${
                  program.popular ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                {program.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg border-2 border-white">
                      <StarIcon className="w-3 h-3 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`p-8 flex-1 flex flex-col ${program.popular ? 'pt-12' : 'pt-8'}`}>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {program.title}
                  </h3>

                  <div className="flex items-center mb-4">
                    <UserGroupIcon className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-500">{program.level}</span>
                  </div>

                  <p className="text-gray-600 mb-6">
                    {program.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {program.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                        <span className="text-sm text-gray-600">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* <Link
                    href="/training"
                    className={`block w-full text-center py-3 px-4 rounded-lg font-medium transition-all duration-200 hover:scale-105 ${
                      program.popular
                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    Learn More
                  </Link> */}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 sm:p-12 text-center"
        >
          <StarIcon className="w-16 h-16 text-white mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h3>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Comprehensive software development services to transform your business with cutting-edge technology solutions and exceptional user experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-all duration-200 hover:scale-105"
            >
              View All Services
              <ArrowRightIcon className="ml-2 w-5 h-5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-primary-600 transition-all duration-200"
            >
              Schedule Consultation
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
