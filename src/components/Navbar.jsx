import { useEffect, useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'
import { content } from '../data/content'
import './Navbar.css'

export default function Navbar() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { lang, toggle: toggleLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const t = content[lang]
  const sections = ['works', 'career', 'skills', 'certifications', 'about', 'contact']

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container nav-inner">
        <button className="nav-brand" onClick={() => scrollTo('hero')}>Kenichi Ogita</button>
        <ul className={`nav-menu${menuOpen ? ' open' : ''}`}>
          {sections.map((id, i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={e => { e.preventDefault(); scrollTo(id) }}>{t.nav[i]}</a>
            </li>
          ))}
        </ul>
        <div className="nav-controls">
          <button className="nav-toggle-btn" onClick={toggleLang}>{lang === 'ja' ? 'EN' : 'JA'}</button>
          <button className="nav-toggle-btn" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">
            {theme === 'dark' ? <i className="fas fa-sun" /> : <i className="fas fa-moon" />}
          </button>
          <button className="nav-toggle-btn nav-menu-btn" onClick={() => setMenuOpen(o => !o)}
            aria-expanded={menuOpen} aria-label="Menu">
            <i className={`fas fa-${menuOpen ? 'xmark' : 'bars'}`} />
          </button>
        </div>
      </div>
    </nav>
  )
}
