import Navigation from "@/components/navigation"
import WorkExperience from "@/components/work-experience"
import Footer from "@/components/footer"
import FloatingContactButton from "@/components/floating-contact-button"

export default function WorkPage() {
  return (
    <div className="bg-background">
      <Navigation />
      <main className="pt-24">
        <WorkExperience />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  )
}
