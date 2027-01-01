/* Loads the files of the material models. */

import { unpack } from '@/engine/core/assets'
import { assetUrl } from '@/lib/asset-url'

export const benchFile = async (name: string): Promise<ArrayBuffer> => {
  const r = await fetch(assetUrl(`assets/models/bench/${name}`))
  if (!r.ok) throw new Error(`${name} ${r.status}`)
  const data = await r.arrayBuffer()
  return name.endsWith('.gz') ? unpack(data) : data
}
