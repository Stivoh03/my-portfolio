import Navigation from "@/components/navigation"
import ContactPage from "@/components/contact-page"
import Footer from "@/components/footer"

export default function Contact() {
  return (
    <div className="bg-background">
      <Navigation />
      <main className="pt-24">
        <ContactPage />
      </main>
      <Footer />
    </div>
  )
}
