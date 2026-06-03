import { useState, useEffect } from 'react'

import Loader         from './components/Loader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Navbar         from './components/Navbar.jsx'
import Hero           from './components/Hero.jsx'
import About          from './components/About.jsx'
import Projects       from './components/Projects.jsx'
import Experience     from './components/Experience.jsx'
import Certifications from './components/Certifications.jsx'
import Contact        from './components/Contact.jsx'
import Footer         from './components/Footer.jsx'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Loader done={loaded} />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
