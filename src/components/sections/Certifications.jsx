import { useState } from 'react'
import { useLang } from '../../context/LangContext'
import { content } from '../../data/content'
import ScrollReveal from '../ScrollReveal'
import './Certifications.css'

// 資格は独立ブロック。年でグルーピングしたエディトリアルな一覧で、
// 装飾は細い罫線とタイポグラフィの階層だけ。全件最初から表示し、
// 件数が上限(12)を超えたら折りたたみが自動で出る。
// 新しい資格は content.js の certs に1行足すだけ（issuer/category/date）。
const VISIBLE_LIMIT = 12
const yearOf = c => (c.date.match(/\d{4}/) || [''])[0]
// 年月だけを取り出す（"2026.12" → "12" / "Dec 2026" → "Dec"）
const monthOf = c => c.date.replace(yearOf(c), '').replace(/[.\s]/g, '')
const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 }
const sortKey = c => Number(yearOf(c)) * 100 + (MONTHS[monthOf(c)] || Number(monthOf(c)) || 0)

export default function Certifications() {
  const { lang } = useLang()
  const t = content[lang].certifications
  const [open, setOpen] = useState(false)
  const certs = [...t.certs].sort((a, b) => sortKey(b) - sortKey(a))
  const visible = open ? certs : certs.slice(0, VISIBLE_LIMIT)

  const groups = []
  visible.forEach(c => {
    const y = yearOf(c)
    const last = groups[groups.length - 1]
    if (last && last.year === y) last.items.push(c)
    else groups.push({ year: y, items: [c] })
  })

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <ScrollReveal>
          <div className="cert-head">
            <h2 className="section-title">{t.title}</h2>
            <p className="cert-count">{certs.length} {t.summaryLabel}</p>
          </div>
        </ScrollReveal>
        <div className="cert-years-list">
            {groups.map((g, gi) => (
              <ScrollReveal key={g.year} delay={gi * 90}>
              <div className="cert-year-group">
                <div className="cert-year-label" aria-hidden="true">{g.year}</div>
                <ul className="cert-list">
                  {g.items.map((c, ci) => (
                    <li key={c.name} className="cert-row" style={{ '--row-delay': `${ci * 70}ms` }}>
                      <div className="cert-main">
                        <h3>{c.name}</h3>
                        <p className="cert-meta">{c.issuer}{c.category && ` · ${c.category}`}</p>
                      </div>
                      <div className="cert-when">
                        {c.score && <span className="cert-score">{c.score}</span>}
                        <span className="cert-month">{monthOf(c)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              </ScrollReveal>
            ))}
        </div>
          {certs.length > VISIBLE_LIMIT && (
            <button className="expand-btn" onClick={() => setOpen(o => !o)} aria-expanded={open}>
              {open ? t.closeLabel : `${t.moreLabel}（${certs.length - VISIBLE_LIMIT}）`}
              <i className={`fas fa-chevron-${open ? 'up' : 'down'}`} aria-hidden="true" />
            </button>
          )}
      </div>
    </section>
  )
}
