import { Sparkle } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const Marquee = ({
  items,
  className = 'text-white bg-black',
  icon: IconComponent = Sparkle,
  iconClassName = '',
  reverse = false,
}) => {
  const containerRef = useRef(null)
  const spanRef = useRef(null)
  const tweenRef = useRef(null)

  useGSAP(
    () => {
      tweenRef.current = gsap.fromTo(
        spanRef.current,
        {
          xPercent: reverse ? -50 : 0,
        },
        {
          xPercent: reverse ? 0 : -50,
          duration: 25,
          repeat: -1,
          ease: 'none',
          paused: true,
        }
      )
    },
    { scope: spanRef, dependencies: [reverse] }
  )

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      tweenRef.current?.play()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tweenRef.current?.play()
        } else {
          tweenRef.current?.pause()
        }
      },
      { rootMargin: '100px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [reverse])

  const duplicatedItems = [...items, ...items]

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden w-full h-20 md:h-25 flex items-center marquee-text-responsive font-light uppercase whitespace-nowrap ${className}`}
    >
      <div ref={spanRef} className="flex items-center shrink-0">
        {duplicatedItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center px-16 gap-x-32 text-nowrap shrink-0"
          >
            <span>{item}</span>
            <IconComponent className={`size-6 shrink-0 ${iconClassName}`} aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
