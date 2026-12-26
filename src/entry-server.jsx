import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// ビルド時に本文をHTMLへ書き出すための入口（scripts/prerender.mjs から呼ばれる）
export const render = () => renderToString(<App />)
