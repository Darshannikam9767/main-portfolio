import {useRef} from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import AnimatedTextLine from './AnimatedTextLine'
gsap.registerPlugin(ScrollTrigger)
const AnimatedHeaderText = ({subTitle, title, text, textColor, withScrollTrigger = false, isDelay = false, as: Heading = 'h2'}) => {

    const contextRef = useRef(null)
    const headerRef = useRef(null)
    


    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: withScrollTrigger ? {
                trigger: contextRef.current,
                start: 'top 85%',
                once: true,
            } : undefined
        })

        tl.from(contextRef.current, {
            delay: isDelay ? 0.9 : 0,
            y: "50vh",
            duration: 1,
            force3D: true,
            ease: "circ.out"
        })

        tl.from(headerRef.current, {
            opacity: 0,
            y: 200,
            duration: 1,
            force3D: true,
            ease: "circ.out"
        }, "<+0.2")
    }, {scope : contextRef})

    return (
        <div ref={contextRef} className="will-change-transform">
            <div style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
            }}>
                <div ref={headerRef} className='flex flex-col justify-center gap-8 pt-16 sm:gap-16'>
                    <p className={`px-6 text-xs font-light tracking-[0.3rem] uppercase sm:px-10 sm:text-sm sm:tracking-[0.5rem] ${textColor}`}>
                        {subTitle}
                    </p>

                    <div className='px-6 sm:px-10'>
                        <Heading className={`flex flex-col flex-wrap gap-12 ${textColor} uppercase banner-text-responsive sm:gap-16 md:block `}>{title}</Heading>
                    </div>
                </div>
            </div>
            <div className={`relative px-6 sm:px-10 ${textColor}`}>
                <div className=' absolute inset-x-0 border-t-2' />
                <div className='py-12 sm:py-16 text-end overflow-hidden'>
                    <AnimatedTextLine className={'font-light uppercase value-text-responsive'} text={text}  />
                </div>
            </div>
        </div>
    )
}

export default AnimatedHeaderText
