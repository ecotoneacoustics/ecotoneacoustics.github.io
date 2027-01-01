/* Netlify reads its rules from public/_headers and public/_redirects. With `next start` the same files are used, so the rules stand in one place only. */

import { readFileSync } from 'node:fs'

/** @param {string} file */
const lines = (file) =>
  readFileSync(file, 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#'))

/** @param {string} path */
const pattern = (path) => path.replace('/*', '/:path*')

/** @param {string} file */
export function readHeaders(file) {
  /** @type {{ source: string, headers: { key: string, value: string }[] }[]} */
  const rules = []
  for (const line of lines(file)) {
    if (!line.startsWith(' ')) {
      rules.push({ source: pattern(line.trim()), headers: [] })
      continue
    }
    const at = line.indexOf(':')
    rules.at(-1)?.headers.push({ key: line.slice(0, at).trim(), value: line.slice(at + 1).trim() })
  }
  // Next.js sets its own rules for the files it has made
  return rules.filter((r) => !r.source.startsWith('/_next'))
}
/** @param {string} file */
export function readRedirects(file) {
  return lines(file).map((line) => {
    const [from, destination, status] = line.trim().split(/\s+/)
    return { source: pattern(from), destination, statusCode: Number(status) }
  })
}
