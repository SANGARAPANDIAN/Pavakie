import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Pavakie | Tech Insights & Industry Updates',
  description: 'Stay updated with the latest tech insights, industry trends, and software development tips from the Pavakie blog.',
  keywords: ['tech blog', 'software development', 'industry insights', 'programming tips', 'React', 'Next.js', 'TypeScript', 'JavaScript'],
  openGraph: {
    title: 'Blog - Pavakie | Tech Insights & Industry Updates',
    description: 'Stay updated with the latest tech insights, industry trends, and software development tips from the Pavakie blog.',
    type: 'website',
    url: '/blog',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Pavakie | Tech Insights & Industry Updates',
    description: 'Stay updated with the latest tech insights, industry trends, and software development tips from the Pavakie blog.',
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
