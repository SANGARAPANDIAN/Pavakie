import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy - Pavakie',
  description: 'Learn about how Pavakie uses cookies to enhance your browsing experience.',
}

export default function CookieLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
