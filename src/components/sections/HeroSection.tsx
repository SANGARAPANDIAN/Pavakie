'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronRightIcon } from '@heroicons/react/20/solid'
import Link from 'next/link'

export default function HeroSection() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Animation variants that only activate after hydration
  const fadeInUp = {
    hidden: { opacity: isClient ? 0 : 1, y: isClient ? 20 : 0 },
    visible: { opacity: 1, y: 0 }
  }

  const fadeInLeft = {
    hidden: { opacity: isClient ? 0 : 1, x: isClient ? -50 : 0 },
    visible: { opacity: 1, x: 0 }
  }

  const fadeInRight = {
    hidden: { opacity: isClient ? 0 : 1, x: isClient ? 50 : 0, scale: isClient ? 0.9 : 1 },
    visible: { opacity: 1, x: 0, scale: 1 }
  }

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left lg:flex lg:items-center">
            <motion.div
              variants={fadeInLeft}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl font-bold tracking-tight text-white sm:text-6xl"
              >
                <span className="block">Transform Your</span>
                <span className="block text-primary-400">Digital Vision</span>
                <span className="block">Into Reality</span>
              </motion.h1>
              
              <motion.p
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-6 text-lg text-gray-300 sm:max-w-xl"
              >
            We are a leading software development company creating high-performance web applications, mobile solutions, and ERP systems. Our team blends modern design, advanced technology, and agile practices to deliver digital products that drive growth and elevate user experiences.              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-8 sm:flex sm:justify-center lg:justify-start"
              >
                <div className="rounded-md shadow">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center rounded-md border border-transparent bg-primary-600 px-8 py-3 text-base font-medium text-white hover:bg-primary-700 md:py-4 md:px-10 md:text-lg transition-all duration-200 hover:scale-105"
                  >
                    Start Your Project
                    <ChevronRightIcon className="ml-2 h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                  <Link
                    href="/portfolio"
                    className="flex w-full items-center justify-center rounded-md border-2 border-white bg-transparent px-8 py-3 text-base font-medium text-white hover:bg-white hover:text-primary-600 md:py-4 md:px-10 md:text-lg transition-all duration-300 backdrop-blur-sm"
                  >
                    View Our Work
                  </Link>
                </div>
              </motion.div>

              {/* Stats */}
              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mt-12 grid grid-cols-3 gap-4 sm:gap-6"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-400 sm:text-3xl">50+</div>
                  <div className="text-sm text-gray-400 sm:text-base">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-400 sm:text-3xl">5+</div>
                  <div className="text-sm text-gray-400 sm:text-base">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-400 sm:text-3xl">100+</div>
                  <div className="text-sm text-gray-400 sm:text-base">Happy Clients</div>
                </div>
              </motion.div> */}
            </motion.div>
          </div>

          <div className="mt-12 relative sm:mx-auto sm:max-w-lg lg:col-span-6 lg:mx-0 lg:mt-0 lg:flex lg:max-w-none lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative mx-auto w-full rounded-lg lg:max-w-md"
            >
              {/* Floating elements */}
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotateZ: [0, 2, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -left-4 w-16 h-16 bg-primary-500 rounded-lg opacity-20"
              />
              
              <motion.div
                animate={{ 
                  y: [0, 10, 0],
                  rotateZ: [0, -2, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -right-4 w-12 h-12 bg-blue-400 rounded-full opacity-20"
              />

              {/* Main hero illustration placeholder */}
              <div className="relative bg-gradient-to-br from-primary-100 to-blue-200 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 bg-primary-600 rounded-full flex items-center justify-center">
                    <svg
                      className="w-16 h-16 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Modern Software Solutions
                  </h3>
                  <p className="text-gray-600">
                    Cutting-edge technology meets exceptional design
                  </p>
                </div>
                
                {/* Decorative code elements */}
                <div className="absolute top-4 left-4 text-xs text-gray-500 font-mono">
                  {'<Pavakie />'}
                </div>
                <div className="absolute bottom-4 right-4 text-xs text-gray-500 font-mono">
                  {'// Innovation'}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-16 fill-white"
        >
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" />
        </svg>
      </div>
    </div>
  )
}
