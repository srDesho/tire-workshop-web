import { Navbar } from "./components/Navbar"
import { HeroSection } from "./components/HeroSection"
import { ServicesGrid } from "./components/ServicesGrid"
import { TrustSection } from "./components/TrustSection"
import { WhatsappFlow } from "./components/WhatsappFlow"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <ServicesGrid />
      <TrustSection />
      <WhatsappFlow />
      <Footer />
    </main>
  )
}
