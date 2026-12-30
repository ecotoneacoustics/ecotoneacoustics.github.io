/* Prints the product brochures into assets/brochures/ID.pdf, from content/products.json and the same pages that the website shows (js/brochure.js, css/brochure.css).
   Only needed after a change to a product. It takes Node with puppeteer-core and Google Chrome:
     python3 tools/make-pages.py && node tools/brochures.mjs [ID ID ...]            CHROME=/path/to/chrome when it is not found */
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'
const puppeteer = (await import(process.env.PUPPETEER || 'puppeteer-core')).default, root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), only = process.argv.slice(2), KIND = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', webp: 'image/webp', woff2: 'font/woff2', png: 'image/png' }
const server = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(root)) { r.writeHead(403).end(); return } if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { r.writeHead(404).end(); return } r.writeHead(200, { 'content-type': KIND[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) }).listen(0)
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] }), out = path.join(root, 'assets/brochures'); fs.mkdirSync(out, { recursive: true })
const page = await browser.newPage(); await page.goto(`http://localhost:${server.address().port}/products/`, { waitUntil: 'load' }); const range = await page.evaluate(() => JSON.parse(document.querySelector('#range').textContent))
await page.evaluate(() => { document.querySelectorAll('script').forEach(s => s.remove()); document.documentElement.className = 'printing'; document.body.style.cssText = 'margin:0;background:none' }); let sum = 0
for (const p of range.products.filter(p => !only.length || only.includes(p.id))) {
  await page.evaluate(async (p, range) => {
    const f = p.finishes.find(f => f.id === p.first) || p.finishes[0]; document.title = `${p.name} | Khushnuma Enterprise`; document.body.innerHTML = Brochure.pages(p, f, range).join('')
    // photographs go in as JPEG, otherwise the PDF would be ten times as large
    const jpeg = async (src, w) => { const i = new Image(); i.src = src; await i.decode(); const c = Object.assign(document.createElement('canvas'), { width: Math.min(w, i.naturalWidth), height: Math.round(Math.min(w, i.naturalWidth) * i.naturalHeight / i.naturalWidth) }); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .84) }
    for (const i of document.querySelectorAll('.leaf img')) if (/\.webp/.test(i.src)) { i.src = await jpeg(i.src, i.closest('.lf-range') ? 620 : 1120); await i.decode() }
    for (const i of document.querySelectorAll('.leaf image')) i.setAttribute('href', await jpeg(i.getAttribute('href'), 620)); await document.fonts.ready
  }, p, range)
  const file = path.join(out, `${p.id}.pdf`); await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, tagged: true }); sum += fs.statSync(file).size; console.log(p.id, Math.round(fs.statSync(file).size / 1024) + ' KB')
}
console.log('together', (sum / 1048576).toFixed(1), 'MB'); await browser.close(); process.exit(0)
