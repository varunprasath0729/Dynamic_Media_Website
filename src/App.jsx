import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import HowItWorks from './components/HowItWorks'
import Portfolio from './components/Portfolio'
import Pricing from './components/Pricing'
import About from './components/About'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LegalModal from './components/LegalModal'
import FloatingWidgets from './components/FloatingWidgets'

export default function App() {
  const [selectedService, setSelectedService] = useState('')
  const [legalType, setLegalType] = useState(null)

  const scrollToContact = (serviceOption = '') => {
    if (serviceOption) {
      setSelectedService(serviceOption)
    }
    const target = document.getElementById('contact')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0B1F3A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onGetStarted={() => scrollToContact()} />

      <main id="main-content">
        <Hero onFreeCheckup={() => scrollToContact()} />
        <Services onSelectService={scrollToContact} />
        <WhyChoose />
        <HowItWorks />
        <Portfolio />
        <Pricing onSelectService={scrollToContact} />
        <About onWorkTogether={() => scrollToContact()} />
        <FAQ />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer
        onOpenLegal={setLegalType}
        onSelectService={scrollToContact}
      />

      <FloatingWidgets />
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  )
}
