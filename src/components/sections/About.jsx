import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './About.css'

export default function About() {
  const { lang } = useLang()
  const t = content[lang].about
  return (
    <section id="about" className="section">
      <div className="container narrow">
        <ScrollReveal><h2 className="section-title">{t.title}</h2></ScrollReveal>
        <ScrollReveal delay={60}>
          <p className="about-intro">{t.intro}</p>
          <dl className="about-facts">
            {t.items.map(item => (
              <div key={item.label} className="about-fact">
                <dt>{item.label}</dt>
                <dd>{item.link
                  ? <a className="text-link" href={item.link} target="_blank" rel="noopener noreferrer">{item.value}</a>
                  : item.value}</dd>
              </div>
            ))}
            <div className="about-fact">
              <dt>{t.hobbiesLabel}</dt>
              <dd>{t.hobbies.map(h => h.label).join(' / ')}</dd>
            </div>
          </dl>
        </ScrollReveal>
      </div>
    </section>
  )
}
