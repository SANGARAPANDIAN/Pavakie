import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us - Pavakie | Get In Touch',
  description: 'Get in touch with Pavakie for your software development needs. Visit our office in Right Grand City, Tamil Nadu or contact us online.',
  keywords: ['contact pavakie', 'software development inquiry', 'get quote', 'contact form', 'pavakie office location'],
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
