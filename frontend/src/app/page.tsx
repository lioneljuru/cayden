import { Navbar } from '@/components/homepage/navbar'
import { HeroSection } from '@/components/homepage/hero-section'
import { FeaturesSection } from '@/components/homepage/features-section'
import { StatsSection } from '@/components/homepage/stats-section'
import { CTASection } from '@/components/homepage/cta-section'
import { Footer } from '@/components/homepage/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}




