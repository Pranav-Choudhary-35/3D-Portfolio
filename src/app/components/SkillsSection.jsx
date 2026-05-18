import { useEffect, useRef, useState } from 'react'
import { skills } from '../data/portfolioData.js'
import { SectionHeader } from './SectionHeader.jsx'

export function SkillsSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef}>
      <SectionHeader number="// 03 - Skills" title={['What I', 'work with']} />
      <div className="skills-list">
        {skills.map((skill) => (
          <div className="skill-row" key={skill.name}>
            <span className="skill-name">{skill.name}</span>
            <div className="skill-bar-wrap">
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ transform: `scaleX(${isVisible ? skill.level / 100 : 0})` }}
                />
              </div>
              <div className="skill-level">{skill.level}%</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
