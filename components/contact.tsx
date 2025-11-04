"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Mail, Linkedin, Github, Twitter } from "lucide-react"

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message")
      }

      setSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
      setTimeout(() => setSubmitted(false), 3000)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred"
      setError(errorMessage)
      console.error("[v0] Form submission error:", err)
      setTimeout(() => setError(null), 5000)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("stephen@ngari.dev")
  }

  return (
    <section id="contact" className="py-20 md:py-24 lg:py-32 px-6 md:px-12 lg:px-16 bg-card/30" ref={ref}>
      <div className="max-w-7xl mx-auto w-full">
        <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <h2 className="section-heading mb-6">Get In Touch</h2>
          <p className="text-xl text-muted-foreground mb-16 max-w-2xl">
            Have a project in mind? Let's build something amazing together. Feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`} style={{ animationDelay: "0.1s" }}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  disabled={isLoading}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all disabled:opacity-50"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  disabled={isLoading}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all disabled:opacity-50"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  disabled={isLoading}
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none transition-all disabled:opacity-50"
                  placeholder="Your message..."
                />
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-600 text-sm">
                  {error}
                </div>
              )}

              {submitted && (
                <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-600 text-sm">
                  Message sent successfully! I'll get back to you soon.
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity transform hover:scale-105 duration-200"
              >
                {isLoading ? "Sending..." : submitted ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className={`fade-in-up ${isVisible ? "opacity-100" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
            <div className="space-y-8">
              {/* Email */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Email</h3>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-accent" />
                  <button
                    onClick={handleCopyEmail}
                    className="text-muted-foreground hover:text-foreground transition-colors hover:underline"
                  >
                    stephen@ngari.dev
                  </button>
                </div>
              </div>

              {/* Status */}
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:border-primary/50 transition-colors">
                <p className="text-sm text-muted-foreground font-medium">STATUS</p>
                <p className="text-foreground font-medium mt-1">Available for exciting projects</p>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Connect</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/stivo03"
                    className="w-12 h-12 flex items-center justify-center rounded-lg border border-border hover:border-accent bg-card hover:bg-primary/10 transition-all transform hover:scale-110 hover:shadow-lg"
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com/in/stephenngari"
                    className="w-12 h-12 flex items-center justify-center rounded-lg border border-border hover:border-accent bg-card hover:bg-primary/10 transition-all transform hover:scale-110 hover:shadow-lg"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="https://twitter.com/stephenngari"
                    className="w-12 h-12 flex items-center justify-center rounded-lg border border-border hover:border-accent bg-card hover:bg-primary/10 transition-all transform hover:scale-110 hover:shadow-lg"
                    aria-label="Twitter"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
