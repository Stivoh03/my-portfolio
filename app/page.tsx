import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import About from "@/components/about"
import FeaturedProjects from "@/components/featured-projects"
import Skills from "@/components/skills"
import Footer from "@/components/footer"
import FloatingContactButton from "@/components/floating-contact-button"

export default function Home() {
  return (
    <div className="bg-background">
      <Navigation />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <Skills />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  )
}
