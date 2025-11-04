"use client"

import Link from "next/link"
import { Calendar, ArrowUpRight } from "lucide-react"

export default function BlogList() {
  const posts = [
    {
      id: 1,
      slug: "android-performance-optimization",
      title: "Android Performance Optimization: Tips & Tricks",
      excerpt:
        "Learn advanced techniques to optimize your Android app's performance, reduce memory usage, and improve battery life.",
      date: "Nov 15, 2024",
      category: "Android",
      readTime: "8 min read",
      image: "/android-code-optimization.jpg",
    },
    {
      id: 2,
      slug: "fullstack-web-development-2024",
      title: "Full-Stack Web Development in 2024",
      excerpt: "Exploring modern tools, frameworks, and best practices for building scalable full-stack applications.",
      date: "Nov 10, 2024",
      category: "Web",
      readTime: "12 min read",
      image: "/web-development-tech-stack.jpg",
    },
    {
      id: 3,
      slug: "react-native-vs-flutter",
      title: "React Native vs Flutter: Comprehensive Comparison",
      excerpt:
        "A detailed analysis of React Native and Flutter for cross-platform development. Pros, cons, and when to use each.",
      date: "Nov 5, 2024",
      category: "Mobile",
      readTime: "10 min read",
      image: "/mobile-development-frameworks.jpg",
    },
    {
      id: 4,
      slug: "building-scalable-apis",
      title: "Building Scalable APIs with Node.js",
      excerpt: "Best practices for designing and implementing REST APIs that can handle millions of requests per day.",
      date: "Oct 28, 2024",
      category: "Backend",
      readTime: "11 min read",
      image: "/node-js-api-development.jpg",
    },
    {
      id: 5,
      slug: "database-optimization-strategies",
      title: "Database Optimization Strategies",
      excerpt: "Master indexing, query optimization, and caching strategies to build high-performance databases.",
      date: "Oct 20, 2024",
      category: "Database",
      readTime: "9 min read",
      image: "/database-optimization.jpg",
    },
    {
      id: 6,
      slug: "ui-ux-for-developers",
      title: "UI/UX Principles for Developers",
      excerpt:
        "Understanding design principles as a developer to create better user experiences and collaborate with designers.",
      date: "Oct 12, 2024",
      category: "Design",
      readTime: "7 min read",
      image: "/ui-ux-design-principles.jpg",
    },
  ]

  const categories = [...new Set(posts.map((p) => p.category))]

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="section-heading mb-4">Blog & Articles</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Technical insights, tutorials, and thoughts on mobile development, full-stack web, and software engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group relative rounded-xl border border-border overflow-hidden hover:border-accent transition-all duration-300 bg-card"
          >
            <div className="relative h-48 overflow-hidden bg-muted">
              <img
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                  {post.category}
                </span>
                <span className="text-xs text-muted-foreground">{post.readTime}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar size={16} />
                  {post.date}
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
