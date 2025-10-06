import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { ServicesGrid } from "@/components/services-grid"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"
import { Testimonials } from "@/components/testimonials"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <ServicesGrid />
        <Testimonials />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
