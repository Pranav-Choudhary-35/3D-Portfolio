import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolioData.js'

export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav id="nav" className={isScrolled ? 'scrolled' : ''}>
      <a href="#hero" className="nav-logo">
        Pranav Choudhary<span>.</span>
      </a>
      <div className="nav-links">
        {navLinks.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
