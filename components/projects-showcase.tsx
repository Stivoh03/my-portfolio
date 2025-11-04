"use client"

import { useState } from "react"
import { Github, ExternalLink } from "lucide-react"

export default function ProjectsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const projects = [
    {
      id: 1,
      title: "MediCare Connect",
      description:
        "Healthcare platform connecting patients with providers. Features appointment booking, medical records, and real-time consultation.",
      category: "mobile",
      image: "/healthcare-mobile-app.jpg",
      tags: ["Android", "React Native", "Firebase", "Node.js"],
      github: "https://github.com/stivo03/medicare",
      live: "https://medicare-app.com",
      stats: ["50K+ Downloads", "4.8★ Rating", "10+ Healthcare Partners"],
    },
    {
      id: 2,
      title: "FinFlow Dashboard",
      description:
        "Advanced financial analytics platform with real-time market data, portfolio tracking, and AI-powered insights.",
      category: "fullstack",
      image: "/financial-dashboard-analytics.jpg",
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
      github: "https://github.com/stivo03/finflow",
      live: "https://finflow.app",
      stats: ["100K+ Users", "$5M AUM", "95% Uptime"],
    },
    {
      id: 3,
      title: "TaskMaster Pro",
      description:
        "Collaborative project management tool with real-time sync, team collaboration, and advanced task tracking.",
      category: "fullstack",
      image: "/project-management-app.jpg",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
      github: "https://github.com/stivo03/taskmaster",
      live: "https://taskmaster.dev",
      stats: ["10K+ Teams", "500K+ Tasks", "99.9% SLA"],
    },
    {
      id: 4,
      title: "EcoTrack Mobile",
      description:
        "Sustainability tracking app helping users monitor and reduce their carbon footprint with gamification.",
      category: "mobile",
      image: "/sustainability-mobile-app.jpg",
      tags: ["Flutter", "Kotlin", "Firebase", "APIs"],
      github: "https://github.com/stivo03/ecotrack",
      live: "https://ecotrack.app",
      stats: ["30K+ Users", "25K Tons CO₂ Saved", "Android & iOS"],
    },
    {
      id: 5,
      title: "CodeFlow IDE",
      description: "Browser-based collaborative code editor with real-time collaboration and instant preview features.",
      category: "web",
      image: "/code-editor-web-app.jpg",
      tags: ["React", "Monaco Editor", "WebSocket", "Express"],
      github: "https://github.com/stivo03/codeflow",
      live: "https://codeflow.dev",
      stats: ["5K+ Developers", "100K+ Code Snippets", "Real-time Collab"],
    },
    {
      id: 6,
      title: "ShopHub E-commerce",
      description:
        "Full-featured e-commerce platform with inventory management, payment processing, and analytics dashboard.",
      category: "fullstack",
      image: "/ecommerce-store-app.jpg",
      tags: ["Next.js", "Stripe", "MongoDB", "AWS"],
      github: "https://github.com/stivo03/shophub",
      live: "https://shophub.store",
      stats: ["1M+ Products", "$2M Revenue", "150+ Merchants"],
    },
  ]

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "fullstack", label: "Full-Stack" },
    { id: "web", label: "Web" },
  ]

  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((p) => p.category === selectedCategory)

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="mb-16">
        <h1 className="section-heading mb-4">My Projects</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Explore a collection of projects spanning mobile development, full-stack web applications, and innovative
          digital solutions.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-3 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === cat.id
                ? "bg-accent text-accent-foreground"
                : "border border-border text-muted-foreground hover:border-accent hover:text-foreground"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="space-y-12">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id}
            className={`group grid md:grid-cols-2 gap-8 items-center pb-12 border-b border-border last:border-b-0 ${
              idx % 2 === 1 ? "md:grid-flow-dense" : ""
            }`}
          >
            {/* Content */}
            <div className={`space-y-6 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
              <div>
                <h3 className="text-3xl font-bold mb-3 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{project.description}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {project.stats.map((stat, i) => (
                  <div key={i} className="bg-card border border-border rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">{stat}</p>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-2 bg-card border border-border rounded-lg hover:border-accent hover:text-accent transition-all"
                >
                  <Github size={20} />
                  Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity"
                >
                  Live Demo
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            {/* Image */}
            <div
              className={`relative rounded-xl overflow-hidden border border-border group ${
                idx % 2 === 1 ? "md:order-1" : ""
              }`}
            >
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
