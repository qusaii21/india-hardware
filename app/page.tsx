import Header from "@/components/header"
import Hero from "@/components/hero"
import AboutSection from "@/components/about-section"
import PaintsSection from "@/components/paints-section"
import BrandsCarousel from "@/components/brands-carousel"
import Testimonials from "@/components/testimonials"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      <Hero />
      <AboutSection />
      <PaintsSection />
      <BrandsCarousel />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  )
}
