/* A short name for the content of a folder. It changes as soon as one of its files does. */

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** @param {string} folder */
export function fingerprint(folder) {
  const hash = createHash('sha1')
  const files = readdirSync(folder, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
  for (const file of files.map((f) => join(f.parentPath, f.name)).sort()) hash.update(file).update(readFileSync(file))
  return hash.digest('hex').slice(0, 10)
}
