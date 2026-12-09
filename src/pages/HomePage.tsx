import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { ScrollTrigger } from '../animations/gsap'
import { AboutSection } from '../components/home/about/AboutSection'
import { ContactLocation } from '../components/home/contact/ContactLocation'
import { ContactSection } from '../components/home/contact/ContactSection'
import { FacilitiesSection } from '../components/home/facilities/FacilitiesSection'
import { Footer } from '../components/home/footer/Footer'
import { Hero } from '../components/home/Hero'
import { ResidencesSection } from '../components/home/residences/ResidencesSection'
import { Header } from '../components/layout/Header'
import { clearHomeScroll, readHomeScroll } from '../routing/homeScroll'

/** Restores Back-navigation position, or honours `/#section` links from other pages. */
function useHomeScrollPosition() {
  const navigationType = useNavigationType()
  const { hash } = useLocation()

  useLayoutEffect(() => {
    if (navigationType !== 'POP') clearHomeScroll()
    const saved = navigationType === 'POP' ? readHomeScroll() : null
    if (saved === null && !hash) return

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (saved !== null) {
        clearHomeScroll()
        window.scrollTo({ top: saved, behavior: 'instant' })
      } else {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [navigationType, hash])
}

export function HomePage() {
  useHomeScrollPosition()

  return (
    <div className="cs-shell">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ResidencesSection />
        <FacilitiesSection />
        <ContactSection />
        <ContactLocation />
      </main>
      <Footer />
    </div>
  )
}
