'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRightIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline'

export default function CTABanner() {
  return (
    <section className="relative py-16 bg-gradient-to-r from-primary-600 via-blue-600 to-primary-700 sm:py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Transform Your Business?
          </h2>
          <p className="mt-6 text-lg text-primary-100 max-w-3xl mx-auto">
            Join hundreds of successful businesses who have transformed their operations with our 
            cutting-edge software solutions. Let's discuss how we can help you achieve your digital goals.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-primary-600 bg-white hover:bg-gray-50 transition-all duration-200 hover:scale-105 shadow-lg"
          >
            Get Started Today
            <ArrowRightIcon className="ml-2 w-5 h-5" aria-hidden="true" />
          </Link>
          
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-medium rounded-lg text-white hover:bg-white hover:text-primary-600 transition-all duration-200 shadow-lg"
          >
            View Our Work
          </Link>
        </motion.div>

        {/* Contact options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row gap-8 justify-center items-center"
        >
          <div className="flex items-center text-primary-100">
            <PhoneIcon className="w-5 h-5 mr-2" />
            <span className="text-sm">Call us: +91 8870307764</span>
          </div>
          <div className="flex items-center text-primary-100">
            <EnvelopeIcon className="w-5 h-5 mr-2" />
            <span className="text-sm">Email: support@pavakie.com</span>
          </div>
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl font-bold text-white mb-2">50+</div>
            <div className="text-primary-100">Satisfied Clients</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl font-bold text-white mb-2">300%</div>
            <div className="text-primary-100">Avg Productivity Boost</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl font-bold text-white mb-2">Rapid</div>
            <div className="text-primary-100">Fast Deployment</div>
          </div>
        </motion.div>

        {/* Floating elements */}
        <div className="absolute top-10 left-10 hidden lg:block">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotateZ: [0, 5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-16 h-16 bg-white/10 rounded-lg backdrop-blur-sm"
          />
        </div>
        
        <div className="absolute bottom-10 right-10 hidden lg:block">
          <motion.div
            animate={{ 
              y: [0, 10, 0],
              rotateZ: [0, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="w-12 h-12 bg-white/10 rounded-full backdrop-blur-sm"
          />
        </div>
      </div>
    </section>
  )
}
