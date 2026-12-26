import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import background from '../assets/bg.webp'

gsap.registerPlugin(ScrollTrigger)

const roles = ['Frontend', 'Backend', 'Low-level', 'Embedded', 'CLI Tooling', 'Linux/unix']

export default function FlowerBanner() {
  const banner = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = gsap.matchMedia(banner)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('img', { '--parallax': '-300px' }, {
        '--parallax': '300px',
        ease: 'none',
        scrollTrigger: {
          trigger: banner.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    media.add('(min-width: 48rem) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.banner-role', { '--progress': 0 }, {
        '--progress': 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: banner.current,
          start: 'top center',
          end: '+=500',
          scrub: 1,
        },
      })
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={banner} className="relative h-screen overflow-hidden">
      <img
        src={background}
        alt=""
        className="absolute left-1/2 min-h-full min-w-full -translate-x-1/2 object-cover motion-safe:translate-y-(--parallax)"
      />
      <div className="pointer-events-none absolute top-0 left-0 flex flex-col items-start
        pt-50 font-interregular text-banner-mobile/none text-nowrap text-white uppercase
        sm:pt-20 sm:text-small-banner md:pt-5 md:text-banner md:text-wrap">
        {roles.map(role => (
          <h2 key={role} className="banner-role">{role}</h2>
        ))}
      </div>
    </div>
  )
}
