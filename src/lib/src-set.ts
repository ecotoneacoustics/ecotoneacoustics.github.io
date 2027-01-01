import { publicUrl } from '@/lib/asset-url'

/** the sizes of one picture: { 760: 'assets/images/a-s.webp', 1280: 'assets/images/a.webp' } */
export const srcSet = (files: Record<number, string>): string =>
  Object.entries(files)
    .map(([width, file]) => `${publicUrl(file)} ${width}w`)
    .join(', ')
