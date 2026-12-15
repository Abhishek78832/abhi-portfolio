import { nav } from './data/content'
import useActiveSection from './hooks/useActiveSection'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

const SECTION_IDS = nav.map((n) => n.id)

export default function App() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
