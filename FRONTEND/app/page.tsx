import { Header } from "@/components/landing/header"
import { HeroSection } from "@/components/landing/hero-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { UserRolesSection } from "@/components/landing/user-roles-section"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <section id="features">
          <FeaturesSection />
        </section>
        <section id="roles">
          <UserRolesSection />
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
