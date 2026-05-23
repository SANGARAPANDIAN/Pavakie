import { notFound } from "next/navigation"
import { getBlogPosts } from "@/data/blogPosts"
import type { Metadata } from "next"

// BlogPost type
type BlogPost = {
  id: number
  title: string
  excerpt: string
  content: string
  category: string
  readTime: string
  date: string
  author: string
  tags: string[]
  featured: boolean
  image?: string
}

// Static params for SSG
export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(post => ({ id: post.id.toString() }));
}

// Metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.id.toString() === resolvedParams.id);
  if (!post) return { title: "Blog Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

// ✅ Page Component
export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.id.toString() === resolvedParams.id);

  if (!post) notFound();

  const relatedPosts = posts
    .filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Article Header */}
      <section className="py-16 bg-gradient-to-br from-primary-900 via-blue-900 to-gray-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-6">{post.title}</h1>
          <p className="text-xl text-primary-200 mb-4">{post.excerpt}</p>
          <div className="flex flex-wrap justify-center gap-4 text-white text-sm">
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <div className="mt-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block bg-primary-200 text-primary-900 px-3 py-1 rounded-full text-xs font-semibold mr-2"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {post.image && (
        <div className="relative w-full h-96">
          {/* Use regular <img> for static export */}
          <img
            src={post.image}
            alt={post.title}
            className="object-cover w-full h-full"
          />
        </div>
      )}

      {/* Article Content */}
      <article className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((related) => (
                <a
                  key={related.id}
                  href={`/blog/${related.id}`}
                  className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-bold">{related.title}</h3>
                  <p className="text-gray-600">{related.excerpt}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
