import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers - Pavakie | Join Our Internship Program',
  description: 'Launch your tech career with hands-on experience on real projects. We focus on practical learning and skill development through actual client work.',
  keywords: ['internships', 'tech internships', 'software developer internships', 'remote internships', 'tech careers', 'real projects'],
  openGraph: {
    title: 'Careers - Pavakie | Join Our Internship Program',
    description: 'Launch your tech career with hands-on experience on real projects. We focus on practical learning and skill development through actual client work.',
    type: 'website',
    url: '/careers',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers - Pavakie | Join Our Internship Program',
    description: 'Launch your tech career with hands-on experience on real projects. We focus on practical learning and skill development through actual client work.',
  },
}

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
