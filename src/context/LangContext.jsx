import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'

const LangContext = createContext()

// 表示中の言語は <html lang> が持つ。初期値は index.html の先頭スクリプトが決める。
const listeners = new Set()
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }
const getLang = () => document.documentElement.lang === 'en' ? 'en' : 'ja'

const toggle = () => {
  const next = getLang() === 'ja' ? 'en' : 'ja'
  document.documentElement.lang = next
  try { localStorage.setItem('lang', next) } catch { /* 保存できない環境では今回の表示だけ切り替える */ }
  listeners.forEach(fn => fn())
}

export function LangProvider({ children }) {
  const lang = useSyncExternalStore(subscribe, getLang, () => 'ja')

  // 英語表示への切り替えが済んだら本文を見せる（日本語が一瞬見えるのを防ぐ）
  useEffect(() => {
    if (lang === getLang()) document.documentElement.classList.remove('lang-pending')
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, toggle }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
