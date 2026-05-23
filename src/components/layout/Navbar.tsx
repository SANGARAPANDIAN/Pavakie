'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { usePathname } from 'next/navigation'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const [hasDarkBackground, setHasDarkBackground] = useState(false)
  const pathname = usePathname()

  // Pages that have dark hero sections and should start with transparent navbar
  const darkBackgroundPages = [
    '/',
    '/about',
    '/services',
    '/careers',
    '/contact',
    '/blog',
    '/portfolio'
  ]

  // Initialize client state and check for dark background
  useEffect(() => {
    setIsClient(true)
    // Normalize pathname to remove trailing slashes (except root "/")
    const normalizedPath = pathname !== '/' ? pathname.replace(/\/$/, '') : '/'
    // Match if current path starts with any page in the list
    const isDarkPage = darkBackgroundPages.some(page =>
      normalizedPath === page || normalizedPath.startsWith(`${page}/`)
    )
    setHasDarkBackground(isDarkPage)
  }, [pathname])

  // Handle scroll events
  useEffect(() => {
    if (!isClient) return

    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const newIsScrolled = scrollPosition > 50
      setIsScrolled(newIsScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial scroll position

    return () => window.removeEventListener('scroll', handleScroll)
  }, [isClient])

  // Determine if navbar should be transparent
  const shouldBeTransparent = isClient && !isScrolled && hasDarkBackground

  // Debug logging
  useEffect(() => {
    console.log('🔍 Navbar Debug:', {
      pathname,
      hasBackground: hasDarkBackground,
      isClient,
      isScrolled,
      shouldBeTransparent
    })
  }, [pathname, hasDarkBackground, isClient, isScrolled, shouldBeTransparent])

  const getNavbarClasses = () => {
    const baseClasses = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300';
    // Blue gradient background for dark hero pages before scroll
    if (shouldBeTransparent) {
      return `${baseClasses} bg-gradient-to-br from-primary-900 via-blue-900 to-gray-900 !bg-none !backdrop-blur-none !shadow-none !border-none`;
    } else {
      return `${baseClasses} !bg-white/95 !backdrop-blur-lg !shadow-lg !border-b !border-white/20`;
    }
  }

  const getTextColorClasses = () => {
    // Always force override text color
    return shouldBeTransparent 
      ? '!text-white hover:!text-primary-200' 
      : '!text-gray-900 hover:!text-primary-600';
  }

  const getButtonClasses = () => {
    return shouldBeTransparent
      ? '!text-white hover:!bg-white/10 !border-white/20'
      : '!text-gray-900 hover:!bg-gray-50 !border-gray-300';
  }

  return (
    <nav className={getNavbarClasses()}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  className="h-8 w-auto"
                  src={shouldBeTransparent ? "/logo_white.png" : "/logo_black.png"}
                  alt="Pavakie"
                  width={120}
                  height={32}
                />
              </motion.div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${getTextColorClasses()}`}
                >
                  <motion.span
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 transition-colors duration-200"
            >
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className={`inline-flex items-center justify-center rounded-md p-2 ${
                shouldBeTransparent ? 'text-white' : 'text-gray-900'
              } hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800`}
              aria-controls="mobile-menu"
              aria-expanded="false"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white/95 backdrop-blur-md"
            id="mobile-menu"
          >
            <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50 hover:text-primary-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block rounded-md bg-primary-600 px-3 py-2 text-base font-medium text-white hover:bg-primary-700 mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
