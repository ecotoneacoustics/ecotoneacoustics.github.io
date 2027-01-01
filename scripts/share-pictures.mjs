/* Makes the pictures that a shared link shows (WhatsApp, LinkedIn, Facebook ...): 1200 by 630, one for each project and service.
   Run it after a project or a service was added: npm run pictures */

import { mkdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'

const IMAGES = new URL('../public/assets/images/', import.meta.url)
const SIZE = { width: 1200, height: 630 }
const data = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}.json`, import.meta.url), 'utf8'))

/** cuts a picture to size around the point that matters, in percent: "50% 40%" */
async function cut(from, to, focus = '50% 50%') {
  const picture = sharp(new URL(from, IMAGES).pathname)
  const { width, height } = await picture.metadata()
  const scale = Math.max(SIZE.width / width, SIZE.height / height)
  const [x, y] = focus.split(' ').map((v) => parseFloat(v) / 100)
  const [w, h] = [Math.ceil(width * scale), Math.ceil(height * scale)]
  await picture
    .resize(w, h)
    .extract({ left: Math.round((w - SIZE.width) * x), top: Math.round((h - SIZE.height) * y), ...SIZE })
    .jpeg({ quality: 84, progressive: true })
    .toFile(new URL(`share/${to}.jpg`, IMAGES).pathname)
}

await mkdir(new URL('share/', IMAGES), { recursive: true })
const [{ projects }, services, { focus }] = await Promise.all(['projects', 'services', 'photos'].map(data))
await Promise.all([
  cut('stills/hall.webp', 'khushnuma'),
  cut('vr/cut-1.webp', 'vr'),
  ...projects.map(({ slug, photos: [{ n }] }) => cut(`projects/${n}.webp`, `project-${slug}`, focus[n])),
  ...services.map(({ id, scene }) => cut(`services/scene/${scene ?? id}.webp`, `service-${id}`)),
])
console.log(`${projects.length + services.length + 2} pictures in public/assets/images/share`)
