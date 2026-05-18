import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ScrollReveal() {
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray('section').forEach((section) => {
        gsap.fromTo(
          section.querySelectorAll(
            'h2, .about-grid, .work-grid, .skills-list, .contact-big, .contact-links',
          ),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
            },
          },
        )
      })
    })

    return () => context.revert()
  }, [])

  return null
}
