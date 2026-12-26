import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LetterDisplay from './LetterDisplay'

gsap.registerPlugin(ScrollTrigger)

function ScrollHint() {
  const [scrolled, setScrolled] = useState(() => globalThis.scrollY > 0)

  useEffect(() => {
    if (scrolled) return
    const dismiss = () => setScrolled(true)
    const controller = new AbortController()
    for (const event of ['scroll', 'wheel', 'touchmove']) {
      window.addEventListener(event, dismiss, { passive: true, signal: controller.signal })
    }
    return () => controller.abort()
  }, [scrolled])

  return (
    <p
      data-scrolled={scrolled || undefined}
      className="scroll-hint pointer-events-none absolute right-0 bottom-0 hidden
        pr-20 pb-name-gap text-feature select-none lg:block motion-reduce:transition-none"
    >
      Scroll
    </p>
  )
}

export default function LetterCollision() {
  const hero = useRef<HTMLElement>(null)

  useEffect(() => {
    const media = gsap.matchMedia(hero)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const maxScroll = ScrollTrigger.maxScroll(window)
      const burst = gsap.timeline({
        defaults: {
          y: () => gsap.utils.random(-0.5, 0.2) * maxScroll,
          rotation: () => gsap.utils.random(-30, 30),
          force3D: false,
          ease: 'power2.out',
        },
        scrollTrigger: {
          start: 0,
          end: () => window.innerHeight,
          scrub: 0.5,
        },
      })
      burst.to('h1 .hero-letter', {})

      gsap.matchMedia(hero).add('(min-width: 48rem)', () => {
        burst.to('p .hero-letter', {}, 0)
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section ref={hero} className="relative h-mobile-hero overflow-hidden bg-white md:h-hero">
      <h1
        aria-label="Benjamin Lobos L."
        className="absolute bottom-0 left-0 flex h-screen flex-col justify-end
          pb-mobile-name-gap pl-2 md:pb-name-gap md:pl-20"
      >
        <span aria-hidden="true" className="flex flex-wrap">
          <LetterDisplay word="Benjamin" />
        </span>
        <span aria-hidden="true" className="flex flex-wrap">
          <LetterDisplay word="Lobos" />
          <span className="w-4 sm:w-20" />
          <LetterDisplay word="L." />
        </span>
      </h1>
      <p className="absolute bottom-0 left-0 hidden flex-wrap md:flex">
        <LetterDisplay word="antifragility by design" />
      </p>
      <ScrollHint />
    </section>
  )
}
