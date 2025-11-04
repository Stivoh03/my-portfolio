"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export default function FeaturedProjects() {
  const projects = [
    {
      id: 1,
      title: "MediCare Connect",
      description: "Mobile app connecting patients with healthcare providers. Built with React Native and Node.js",
      image: "/healthcare-app-mobile.jpg",
      tags: ["Android", "React Native", "Firebase"],
      link: "/projects#medicare",
    },
    {
      id: 2,
      title: "FinFlow Dashboard",
      description: "Real-time financial analytics dashboard with advanced charting and data visualization",
      image: "/financial-dashboard.jpg",
      tags: ["React", "TypeScript", "Node.js"],
      link: "/projects#finflow",
    },
    {
      id: 3,
      title: "TaskMaster Pro",
      description: "Collaborative task management platform with real-time synchronization",
      image: "/task-management-app.jpg",
      tags: ["Full-Stack", "Next.js", "PostgreSQL"],
      link: "/projects#taskmaster",
    },
  ]

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-16 gap-4 flex-wrap">
        <div>
          <h2 className="section-heading mb-4">Featured Work</h2>
          <p className="text-muted-foreground max-w-lg">
            A selection of recent projects showcasing my expertise in mobile development, full-stack web, and innovative
            solutions.
          </p>
        </div>
        <Link
          href="/projects"
          className="flex items-center gap-2 text-accent hover:gap-3 transition-all whitespace-nowrap font-medium hover:text-accent/80"
        >
          View All <ArrowUpRight size={20} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <Link
            key={project.id}
            href={project.link}
            className="group relative overflow-hidden rounded-xl border border-border hover:border-accent transition-all duration-300 bg-card hover:shadow-xl"
            style={{
              animation: "fadeInUp 0.6s ease-out forwards",
              animationDelay: `${idx * 0.1}s`,
              opacity: 0,
            }}
          >
            <div className="relative h-48 overflow-hidden bg-muted">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium group-hover:bg-accent/20 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
