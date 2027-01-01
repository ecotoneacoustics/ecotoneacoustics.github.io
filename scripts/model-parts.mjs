/* The names of the parts of every 3D model that turns on a page (public/assets/models/bench), for the numbered lists beside them.
   They are written into the HTML, so that the list is there before the model is. Run it after a model was changed: npm run parts */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { gunzipSync } from 'node:zlib'

const MODELS = new URL('../public/assets/models/bench/', import.meta.url)
const LISTS = new URL('../src/data/model-parts.json', import.meta.url)

const lists = {}
for (const file of (await readdir(MODELS)).filter((name) => name.endsWith('.bin.gz')).sort()) {
  const data = gunzipSync(await readFile(new URL(file, MODELS)))
  // the file begins with the length of its description, then the description itself as JSON
  const { parts } = JSON.parse(data.subarray(4, 4 + data.readUInt32LE(0)).toString('utf8'))
  lists[file.slice(0, -'.bin.gz'.length)] = parts.map(({ label, group }) => ({
    ...(label && { label }),
    ...(group && { group }),
  }))
}
await writeFile(LISTS, JSON.stringify(lists, null, 2) + '\n')
console.log(`${Object.keys(lists).length} models`)
