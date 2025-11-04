"use client"

import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ]

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/stivo03" },
    { label: "LinkedIn", href: "https://linkedin.com/in/stephenngarí" },
    { label: "Twitter", href: "https://twitter.com/stivo_dev" },
  ]

  return (
    <footer className="border-t border-border py-12 px-6 md:px-12 lg:px-16 bg-card/20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Left - Logo & Tagline */}
          <div className="group">
            <h3 className="text-lg font-bold tracking-tight mb-2 group-hover:text-accent transition-colors">
              Stephen Ngari
            </h3>
            <p className="text-muted-foreground text-sm">Android & Full-Stack Developer • Innovator</p>
          </div>

          {/* Center - Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <div className="space-y-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-muted-foreground hover:text-accent hover:translate-x-1 transition-all duration-200 text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right - Socials */}
          <div>
            <h4 className="font-semibold mb-4">Follow</h4>
            <div className="space-y-2">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-muted-foreground hover:text-accent hover:translate-x-1 transition-all duration-200 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">© {currentYear} Stephen Ngari. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-accent text-sm transition-colors duration-200">
              Privacy
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent text-sm transition-colors duration-200">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
