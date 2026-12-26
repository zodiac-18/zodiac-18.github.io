import { ThemeProvider } from './context/ThemeContext'
import { LangProvider } from './context/LangContext'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import Works from './components/sections/Works'
import Career from './components/sections/Career'
import Focus from './components/sections/Focus'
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
          <About />
          <Focus />
          <Works />
          <Career />
          <Certifications />
          <Contact />
        </main>
      </LangProvider>
    </ThemeProvider>
  )
}
