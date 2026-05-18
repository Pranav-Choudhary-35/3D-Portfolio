import './App.css'
import { AboutSection } from './components/AboutSection.jsx'
import { ContactSection } from './components/ContactSection.jsx'
import { CustomCursor } from './components/CustomCursor.jsx'
import { Footer } from './components/Footer.jsx'
import { HeroSection } from './components/HeroSection.jsx'
import { NavBar } from './components/NavBar.jsx'
import { ProgressBar } from './components/ProgressBar.jsx'
import { ScrollReveal } from './components/ScrollReveal.jsx'
import { SkillsSection } from './components/SkillsSection.jsx'
import { ThreeScene } from './components/ThreeScene.jsx'
import { WorkSection } from './components/WorkSection.jsx'

function App() {
  return (
    <>
      <ProgressBar />
      <CustomCursor />
      <div id="grain" aria-hidden="true" />
      <ThreeScene />
      <ScrollReveal />
      <NavBar />

      <main id="scroll-container">
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}

export default App
