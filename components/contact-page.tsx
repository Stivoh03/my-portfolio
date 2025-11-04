"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Linkedin, Github, Twitter } from "lucide-react"
import { Heart } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error("Failed to send message")

      setSuccess(true)
      setFormData({ name: "", email: "", subject: "", message: "" })
      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      setError("Error sending message. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const socialLinks = [
    { icon: Github, href: "https://github.com/stivo03", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/stephenngarí", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/stivo_dev", label: "Twitter" },
    { icon: Mail, href: "mailto:ngaristephenn@gmail.com", label: "Email" },
  ]

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-16 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="section-heading mb-4">Let's Connect</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Have a project in mind or just want to chat? I'd love to hear from you. Get in touch and let's create
          something amazing together.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-6">Send Me a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-accent transition-colors"
                placeholder="Project inquiry"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {error && <p className="text-destructive text-sm">{error}</p>}
            {success && <p className="text-accent text-sm">Message sent successfully! I'll get back to you soon.</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-card border border-border rounded-xl p-8 space-y-6">
            <h2 className="text-2xl font-bold">Get In Touch</h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Email</p>
                <a
                  href="mailto:ngaristephenn@gmail.com"
                  className="text-lg font-semibold hover:text-accent transition-colors"
                >
                  ngaristephenn@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">GitHub</p>
                <a
                  href="https://github.com/stivo03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold hover:text-accent transition-colors"
                >
                  github.com/stivo03
                </a>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Location</p>
                <p className="text-lg font-semibold">Kenya</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Availability</p>
                <p className="text-lg font-semibold text-accent">Open for projects</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="font-bold mb-6">Follow Me</h3>
            <div className="grid grid-cols-2 gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-all"
                  >
                    <Icon size={24} className="text-accent" />
                    <span className="font-medium">{social.label}</span>
                  </a>
                )
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 rounded-xl p-8 text-center">
            <p className="text-foreground mb-4">
              Let's build something amazing together <Heart size={20} className="inline text-accent" />
            </p>
            <p className="text-sm text-muted-foreground">
              I'm always excited about new opportunities and collaborations. Reach out today!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
