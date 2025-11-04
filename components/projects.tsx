"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github } from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  github: string
}

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects: Project[] = [
    {
      id: 1,
      title: "Project Alpha",
      description: "A cutting-edge SaaS platform that helps teams collaborate in real-time with AI-powered insights.",
      image: "/modern-saas-dashboard.png",
      tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
      link: "#",
      github: "https://github.com/stivo03",
    },
    {
      id: 2,
      title: "Project Beta",
      description: "Mobile-first e-commerce platform with real-time inventory management and seamless checkout.",
      image: "/mobile-app-design-concept.png",
      tags: ["React Native", "Node.js", "Firebase", "Stripe"],
      link: "#",
      github: "https://github.com/stivo03",
    },
    {
      id: 3,
      title: "Project Gamma",
      description: "Analytics dashboard providing deep insights into user behavior and performance metrics.",
      image: "/analytics-dashboard-charts.png",
      tags: ["Vue.js", "D3.js", "Python", "MongoDB"],
      link: "#",
      github: "https://github.com/stivo03",
    },
  ]

  return (
    <section id="work" className="py-20 md:py-24 lg:py-32 px-6 md:px-12 lg:px-16" ref={ref}>
      <div className="max-w-7xl mx-auto w-full">
        <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <h2 className="section-heading mb-16">Featured Projects</h2>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group fade-in-up ${isVisible ? "opacity-100" : "opacity-0"} rounded-xl overflow-hidden`}
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Image */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative overflow-hidden rounded-xl h-64 md:h-80 lg:h-96 shadow-lg">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-balance">{project.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary/10 text-accent text-sm rounded-full border border-primary/20 hover:border-primary/50 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={project.link}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity transform hover:scale-105 duration-200"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                    <a
                      href={project.github}
                      className="inline-flex items-center justify-center gap-2 px-6 py-2 border border-border text-foreground rounded-lg hover:bg-card transition-colors transform hover:scale-105 duration-200"
                    >
                      <Github size={18} />
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
