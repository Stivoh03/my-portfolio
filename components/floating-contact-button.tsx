"use client"

import { MessageCircle, X, Mail, Github } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-40">
      {isOpen && (
        <div className="absolute bottom-16 md:bottom-20 right-0 bg-card border border-border rounded-xl md:rounded-2xl shadow-xl md:shadow-2xl p-4 md:p-6 w-72 md:w-80 space-y-4 animate-in scale-in slide-in-up duration-300">
          <h3 className="font-bold text-foreground text-base md:text-lg">Let's Connect</h3>
          <p className="text-xs md:text-sm text-muted-foreground">
            Have an exciting opportunity? I'd love to hear about it!
          </p>

          <div className="space-y-3">
            <Link
              href="/contact"
              className="flex items-center gap-2 md:gap-3 w-full px-3 md:px-4 py-2.5 md:py-3 bg-accent text-accent-foreground rounded-lg text-center font-medium hover:opacity-90 transition-all duration-200 group hover:gap-3 md:hover:gap-4"
              onClick={() => setIsOpen(false)}
            >
              <MessageCircle size={isMobile ? 16 : 18} />
              <span className="flex-1 text-sm md:text-base">Send Message</span>
            </Link>

            <div className="flex gap-2">
              <a
                href="mailto:ngaristephenn@gmail.com"
                className="flex-1 flex items-center justify-center gap-1.5 md:gap-2 px-2.5 md:px-4 py-2.5 md:py-3 border border-border rounded-lg hover:bg-muted hover:border-accent transition-all duration-200"
                title="Email me"
              >
                <Mail size={isMobile ? 16 : 18} />
                <span className="text-xs md:text-sm font-medium">Email</span>
              </a>
              <a
                href="https://github.com/stivo03"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 md:gap-2 px-2.5 md:px-4 py-2.5 md:py-3 border border-border rounded-lg hover:bg-muted hover:border-accent transition-all duration-200"
                title="GitHub"
              >
                <Github size={isMobile ? 16 : 18} />
                <span className="text-xs md:text-sm font-medium">Code</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Button - Responsive sizing and positioning */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`bg-accent text-accent-foreground p-3 md:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group ${
          isOpen ? "scale-110" : "hover:scale-110"
        } active:scale-95 md:active:scale-100`}
        aria-label="Open contact menu"
      >
        {isOpen ? (
          <X size={isMobile ? 20 : 24} className="transition-transform duration-300" />
        ) : (
          <MessageCircle size={isMobile ? 20 : 24} className="group-hover:animate-pulse" />
        )}
      </button>
    </div>
  )
}
