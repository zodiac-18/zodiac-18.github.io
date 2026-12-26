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

// 論文・発表ごとのリンク。content.js の pubs に link / demo / code / data を書いた分だけボタンが出る。
const LINKS = [
  { key: 'link', icon: 'fas fa-file-lines' },
  { key: 'demo', icon: 'fas fa-volume-high' },
  { key: 'code', icon: 'fab fa-github' },
  { key: 'data', icon: 'fas fa-database' },
]

// 論文(type:'paper')と発表(type:'presentation')をタグ＋フィルタで自然に分ける。
// 新しい実績は content.js の pubs に1件足すだけで、新しい順に自動で並ぶ。
export default function Works() {
  const { lang } = useLang()
  const t = content[lang].works
  const [filter, setFilter] = useState('all')
  const pubs = [...t.pubs]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter(p => filter === 'all' || p.type === filter)

  return (
    <section id="works" className="section section-alt">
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

        <ScrollReveal delay={120}>
          <ul className="pub-list">
            {pubs.map((pub, i) => (
              <li key={i} className="pub-item">
                <p className="pub-meta">
                  <span className="type-tag">{t.typeLabels[pub.type]}</span>
                  <span className="venue-tag">{pub.tag}</span>
                  {pub.badge && <span className="pub-badge-tag"><i className="fas fa-trophy" aria-hidden="true" /> {pub.badge}</span>}
                </p>
                <p className="pub-line">
                  <span className="pub-authors">{highlightSelf(pub.authors, pub.selfName)}, </span>
                  <span className="pub-title">{pub.title} </span>
                  <span className="pub-venue">{pub.venue}</span>
                </p>
                <div className="pub-links">
                  {LINKS.filter(l => pub[l.key]).map(l => (
                    <a key={l.key} className="pub-link" href={pub[l.key]} target="_blank" rel="noopener noreferrer">
                      <i className={l.icon} aria-hidden="true" /> {t.linkLabels[l.key === 'link' ? pub.type : l.key]}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  )
}
