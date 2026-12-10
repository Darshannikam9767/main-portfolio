import { lazy, Suspense, useCallback, useRef, useState } from "react"
import AnimatedHeaderText from "../components/AnimatedHeaderText"
import { projects } from "../constants"

const ProjectDrawer = lazy(() => import("../components/ProjectDrawer"))
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const Work = () => {

  const text = `Here are my featured projects built carefully with passion,
  and hard work to solve real problems,
  delivering truly great result.`

  const sectionRef = useRef(null)
  const projectRefs = useRef([]);
  const previewRef = useRef(null)

  const [currentIndex, setCurrentIndex] = useState(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const moveX = useRef(null)
  const moveY = useRef(null)
  const overlayRef = useRef([])
  const mouse = useRef({
    x: 0,
    y: 0
  })
  const previewSize = useRef({
    width: 0,
    height: 0
  })

  const updatePreviewSize = useCallback(() => {
    const preview = previewRef.current
    if (!preview) return
    previewSize.current = {
      width: preview.offsetWidth || window.innerWidth * 0.42,
      height: preview.offsetHeight || (window.innerWidth * 0.42) * 0.62,
    }
  }, [])

  const handleCloseDrawer = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const handleNavigateDrawer = useCallback((direction) => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return (prev + direction + projects.length) % projects.length
    })
  }, [])

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.5,
      ease: "power3.out"
    })

    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 2,
      ease: "power3.out"
    })

    gsap.from(projectRefs.current, {
      y: 100,
      opacity: 0,
      stagger: 0.3,
      ease: "back.out",
      scrollTrigger: {
        trigger: projectRefs.current[0],
        start: "top 80%",
        once: true
      }
    });
  }, { scope: sectionRef })


  const handleMouseEnter = (index) => {
    if (window.innerWidth < 1024) return;
    setCurrentIndex(index)
    updatePreviewSize()

    const el = overlayRef.current[index]
    if (!el) return

    gsap.killTweensOf(el)
    gsap.fromTo(el,
      {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)"
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        duration: 0.15,
        ease: "power2.out"
      }
    )

    gsap.to(previewRef.current, {
      opacity: 1,
      duration: 0.4,
      scale: 1,
      force3D: true,
      ease: "power2.out"
    })

  }

  const handleMouseLeave = (index) => {
    if (window.innerWidth < 1024) return;
    setCurrentIndex(null)

    const el = overlayRef.current[index]
    if (!el) return

    gsap.killTweensOf(el)
    gsap.to(el, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
      duration: 0.20,
      ease: "power2.out"
    },

    )

    gsap.to(previewRef.current, {
      opacity: 0,
      duration: 0.4,
      scale: 0.90,
      force3D: true,
      ease: "power2.out"
    })

  }

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024 || currentIndex === null) return;
    if (!previewRef.current) return

    const padding = 24
    const width = previewSize.current.width || window.innerWidth * 0.42
    const height = previewSize.current.height || width * 0.62

    const maxX = Math.max(padding, window.innerWidth - width - padding)
    const maxY = Math.max(padding, window.innerHeight - height - padding)

    mouse.current.x = Math.min(Math.max(e.clientX + 24, padding), maxX)
    mouse.current.y = Math.min(Math.max(e.clientY - height / 2, padding), maxY)

    moveX.current(mouse.current.x)
    moveY.current(mouse.current.y)
  }
  return (
    <section
      ref={sectionRef}
      id='work' className='min-h-screen flex flex-col overflow-x-clip'>
      <AnimatedHeaderText
        subTitle={"Logic meets Aesthetics, Seamlessly"}
        title={"Works"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true} />

      <div
        className="relative flex flex-col font-light"
        onMouseMove={handleMouseMove}>
        {projects.map((project, index) => (
          <div key={project.id}
            role="button"
            tabIndex={0}
            aria-label={`View details for ${project.name}`}
            ref={(el) => {
              if (el) projectRefs.current[index] = el;
            }}
            className=" relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0"
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedIndex(index)
              }
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >

            {/* overlay */}
            <div className="absolute inset-0 hidden md:block duration-200 bg-black -z-10 clip-path"
              ref={(el) => {
                if (el) overlayRef.current[index] = el;
              }} />
            {/* title */}
            <div className=" flex flex-row items-center justify-between px-10 text-black transition-all duration-500 lg:group-hover:px-12 lg:group-hover:text-white">
              <h3 className=" lg:text-[32px] text-[26px] leading-none">{project.name}</h3>
              <ArrowUpRight className="md:size-6 size-5" aria-hidden="true" />
            </div>
            <div className="w-full h-0.5 bg-black/80" />

            <div className="flex px-10 text-xs leading-loose uppercase transition-all duration-500 md:text-sm gap-x-5 lg:group-hover:px-12">
              {project.frameworks.map((framework) => (
                <p key={framework.id}
                  className="text-black transition-colors duration-500 lg:group-hover:text-white">
                  {framework.name}
                </p>
              ))}
            </div>

            {/* mobile preview images */}
            <div className="relative flex h-64 items-center justify-center px-6 sm:h-80 sm:px-10 lg:hidden">
              <img src={project.bgImage}
                alt={`${project.name}-bg-image`}
                loading="lazy"
                decoding="async"
                className="object-cover w-full h-full rounded-lg brightness-50" />

              <img src={project.image} alt={`${project.name}-image`}
                loading="lazy"
                decoding="async"
                className="absolute max-h-[82%] max-w-[82%] rounded-xl object-contain shadow-2xl" />
            </div>
          </div>
        ))}

        {/* desktop view */}
        <div ref={previewRef} className="fixed top-0 left-0 z-40 hidden w-[42vw] max-w-2xl overflow-hidden border-8 border-black opacity-0 pointer-events-none lg:block">
          {currentIndex !== null && (
            <img
              src={projects[currentIndex].image}
              alt="preview"
              onLoad={updatePreviewSize}
              className="object-cover w-full h-full"
            />
          )}
        </div>
      </div>

      {selectedIndex !== null && (
        <Suspense fallback={null}>
          <ProjectDrawer
            project={projects[selectedIndex]}
            currentIndex={selectedIndex}
            totalCount={projects.length}
            onClose={handleCloseDrawer}
            onNavigate={handleNavigateDrawer}
          />
        </Suspense>
      )}
    </section>
  )
}

export default Work
