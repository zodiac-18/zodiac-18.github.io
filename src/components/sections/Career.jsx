import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './Career.css'

export default function Career() {
  const { lang } = useLang()
  const t = content[lang].career
  const items = [...t.items].reverse() // 新しい順（現職が先頭）
  return (
    <section id="career" className="section">
      <div className="container">
        <ScrollReveal><h2 className="section-title">{t.title}</h2></ScrollReveal>
        <div className="timeline">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="timeline-item">
                <div className="timeline-date">{item.period}</div>
                <div>
                  <h3 className="timeline-title">{item.place}
                    {item.current && <span className="timeline-now">now</span>}
                  </h3>
                  <p className="timeline-subtitle">{item.role}</p>
                  {item.desc && <p className="timeline-desc">{item.desc}</p>}
                  {item.tags && (
                    <ul className="timeline-tags" aria-label="Tags">
                      {item.tags.map((tag) => <li key={tag}>#{tag}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
