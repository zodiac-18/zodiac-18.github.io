import { ThemeProvider } from './context/ThemeContext'
import { LangProvider } from './context/LangContext'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import Works from './components/sections/Works'
import Career from './components/sections/Career'
import Skills from './components/sections/Skills'
import Certifications from './components/sections/Certifications'
import About from './components/sections/About'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <Navbar />
        <main>
          <Hero />
          <Works />
          <Career />
          <Skills />
          <Certifications />
          <About />
          <Contact />
        </main>
      </LangProvider>
    </ThemeProvider>
  )
}
