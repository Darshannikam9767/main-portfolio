import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from 'react-responsive'
import AnimatedHeaderText from './AnimatedHeaderText'

const HeroCanvas = lazy(() => import('./HeroCanvas'))

const Hero = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  const isMobile = useMediaQuery({
    maxWidth: 768,
  })

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { rootMargin: '200px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const text = `i build full-stack web applications —
clean code, smart features,
shipped from idea to production.`

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative z-0 flex min-h-screen flex-col justify-end overflow-hidden"
    >
      <div className="relative z-10">
        <AnimatedHeaderText
          subTitle="404 No bugs found"
          title="Darshan Nikam"
          text={text}
          textColor="text-black"
          isDelay={false}
        />
      </div>

      <figure
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      >
        <Suspense fallback={null}>
          <HeroCanvas isMobile={isMobile} isVisible={isVisible} />
        </Suspense>
      </figure>
    </section>
  )
}

export default Hero
