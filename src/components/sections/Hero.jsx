import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import Waveform from '../Waveform'
import './Hero.css'

export default function Hero() {
  const { lang } = useLang()
  const t = content[lang]
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <img className="hero-photo" src="/profile.jpg" alt="Kenichi Ogita" />
        <h1 className="hero-title">Kenichi Ogita<span className="hero-name-ja">荻田 健一</span></h1>
        <p className="hero-subtitle">{t.hero.subtitle} — NTT DATA</p>
        <div className="social-links">
          <a href="https://github.com/zodiac-18" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>
          <a href="https://www.linkedin.com/in/kenichi-ogita-336ab2274/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
          <a href="mailto:kenogita1811@gmail.com" aria-label="Email"><i className="fas fa-envelope" /></a>
        </div>
        <Waveform />
      </div>
    </section>
  )
}
