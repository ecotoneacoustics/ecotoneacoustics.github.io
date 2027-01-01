/* Loads the files of the 3D with one shared progress number.
   Files that end in .gz are packed, which makes the models half as large on every server, also on one that does not compress them. They are unpacked here. */

import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { assetUrl } from '@/lib/asset-url'

const sizes: Record<string, number> = {}
const got: Record<string, number> = {}
const early: Record<string, Promise<Response>> = {}
let listeners: ((p: number) => void)[] = []

const report = () => {
  let a = 0
  let b = 0
  for (const k in sizes) {
    a += Math.min(got[k] || 0, sizes[k])
    b += sizes[k]
  }
  for (const f of listeners) f(b ? a / b : 0)
}

/** asks for files before they are needed. The answer waits here until somebody takes it */
const ahead = (paths: string[]): void => {
  for (const path of paths) {
    const asked = fetch(assetUrl(path))
    asked.catch(() => {})
    early[path] = asked
  }
}

async function bytes(path: string, size?: number): Promise<ArrayBuffer> {
  if (size) {
    sizes[path] = size
    got[path] = 0
  }
  const ready = early[path]
  delete early[path]
  const r = await (ready || fetch(assetUrl(path)))
  if (!r.ok) throw new Error(`${path} ${r.status}`)
  if (!r.body || !size) {
    const b = await r.arrayBuffer()
    got[path] = sizes[path]
    report()
    return b
  }
  const reader = r.body.getReader()
  const parts: Uint8Array[] = []
  let n = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    parts.push(value)
    n += value.length
    got[path] = n
    report()
  }
  const out = new Uint8Array(n)
  let k = 0
  for (const p of parts) {
    out.set(p, k)
    k += p.length
  }
  got[path] = sizes[path]
  report()
  return out.buffer
}

/** opens a .gz file. A server may have opened it already: then the two bytes at its start are missing */
export async function unpack(data: ArrayBuffer): Promise<ArrayBuffer> {
  const head = new Uint8Array(data, 0, 2)
  if (head[0] !== 31 || head[1] !== 139) return data
  if (self.DecompressionStream)
    return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const { gunzipSync } = await import('fflate') // Safari before 16.4
  return gunzipSync(new Uint8Array(data)).slice().buffer as ArrayBuffer
}

const packed = async (path: string, size?: number): Promise<ArrayBuffer> => unpack(await bytes(path + '.gz', size))

const type = (p: string) => (p.endsWith('.webp') ? 'image/webp' : p.endsWith('.png') ? 'image/png' : 'image/jpeg')

async function bitmap(path: string, size?: number, flip = false): Promise<ImageBitmap> {
  const blob = new Blob([await bytes(path, size)], { type: type(path) })
  return createImageBitmap(blob, {
    colorSpaceConversion: 'none',
    premultiplyAlpha: 'none',
    imageOrientation: flip ? 'flipY' : 'from-image',
  })
}

let gltf: GLTFLoader | undefined
async function model(path: string, size?: number): Promise<GLTF> {
  const data = await packed(path, size)
  if (!gltf) {
    gltf = new GLTFLoader()
    gltf.setMeshoptDecoder(MeshoptDecoder)
  }
  const loader = gltf
  return new Promise((ok, no) => loader.parse(data, '', ok, no))
}

const scheduler = () => (self as typeof self & { scheduler?: { yield?: () => Promise<void> } }).scheduler

export const assets = {
  ahead,
  bytes,
  packed,
  bitmap,
  model,
  /** f gets the progress from 0 to 1. Gives back a function that ends it */
  onProgress: (f: (p: number) => void): (() => void) => {
    listeners.push(f)
    return () => {
      listeners = listeners.filter((g) => g !== f)
    }
  },
  json: async <T = any>(path: string, size?: number): Promise<T> =>
    JSON.parse(new TextDecoder().decode(await bytes(path, size))),
  /** lets the page answer clicks and scrolling between two heavy steps */
  breathe: (): Promise<void> => scheduler()?.yield?.() ?? new Promise((r) => setTimeout(r, 0)),
}
