import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import gsap from 'gsap'

/**
 * Slide-over case-study drawer displaying full project details, stack, and navigation.
 */
const ProjectDrawer = ({ project, totalCount, currentIndex, onClose, onNavigate }) => {
  const lenis = useLenis()
  const backdropRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    if (!project) return

    lenis?.stop()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(1)
      if (e.key === 'ArrowLeft') onNavigate(-1)
    }

    window.addEventListener('keydown', handleKeyDown)

    gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    )
    gsap.fromTo(
      panelRef.current,
      { xPercent: 100 },
      { xPercent: 0, duration: 0.45, ease: 'power3.out' }
    )

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [project, lenis, onClose, onNavigate])

  if (!project) return null

  const formattedIndex = String(currentIndex + 1).padStart(2, '0')
  const formattedTotal = String(totalCount).padStart(2, '0')

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      className="fixed inset-0 z-70 flex justify-end"
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-xs"
      />

      {/* Slide-over Panel */}
      <aside
        ref={panelRef}
        data-lenis-prevent
        className="relative z-10 flex h-full w-full flex-col justify-between overflow-y-auto bg-black text-white shadow-2xl md:w-[60vw] lg:w-[46vw]"
      >
        <div>
          {/* Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/15 bg-black/90 px-8 py-6 backdrop-blur-md">
            <span className="text-xs font-light tracking-[0.35rem] text-gold uppercase">
              Case Study {formattedIndex} / {formattedTotal}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:border-gold hover:text-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          {/* Visual Showcase */}
          <div className="relative mx-8 mt-8 overflow-hidden rounded-2xl border border-white/15 bg-DarkLava/40">
            <img
              src={project.bgImage}
              alt=""
              aria-hidden="true"
              className="h-56 w-full object-cover opacity-35 blur-[1px] sm:h-64"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
              <img
                src={project.image}
                alt={project.name}
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-8">
            <h2
              id="drawer-project-title"
              className="text-2xl font-light leading-snug tracking-wide text-white sm:text-3xl"
            >
              {project.name}
            </h2>

            <div className="my-5 h-px w-16 bg-gold" />

            <p className="text-base font-light leading-relaxed text-white/75 sm:text-lg">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-light tracking-[0.3rem] text-white/50 uppercase">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.frameworks.map((framework) => (
                  <span
                    key={framework.id}
                    className="rounded-full border border-white/20 px-3.5 py-1 text-xs font-light tracking-wider text-primary uppercase"
                  >
                    {framework.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-medium tracking-[0.2rem] text-black uppercase transition-transform duration-200 hover:scale-[1.02]"
                >
                  View Project
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 text-xs font-light tracking-[0.2rem] text-gold uppercase transition-colors duration-200 hover:bg-gold hover:text-black"
                >
                  Request Live Demo / Code
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Footer Project Switcher */}
        <div className="flex items-center justify-between border-t border-white/15 px-8 py-5 text-xs tracking-[0.25rem] text-white/70 uppercase">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Previous
          </button>

          <button
            type="button"
            onClick={() => onNavigate(1)}
            className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-gold"
          >
            Next
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  )
}

export default ProjectDrawer
