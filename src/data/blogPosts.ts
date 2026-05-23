// data/blogPosts.ts

export type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  tags: string[];
  featured: boolean;
  image?: string;
};

export async function getBlogPosts(): Promise<BlogPost[]> {
  return [
    {
      id: 1,
      title: "Mastering React Performance in 2025",
      excerpt: "Learn the latest optimization strategies for modern React apps.",
      content: "<p>React has evolved significantly in 2025, with new features like React Server Components, concurrent rendering, and optimized bundling...</p><p>In this article, we’ll break down the most effective techniques to keep your React apps fast and smooth.</p>",
      category: "Frontend",
      readTime: "8 min read",
      date: "February 5, 2025",
      author: "Yaswanth Saran Sundar P",
      tags: ["React", "JavaScript", "Performance", "Best Practices"],
      featured: false,
      image: "/blog/react-2025.jpg",
    },
    {
      id: 2,
      title: "The Future of Next.js and Static Exports",
      excerpt: "Explore how Next.js 13+ changed static site generation and exports.",
      content: "<p>Next.js 13 introduced a new App Router, replacing pages with a more modular approach...</p><p>Static export is still possible, but requires some adjustments like <code>output: 'export'</code> and careful routing.</p>",
      category: "Frontend",
      readTime: "6 min read",
      date: "March 12, 2025",
      author: "Sangarapandian M",
      tags: ["Next.js", "Static Export", "Web Development"],
      featured: true,
      image: "/blog/next-export.jpg",
    },
    {
      id: 3,
      title: "Why TypeScript Dominates Frontend Development",
      excerpt: "A look into how TypeScript continues to shape the frontend ecosystem in 2025.",
      content: "<p>TypeScript adoption has reached new heights, with over 85% of frontend projects using it...</p><p>Its benefits include type safety, developer productivity, and seamless integration with frameworks like React and Next.js.</p>",
      category: "Frontend",
      readTime: "10 min read",
      date: "April 2, 2025",
      author: "Sanjan",
      tags: ["TypeScript", "Frontend", "React"],
      featured: false,
      image: "/blog/typescript-2025.jpg",
    },
  ];
}
