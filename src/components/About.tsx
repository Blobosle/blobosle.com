import { useEffect, useRef } from 'react'
import { languages, tools } from '../assets/skills'

export default function About() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-visible', '')
          observer.unobserve(entry.target)
        }
      }
    }, { rootMargin: '0px 0px -20% 0px' })

    section.current?.querySelectorAll('[data-reveal]').forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} id="about" className="relative min-h-screen bg-linear-to-b from-gradexit to-white pb-40">
      <h2
        data-reveal
        className="pt-30 text-center font-intersemibold text-6xl leading-none lg:pr-greeting motion-safe:data-visible:animate-greet"
      >
        Hi!
      </h2>
      <h2 className="text-center font-intersemibold text-banner-mobile leading-none sm:text-display md:text-[120px] lg:text-[160px]">
        I'm Benjamin
      </h2>

      <div data-reveal className="skill-row gap-3 pt-20">
        {languages.map((icon) => (
          <img key={icon} src={icon} alt="" className="size-10 md:size-15" />
        ))}
      </div>
      <div data-reveal className="skill-row gap-4 pt-14 md:pt-5">
        {tools.map((icon) => (
          <img key={icon} src={icon} alt="" className="size-10 md:size-12" />
        ))}
      </div>

      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-4 pt-20 font-interlight text-body md:box-content">
        <p className="font-interregular">
          Hi, I’m Benjamin Lobos Lertpunyaroj, a fourth‑year CS student at Purdue University. I enjoy exploring
          how low‑level systems work, and also front‑end web design.
        </p>

        <p>
          While most of my current work is focused on low‑level languages/software/tooling, my experience
          is far broader, going into other areas as well. Lately, I’ve found computer architecture design
          quite interesting and enjoy actively learning about that field.
        </p>

        <p>
          I currently work as a teaching assistant for Purdue’s CS 240 course, Programming in C. There, I
          design and write homework assignments, midterm practices, and contribute to exam development work in LaTeX.
        </p>
      </div>
    </section>
  )
}
