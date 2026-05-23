import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ClientWrapper from '@/components/ClientWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pavakie - Software Development Company',
  description: 'Leading software development company specializing in web apps, mobile apps, ERP solutions, billing software, and custom software solutions.',
  keywords: ['software development', 'web development', 'mobile apps', 'ERP solutions', 'billing software'],
  authors: [{ name: 'Pavakie Team' }],
  creator: 'Pavakie',
  publisher: 'Pavakie',
  metadataBase: new URL('https://pavakie.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/logo_icon.png',
    shortcut: '/logo_icon.png',
    apple: '/logo_icon.png',
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: '/logo_icon.png',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pavakie.com',
    siteName: 'Pavakie',
    title: 'Pavakie - Software Development Company',
    description: 'Leading software development company specializing in web apps, mobile apps, ERP solutions, billing software, and custom software solutions.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pavakie - Software Development Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pavakie - Software Development Company',
    description: 'Leading software development company specializing in web apps, mobile apps, ERP solutions, billing software, and custom software solutions.',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <div className="antialiased">
          <ClientWrapper 
            fallback={
              <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="flex h-16 items-center justify-between">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-32 bg-gray-200 animate-pulse rounded"></div>
                    </div>
                  </div>
                </div>
              </nav>
            }
          >
            <Navbar />
          </ClientWrapper>
          <main className="min-h-screen">
            {children}
          </main>
          <ClientWrapper fallback={<div className="h-96 bg-gray-50"></div>}>
            <Footer />
          </ClientWrapper>
        </div>
      </body>
    </html>
  )
}
