import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './Works.css'

function highlightSelf(text, selfName) {
  if (!text.includes(selfName)) return <>{text}</>
  const parts = text.split(selfName)
  return <>{parts.map((part, i) => (
    <span key={i}>{part}{i < parts.length - 1 && <strong className="self-name">{selfName}</strong>}</span>
  ))}</>
}

// 論文(type:'paper')と発表(type:'presentation')をタグ＋フィルタで自然に分ける。
// 新しい実績は content.js の pubs に1件足すだけで、新しい順に自動で並ぶ。
export default function Works() {
  const { lang } = useLang()
  const t = content[lang].works
  const [filter, setFilter] = useState('all')
  const pubs = [...t.pubs].sort((a, b) => b.date.localeCompare(a.date))
  const featured = pubs.find(p => p.featured)
  const rest = pubs.filter(p => p !== featured && (filter === 'all' || p.type === filter))
  const showFeatured = filter === 'all' || featured?.type === filter

  return (
    <section id="works" className="section">
      <div className="container">
        <ScrollReveal><h2 className="section-title">{t.title}</h2></ScrollReveal>

        <ScrollReveal delay={60}>
          <div className="awards-row">
            {t.awards.map((award, i) => (
              <div key={i} className={`award${award.highlight ? ' award-highlight' : ''}`}>
                <i className={award.highlight ? 'fas fa-trophy' : 'fas fa-medal'} aria-hidden="true" />
                <div><h3>{award.title}</h3><p>{award.year}</p></div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="filter-row" role="group" aria-label={t.pubsLabel}>
            {['all', 'paper', 'presentation'].map(f => (
              <button key={f} className={`filter-chip${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)} aria-pressed={filter === f}>
                {t.typeLabels[f]}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {showFeatured && featured && (
          <ScrollReveal delay={100}>
            <article className="featured-pub">
              <p className="pub-meta">
                <span className="type-tag">{t.typeLabels[featured.type]}</span>
                <span className="venue-tag">{featured.tag}</span>
                <span>{t.featuredLabel}</span>
              </p>
              <h3 className="featured-pub-title">{featured.title.replace(/^"|",?$/g, '')}</h3>
              <p className="pub-authors">{highlightSelf(featured.authors, featured.selfName)}</p>
              <p className="pub-venue">{featured.venue}</p>
              {featured.badge && <p className="pub-badge">{featured.badge}</p>}
              {featured.link && <a className="text-link" href={featured.link} target="_blank" rel="noopener noreferrer">Link <i className="fas fa-arrow-up-right-from-square" aria-hidden="true" /></a>}            </article>
          </ScrollReveal>
        )}

        <ScrollReveal delay={120}>
          <ul className="pub-list">
            {rest.map((pub, i) => (
              <li key={i} className="pub-item">
                <p className="pub-meta">
                  <span className="type-tag">{t.typeLabels[pub.type]}</span>
                  <span className="venue-tag">{pub.tag}</span>
                </p>
                <p className="pub-line">
                  <span className="pub-authors">{highlightSelf(pub.authors, pub.selfName)}, </span>
                  <span className="pub-title">{pub.title} </span>
                  <span className="pub-venue">{pub.venue}</span>
                  {pub.badge && <span className="pub-badge-inline">{pub.badge}</span>}
                  {pub.link && <> <a className="text-link" href={pub.link} target="_blank" rel="noopener noreferrer">[Link]</a></>}
                </p>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  )
}
