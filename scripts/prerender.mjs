// ビルド後の dist/index.html に、日本語版の本文を最初から書き込む。
// JavaScriptを実行しない検索・リンクプレビュー・閲覧環境でも本文が読めるようにするため。
import { readFile, rm, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const page = new URL('dist/index.html', root)
const ssrDir = new URL('dist-ssr/', root)
const EMPTY = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', ssrDir))
const html = await readFile(page, 'utf8')
if (!html.includes(EMPTY)) throw new Error('dist/index.html に空の #root が見つかりません')

await writeFile(page, html.replace(EMPTY, () => `<div id="root">${render()}</div>`))
await rm(ssrDir, { recursive: true })
