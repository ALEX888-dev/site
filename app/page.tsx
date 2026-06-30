import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { ServicesSection } from "@/components/services-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BookingSection } from "@/components/booking-section"
import { ContactSection, SiteFooter } from "@/components/contact-section"

export default function Page() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <SiteHeader />
      <HeroSection />
      <Marquee />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <TestimonialsSection />
      <BookingSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}

function Marquee() {
  const items = [
    "Bridal",
    "Editorial",
    "Evening Glam",
    "Natural Beauty",
    "Photoshoot",
    "Luxury Makeup",
  ]
  const loop = [...items, ...items]
  return (
    <div className="mt-20 overflow-hidden border-y border-border py-5 md:mt-28">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-10">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-serif text-2xl font-light italic text-muted-foreground md:text-3xl">
              {item}
            </span>
            <span className="size-1.5 rounded-full bg-gold" />
          </div>
        ))}
      </div>
    </div>
  )
}
