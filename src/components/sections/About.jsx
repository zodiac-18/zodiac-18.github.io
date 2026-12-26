import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './About.css'

export default function About() {
  const { lang } = useLang()
  const t = content[lang].about
  return (
    <section id="about" className="section section-alt">
      <div className="container narrow">
        <ScrollReveal><h2 className="section-title">{t.title}</h2></ScrollReveal>
        <ScrollReveal delay={120}>
          <p className="about-intro">{t.intro}</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
