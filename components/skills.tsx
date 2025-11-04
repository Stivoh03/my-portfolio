"use client"

import { useEffect, useRef, useState } from "react"

interface Skill {
  name: string
  icon: string
}

const skillsByCategory = {
  Mobile: [
    { name: "Kotlin", icon: "🔷" },
    { name: "Java", icon: "☕" },
    { name: "Android SDK", icon: "📱" },
    { name: "Jetpack", icon: "🎯" },
    { name: "React Native", icon: "⚛️" },
    { name: "Firebase", icon: "🔥" },
  ],
  Frontend: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "📘" },
    { name: "Tailwind", icon: "🌊" },
    { name: "Vue.js", icon: "💚" },
    { name: "CSS3", icon: "🎨" },
  ],
  Backend: [
    { name: "Node.js", icon: "🟢" },
    { name: "Python", icon: "🐍" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "GraphQL", icon: "◊" },
    { name: "REST APIs", icon: "🔌" },
  ],
  Tools: [
    { name: "Git", icon: "🔀" },
    { name: "Docker", icon: "🐳" },
    { name: "AWS", icon: "☁️" },
    { name: "Vercel", icon: "▲" },
    { name: "Figma", icon: "🎭" },
    { name: "Android Studio", icon: "💻" },
  ],
}

export default function Skills() {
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

  return (
    <section className="py-20 md:py-24 lg:py-32 px-6 md:px-12 lg:px-16 bg-card/30" ref={ref}>
      <div className="max-w-7xl mx-auto w-full">
        <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <h2 className="section-heading mb-16">Skills & Tools</h2>
        </div>

        <div className="space-y-16">
          {Object.entries(skillsByCategory).map(([category, skills], categoryIndex) => (
            <div
              key={category}
              className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 * (categoryIndex + 1)}s` }}
            >
              <h3 className="text-2xl font-semibold mb-8 text-foreground">{category}</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
                {skills.map((skill, idx) => (
                  <div
                    key={skill.name}
                    className="group p-4 rounded-lg border border-border/50 hover:border-accent transition-all duration-300 hover:bg-accent/5 text-center cursor-pointer hover:shadow-lg transform hover:scale-110 hover:-translate-y-1"
                    style={{
                      animationName: isVisible ? "scaleIn" : "none",
                      animationDuration: "0.5s",
                      animationTimingFunction: "ease-out",
                      animationFillMode: "forwards",
                      animationDelay: `${0.05 * idx}s`,
                      opacity: isVisible ? 1 : 0,
                    }}
                  >
                    <div className="text-4xl mb-2 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300 inline-block">
                      {skill.icon}
                    </div>
                    <p className="text-sm font-medium text-muted-foreground group-hover:text-accent transition-colors duration-200">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
