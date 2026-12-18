// Writes the homepage as static HTML so it paints before JavaScript loads.
// dist/index.html → pre-rendered homepage; dist/app.html → empty shell for every other route.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssrEntry = path.resolve('dist-ssr/entry-server.js')
const { render } = await import(pathToFileURL(ssrEntry).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
fs.writeFileSync(path.join(dist, 'app.html'), template)

const html = render('/')
fs.writeFileSync(path.join(dist, 'index.html'), template.replace('<div id="root"></div>', `<div id="root">${html}</div>`))
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log(`prerendered / (${(html.length / 1024).toFixed(0)} KB of HTML)`)
