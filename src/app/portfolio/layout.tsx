import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio - Pavakie | Our Projects & Case Studies',
  description: 'Explore Pavakie\'s portfolio of successful software development projects including web applications, mobile apps, and enterprise solutions.',
  keywords: ['portfolio', 'projects', 'case studies', 'web apps', 'mobile apps'],
}

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
