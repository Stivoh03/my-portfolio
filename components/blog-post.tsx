"use client"

import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function BlogPost({ slug }: { slug: string }) {
  const posts: Record<
    string,
    {
      title: string
      date: string
      readTime: string
      category: string
      content: string
      image: string
    }
  > = {
    "android-performance-optimization": {
      title: "Android Performance Optimization: Tips & Tricks",
      date: "Nov 15, 2024",
      readTime: "8 min read",
      category: "Android",
      image: "/android-optimization.jpg",
      content: `
        <h2>Why Performance Matters</h2>
        <p>Android performance is crucial for user experience. A slow app leads to poor ratings, user churn, and negative reviews.</p>
        
        <h2>1. Memory Optimization</h2>
        <p>Monitor your app's memory usage using Android Profiler. Keep heap size under control by avoiding memory leaks and using appropriate data structures.</p>
        
        <h2>2. Efficient Rendering</h2>
        <p>Reduce overdraw by using the hierarchy viewer. Flatten your layout hierarchy and use view recycling in lists.</p>
        
        <h2>3. Battery Optimization</h2>
        <p>Use battery profiler to identify battery drains. Implement efficient background tasks and reduce location updates.</p>
        
        <h2>4. Network Optimization</h2>
        <p>Batch network requests, use compression, and implement proper caching strategies to reduce data consumption.</p>
        
        <h2>Conclusion</h2>
        <p>Performance optimization is an ongoing process. Regular monitoring and optimization lead to better user experience and app success.</p>
      `,
    },
    "fullstack-web-development-2024": {
      title: "Full-Stack Web Development in 2024",
      date: "Nov 10, 2024",
      readTime: "12 min read",
      category: "Web",
      image: "/fullstack-web-2024.jpg",
      content: `
        <h2>The Modern Stack</h2>
        <p>In 2024, the full-stack landscape has evolved significantly. Here's what you need to know.</p>
        
        <h2>Frontend: React & Friends</h2>
        <p>React continues to dominate with Server Components gaining traction. Next.js provides the framework for production-ready apps.</p>
        
        <h2>Backend: Node.js Ecosystem</h2>
        <p>Node.js remains the go-to choice for JavaScript backends. Express, Fastify, and Hono are popular frameworks.</p>
        
        <h2>Databases & ORMs</h2>
        <p>PostgreSQL is the database of choice for most applications. Prisma and Drizzle ORM make database management easier.</p>
        
        <h2>DevOps & Deployment</h2>
        <p>Container-based deployments with Docker and Kubernetes are now standard. Vercel makes Next.js deployment seamless.</p>
        
        <h2>Conclusion</h2>
        <p>Master these tools and you'll be well-equipped for full-stack development in 2024 and beyond.</p>
      `,
    },
    "react-native-vs-flutter": {
      title: "React Native vs Flutter: Comprehensive Comparison",
      date: "Nov 5, 2024",
      readTime: "10 min read",
      category: "Mobile",
      image: "/placeholder.svg?height=400&width=1200",
      content: `
        <h2>Introduction</h2>
        <p>Both React Native and Flutter are popular choices for cross-platform development. Let's compare them.</p>
        
        <h2>Language & Learning Curve</h2>
        <p>React Native uses JavaScript, while Flutter uses Dart. JavaScript has a larger ecosystem, but Dart is designed specifically for UI development.</p>
        
        <h2>Performance</h2>
        <p>Flutter generally offers better performance due to direct compilation to native code. React Native relies on a JavaScript bridge.</p>
        
        <h2>Community & Libraries</h2>
        <p>React Native has a larger community and more third-party libraries. Flutter's ecosystem is growing rapidly.</p>
        
        <h2>Development Experience</h2>
        <p>Flutter's hot reload is exceptional. React Native has excellent debugging tools and developer experience.</p>
        
        <h2>Which to Choose?</h2>
        <p>Choose React Native if you're already familiar with JavaScript. Choose Flutter if performance is critical.</p>
      `,
    },
  }

  const post = posts[slug] || posts["android-performance-optimization"]

  return (
    <article className="py-12 md:py-20 px-6 md:px-12 lg:px-16 max-w-4xl mx-auto">
      <Link href="/blog" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Blog
      </Link>

      <header className="mb-8">
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-semibold">{post.category}</span>
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            {post.date}
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            {post.readTime}
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{post.title}</h1>
      </header>

      <div className="relative rounded-xl overflow-hidden border border-border mb-12">
        <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-96 object-cover" />
      </div>

      <div
        className="prose prose-invert max-w-none space-y-6 text-foreground"
        dangerouslySetInnerHTML={{ __html: post.content }}
      ></div>

      <div className="mt-12 pt-8 border-t border-border flex gap-4">
        <Link
          href="/contact"
          className="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg text-center font-semibold hover:opacity-90 transition-opacity"
        >
          Have a Project?
        </Link>
        <Link
          href="/blog"
          className="flex-1 px-6 py-3 border border-border rounded-lg text-center font-semibold hover:bg-card transition-colors"
        >
          More Articles
        </Link>
      </div>
    </article>
  )
}
