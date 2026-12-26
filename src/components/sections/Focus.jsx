import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './Focus.css'

// Focus: 「できること」の自己申告ではなく、やってきた事実＋裏付けへの目次。
// 各項目から該当セクション（Works / Career / Certifications）へリンクする。
export default function Focus() {
  const { lang } = useLang()
  const t = content[lang].focus
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section id="focus" className="section">
      <div className="container">
        <ScrollReveal><h2 className="section-title">{t.title}</h2></ScrollReveal>
        <div className="focus-grid">
          {t.items.map((item, i) => (
            <ScrollReveal key={item.heading} delay={i * 100}>
              <article className="focus-item">
                <h3>{item.heading}</h3>
                <p className="focus-lead">{item.lead}</p>
                {item.points?.length > 0 && (
                  <ul className="focus-points">
                    {item.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                )}
                <a
                  className="focus-link"
                  href={`#${item.linkId}`}
                  onClick={e => { e.preventDefault(); scrollTo(item.linkId) }}
                >
                  {item.linkLabel} <span aria-hidden="true">→</span>
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={180}>
          <p className="focus-lang">{t.langLine}</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
