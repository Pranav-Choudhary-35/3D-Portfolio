import { projects } from '../data/portfolioData.js'
import { SectionHeader } from './SectionHeader.jsx'

export function WorkSection() {
  const handleProjectClick = (link) => {
    window.open(link, '_blank')
  }

  return (
    <section id="work">
      <SectionHeader number="// 02 - Work" title={['Selected', 'projects']} />
      <div className="work-grid">
        {projects.map((project) => (
          <article
            className="work-item"
            key={project.title}
            onClick={() => handleProjectClick(project.link)}
            style={{ cursor: 'pointer' }}
          >
            <p className="work-tag">{project.tag}</p>
            <h3 className="work-title">{project.title}</h3>
            <p className="work-desc">{project.description}</p>
            <p className="work-year">{project.year}</p>
          </article>
        ))}
      </div>
    </section>
  )
}