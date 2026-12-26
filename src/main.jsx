import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>

// 公開版は本文入りのHTMLを引き継ぎ、開発時（空のHTML）は通常どおり描画する
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
