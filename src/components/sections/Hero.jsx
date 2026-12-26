import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import Waveform from '../Waveform'
import './Hero.css'

export default function Hero() {
  const { lang } = useLang()
  const t = content[lang]
  const metrics = [
    { value: t.works.awards[0].title.replace('EUSIPCO 2025 ', ''), label: 'EUSIPCO 2025' },
    { value: `${t.works.pubs.length}`, label: t.hero.pubsLabel },
    { value: `${t.skills.certs.length}`, label: t.hero.certsLabel },
  ]
  return (
    <section className="hero" id="hero">
      <div className="container hero-inner">
        <img className="hero-photo" src="/profile.jpg" alt="Kenichi Ogita" />
        <h1 className="hero-title">Kenichi Ogita<span className="hero-name-ja">荻田 健一</span></h1>
        <p className="hero-subtitle">{t.hero.subtitle} — NTT DATA</p>
        <div className="social-links">
          <a href="https://github.com/zodiac-18" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>
          <a href="https://www.linkedin.com/in/kenichi-ogita-336ab2274/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
          <a href="https://atcoder.jp/users/lunz_0d" target="_blank" rel="noopener noreferrer" aria-label="AtCoder"><i className="fas fa-code" /></a>
          <a href="mailto:kenogita1811@gmail.com" aria-label="Email"><i className="fas fa-envelope" /></a>
        </div>
        <Waveform />
        <dl className="hero-metrics">
          {metrics.map(m => (
            <div key={m.label} className="hero-metric"><dt>{m.label}</dt><dd>{m.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
