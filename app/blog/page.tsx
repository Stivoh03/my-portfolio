import Navigation from "@/components/navigation"
import BlogList from "@/components/blog-list"
import Footer from "@/components/footer"
import FloatingContactButton from "@/components/floating-contact-button"

export default function BlogPage() {
  return (
    <div className="bg-background">
      <Navigation />
      <main className="pt-24">
        <BlogList />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  )
}
