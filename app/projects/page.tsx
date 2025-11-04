import Navigation from "@/components/navigation"
import ProjectsShowcase from "@/components/projects-showcase"
import Footer from "@/components/footer"
import FloatingContactButton from "@/components/floating-contact-button"

export default function ProjectsPage() {
  return (
    <div className="bg-background">
      <Navigation />
      <main className="pt-24">
        <ProjectsShowcase />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  )
}
