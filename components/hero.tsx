"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)

  const roles = ["Android Developer", "Full-Stack Web Developer", "Innovator"]

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 lg:px-16 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            <div className={`slide-in-left transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
              <p className="text-muted-foreground text-lg mb-4">Welcome, I'm</p>
            </div>

            <div
              className={`slide-in-left transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: "0.1s" }}
            >
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 text-balance">
                Stephen Ngari
              </h1>
            </div>

            <div
              className={`slide-in-left transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <h2 className="text-2xl md:text-3xl text-muted-foreground mb-6 h-10 flex items-center">
                <span className="inline-block animate-pulse">{roles[roleIndex]}</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Crafting innovative digital experiences with Android, full-stack web technologies, and modern design.
                Passionate about building solutions that solve real problems.
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
              style={{ transitionDelay: "0.3s" }}
            >
              <Link
                href="#work"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity transform hover:scale-105 duration-200"
              >
                View My Work
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-card transition-colors transform hover:scale-105 duration-200"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          {/* Right Column - Image */}
          <div
            className={`hidden lg:block transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
            style={{ transitionDelay: "0.4s" }}
          >
            <img
              src="/android-developer-at-desk-coding.jpg"
              alt="Developer workspace"
              className="rounded-2xl w-full h-auto shadow-lg"
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "0.6s" }}
        >
          <ChevronDown className="w-6 h-6 text-muted-foreground animate-bounce" />
        </div>
      </div>
    </section>
  )
}
