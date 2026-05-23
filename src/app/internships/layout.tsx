import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Internship Program - Pavakie | Paid Tech Internships',
  description: 'Join our comprehensive paid internship program. Work on real projects, learn from industry experts, and build your portfolio in AI, Full Stack, Mobile Development, and more.',
  keywords: ['internships', 'paid internships', 'tech internships', 'fullstack developer', 'AI internship', 'mobile app developer', 'software developer', 'remote internship'],
  openGraph: {
    title: 'Internship Program - Pavakie | Paid Tech Internships',
    description: 'Join our comprehensive paid internship program. Work on real projects, learn from industry experts, and build your portfolio.',
    type: 'website',
    url: '/internships',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Internship Program - Pavakie | Paid Tech Internships',
    description: 'Join our comprehensive paid internship program. Work on real projects, learn from industry experts, and build your portfolio.',
  },
}

export default function InternshipsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
