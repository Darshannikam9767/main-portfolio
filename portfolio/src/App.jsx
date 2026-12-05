import { useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServiceSummary from './sections/ServiceSummary'
import Services from './sections/Services'
import About from './sections/About'
import Work from './sections/Work'
import ContactsSummary from './sections/ContactsSummary'
import Contact from './sections/Contact'

gsap.registerPlugin(ScrollTrigger)

const LenisScrollSync = () => {
  const lenis = useLenis(() => {
    ScrollTrigger.update()
  })

  useEffect(() => {
    if (!lenis) return
    ScrollTrigger.refresh()
  }, [lenis])

  return null
}

const App = () => {
  return (
    <ReactLenis
      root
      options={{
        smoothWheel: true,
        smoothTouch: false,
        touchMultiplier: 1.5,
      }}
      className="relative min-h-screen w-full overflow-x-clip"
    >
      <LenisScrollSync />
      <main className="w-full">
        <Navbar />
        <Hero />
        <ServiceSummary />
        <Services />
        <About />
        <Work />
        <ContactsSummary />
        <Contact />
      </main>
    </ReactLenis>
  )
}

export default App
