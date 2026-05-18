import { stats } from '../data/portfolioData.js'
import { SectionHeader } from './SectionHeader.jsx'

export function AboutSection() {
  return (
    <section id="about">
      <SectionHeader number="// 01 - About" title={['Building things', 'that matter']} />
      <div className="about-grid">
        <div className="about-text">
          <p>
            I'm a full-stack developer focused on building modern web applications and AI-powered platforms using the MERN stack. I enjoy creating scalable, user-focused products with clean UI, secure backend systems, and real-time features.
          </p>
          <p>
          Currently pursuing Computer Science Engineering, I’m continuously improving my skills in full-stack development, system design, and modern web technologies while building real-world projects.
          </p>
        </div>
        <div className="about-stats">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-num">
                {stat.value}
                <span>{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
