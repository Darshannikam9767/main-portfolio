import { useEffect, useState } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import { useProgress } from '@react-three/drei'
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
ScrollTrigger.config({ ignoreMobileResize: true })

const LenisScrollSync = () => {
  useLenis(() => {
    ScrollTrigger.update()
  })

  return null
}

const PageLoader = () => {
  const { progress } = useProgress()
  const isReady = progress >= 100
  const [shouldUnmountLoader, setShouldUnmountLoader] = useState(false)

  useEffect(() => {
    if (!isReady) return

    const timer = setTimeout(() => {
      setShouldUnmountLoader(true)
    }, 700)

    return () => clearTimeout(timer)
  }, [isReady])

  if (shouldUnmountLoader) return null

  return (
    <div
      aria-hidden={isReady}
      className={`fixed inset-0 z-99 flex flex-col items-center justify-center bg-black text-white transition-opacity duration-700 font-light ${
        isReady
          ? 'opacity-0 pointer-events-none'
          : 'opacity-100'
      }`}
    >
      <p className="mb-4 text-xl tracking-widest animate-pulse">
        Loading {Math.floor(progress)}%
      </p>

      <div className="relative flex items-center h-1 rounded bg-white/20 w-60">
        <div
          className="absolute top-0 left-0 h-1.5 rounded bg-white transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

const App = () => {
  return (
    <ReactLenis
      root
      options={{
        smoothWheel: true,
        smoothTouch: false,
        wheelMultiplier: 0.7,
        touchMultiplier: 1.1,
        lerp: 0.08,
      }}
      className="relative min-h-screen w-full overflow-x-clip"
    >
      <LenisScrollSync />
      <PageLoader />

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
