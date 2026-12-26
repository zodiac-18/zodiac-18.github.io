import { createContext, useContext, useSyncExternalStore } from 'react'

const ThemeContext = createContext()

// 表示中のテーマは <html data-theme> が持つ。初期値は index.html の先頭スクリプトが決める。
const listeners = new Set()
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }
const getTheme = () => document.documentElement.dataset.theme || 'light'

const toggle = () => {
  const next = getTheme() === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = next
  try { localStorage.setItem('theme', next) } catch { /* 保存できない環境では今回の表示だけ切り替える */ }
  listeners.forEach(fn => fn())
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'light')

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
