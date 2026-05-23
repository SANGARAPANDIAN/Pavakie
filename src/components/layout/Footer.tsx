'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import LinkedInPostCarousel from '@/components/LinkedInPostCarousel'

const navigation = {
  company: [
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Careers', href: '/careers' },
  ],
  services: [
    { name: 'UI/UX Design', href: '/services#uiux' },
    { name: 'Web Development', href: '/services#web' },
    { name: 'Mobile Apps', href: '/services#mobile' },
    { name: 'ERP Solutions', href: '/services#erp' },
  ],
  resources: [
    { name: 'Blog', href: '/blog' },
    // { name: 'Training', href: '/training' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
  social: [
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/company/pavakie',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 20 20" {...props}>
          <path
            fillRule="evenodd"
            d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com/pavakie',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M12.017 0C8.396 0 7.934.015 6.706.072 5.481.13 4.66.34 3.933.64c-.789.306-1.459.717-2.126 1.384S.847 3.144.54 3.933C.24 4.66.031 5.481-.027 6.706-.084 7.934-.099 8.396-.099 12.017s.015 4.083.072 5.311c.058 1.225.268 2.046.568 2.773.306.789.717 1.459 1.384 2.126s1.337 1.078 2.126 1.384c.727.3 1.548.51 2.773.568 1.228.057 1.69.072 5.311.072s4.083-.015 5.311-.072c1.225-.058 2.046-.268 2.773-.568.789-.306 1.459-.717 2.126-1.384s1.078-1.337 1.384-2.126c.3-.727.51-1.548.568-2.773.057-1.228.072-1.69.072-5.311s-.015-4.083-.072-5.311c-.058-1.225-.268-2.046-.568-2.773-.306-.789-.717-1.459-1.384-2.126S19.89.847 19.101.54C18.374.24 17.553.031 16.328-.027 15.1-.084 14.638-.099 12.017-.099s-4.083.015-5.311.072zm-.25 1.62c.413-.005.531-.007 5.561-.007s5.148.002 5.561.007c1.136.052 1.754.244 2.164.405.544.211.933.464 1.34.872.408.407.661.796.872 1.34.161.41.353 1.028.405 2.164.005.413.007.531.007 5.561s-.002 5.148-.007 5.561c-.052 1.136-.244 1.754-.405 2.164-.211.544-.464.933-.872 1.34-.407.408-.796.661-1.34.872-.41.161-1.028.353-2.164.405-.413.005-.531.007-5.561.007s-5.148-.002-5.561-.007c-1.136-.052-1.754-.244-2.164-.405-.544-.211-.933-.464-1.34-.872-.408-.407-.661-.796-.872-1.34-.161-.41-.353-1.028-.405-2.164-.005-.413-.007-.531-.007-5.561s.002-5.148.007-5.561c.052-1.136.244-1.754.405-2.164.211-.544.464-.933.872-1.34.407-.408.796-.661 1.34-.872.41-.161 1.028-.353 2.164-.405zm.993 3.763a5.604 5.604 0 100 11.208 5.604 5.604 0 000-11.208zm0 9.237a3.633 3.633 0 110-7.266 3.633 3.633 0 010 7.266zm7.139-9.47a1.31 1.31 0 11-2.62 0 1.31 1.31 0 012.62 0z"/>
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/pavakie',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/pavakie',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 20 20" {...props}>
          <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      ),
    },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-900" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      
      {/* LinkedIn Post Carousel - Above Footer */}
      {/* <div className="border-b border-gray-800">
        <LinkedInPostCarousel />
      </div> */}

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Image
                className="h-10 w-auto"
                src="/logo_white.png"
                alt="Pavakie"
                width={150}
                height={40}
              />
              <p className="text-gray-300 mt-4 max-w-md">
                Leading software development company specializing in innovative web and mobile solutions,Inventory management, 
                and ERP systems.
              </p>
              <div className="flex space-x-6 mt-6">
                {navigation.social.map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="sr-only">{item.name}</span>
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                  Company
                </h3>
                <ul className="mt-4 space-y-4">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="mt-12 md:mt-0"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                  Services
                </h3>
                <ul className="mt-4 space-y-4">
                  {navigation.services.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                  Resources
                </h3>
                <ul className="mt-4 space-y-4">
                  {navigation.resources.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-base text-gray-300 hover:text-white transition-colors duration-200"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="mt-12 md:mt-0"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
                  Contact Info
                </h3>
                <ul className="mt-4 space-y-4">
                  <li className="text-base text-gray-300">
                    <span className="block">Phone: <br></br>+91 8870307764</span>
                  </li>
                  <li className="text-base text-gray-300">
                    <span className="block">Email: support@pavakie.com</span>
                  </li>
                  <li className="text-base text-gray-300">
                    <span className="block">Arsha Grand, Right Grand City Coimbatore</span>
                    <span className="block">- 641202, India</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 border-t border-gray-800 pt-8"
        >
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex space-x-6 md:order-2">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <p className="mt-8 text-sm text-gray-400 md:order-1 md:mt-0">
              &copy; 2025 Pavakie, Inc. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
