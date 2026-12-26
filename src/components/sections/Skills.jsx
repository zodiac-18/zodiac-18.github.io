import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './Skills.css'

export default function Skills() {
  const { lang } = useLang()
  const t = content[lang].skills
  return (
    <section id="skills" className="section">
      <div className="container">
        <ScrollReveal><h2 className="section-title">{t.title}</h2></ScrollReveal>
        <div className="skills-grid">
          <ScrollReveal delay={60}>
            <div className="skill-block">
              <h3 className="block-label">{t.researchLabel}</h3>
              <ul className="expertise-list">
                {t.research.map(r => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div className="skill-block">
              <h3 className="block-label">{t.langLabel}</h3>
              <ul className="lang-list">
                {t.langs.map(l => (
                  <li key={l.name}>
                    <span className="lang-name"><i className={l.icon} aria-hidden="true" /> {l.name}</span>
                    <span className="lang-note">{l.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
