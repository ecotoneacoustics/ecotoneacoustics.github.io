/* Where a file of the public folder is. The version is a fingerprint of all these files, made by next.config.ts,
   so browsers may keep them for a year and still get the new ones after a change. */

export const ASSET_VERSION = process.env.NEXT_PUBLIC_ASSET_VERSION || 'dev'
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** a file the scripts ask for: models, textures, light */
export const assetUrl = (path: string): string => `${BASE_PATH}/${path}?v=${ASSET_VERSION}`

/** a picture or a document that stands in the page */
export const publicUrl = (path: string): string => `${BASE_PATH}/${path}`
