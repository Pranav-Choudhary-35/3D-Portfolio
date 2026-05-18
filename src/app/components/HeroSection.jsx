export function HeroSection() {
  return (
    <section id="hero">
      <p className="hero-tag">// Available for work - 2026</p>
      <h1 className="hero-title">
        Full <em>Stack</em> Developer 
      </h1>
      <p className="hero-desc">
      I build modern full-stack web applications using the MERN stack with a focus on scalability, clean architecture, and real-time user experiences. Passionate about AI-powered products and modern web technologies.
      </p>
      <div className="hero-ctas">
        <a href="#work" className="btn-primary">
          View Work
        </a>
        <a href="#contact" className="btn-outline">
          Get In Touch
        </a>
      </div>
      <div className="scroll-hint">
        <span className="scroll-line" />
        Scroll to explore
      </div>
    </section>
  )
}
