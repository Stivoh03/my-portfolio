import Navigation from "@/components/navigation"
import BlogPost from "@/components/blog-post"
import Footer from "@/components/footer"
import FloatingContactButton from "@/components/floating-contact-button"

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="bg-background">
      <Navigation />
      <main className="pt-24">
        <BlogPost slug={params.slug} />
      </main>
      <Footer />
      <FloatingContactButton />
    </div>
  )
}
