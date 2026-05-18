import { contactLinks } from '../data/portfolioData.js'

export function ContactSection() {
  return (
    <section id="contact">
      <p className="section-number">// 04 - Contact</p>
      <h2 className="contact-big">
        Let's build
        <br />
        something <em>great</em>
        <br />
        together.
      </h2>
      <div className="contact-links">
        {contactLinks.map((link) => (
          <a
            href={link.href}
            className={link.variant === 'primary' ? 'btn-primary' : 'btn-outline'}
            key={link.label}
            {...(link.download && { download: true })}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  )
}
