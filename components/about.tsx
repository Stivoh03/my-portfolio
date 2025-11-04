"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2, Zap } from "lucide-react"

export default function About() {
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

  const expertise = [
    "Android Development (Kotlin, Java)",
    "React & Next.js",
    "TypeScript",
    "Full-Stack Web",
    "REST APIs & Node.js",
    "UI/UX Design",
  ]

  return (
    <section id="about" className="py-20 md:py-24 lg:py-32 px-6 md:px-12 lg:px-16 bg-card/30" ref={ref}>
      <div className="max-w-7xl mx-auto w-full">
        <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <h2 className="section-heading mb-16">About Me</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left - Image */}
          <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`} style={{ animationDelay: "0.1s" }}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-accent/50 to-accent/10 rounded-2xl blur opacity-75 group-hover:opacity-100 transition-all duration-300"></div>
              <img
                src="/professional-developer-portrait.png"
                alt="Stephen Ngari"
                className="relative rounded-2xl w-full h-auto shadow-lg"
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              I'm an Android developer with a passion for full-stack web development and innovation. I create robust
              mobile applications and scalable web solutions that drive real value for users and businesses alike.
            </p>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              My approach combines technical expertise with a deep understanding of user needs. Whether building native
              Android apps or full-stack web applications, I focus on creating solutions that are performant,
              maintainable, and delightful to use.
            </p>

            {/* Core Expertise */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap size={20} className="text-accent" />
                Core Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertise.map((skill, idx) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/5 transition-all duration-300 group"
                    style={{
                      animationName: isVisible ? "slideInLeft" : "none",
                      animationDuration: "0.5s",
                      animationTimingFunction: "ease-out",
                      animationFillMode: "forwards",
                      animationDelay: `${0.05 * idx}s`,
                      opacity: isVisible ? 1 : 0,
                    }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Years of Experience */}
            <div className="bg-gradient-to-br from-accent/10 to-primary/5 border border-accent/20 rounded-xl p-6 hover:border-accent/50 transition-all duration-300 group hover:shadow-lg">
              <p className="text-muted-foreground text-sm mb-2 font-medium">EXPERIENCE</p>
              <p className="text-5xl font-bold group-hover:text-accent transition-colors">3+</p>
              <p className="text-muted-foreground mt-2">Years Building Innovative Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
