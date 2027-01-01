/* What the parts of the Products page share. */

import type { ShopCatalogue, ShopProduct } from '@/types/content'

export const escapeText = (t: unknown): string =>
  String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/** visitors who want less movement */
export const calm = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches

/** says something to screen readers */
export const tell = (text: string): void => {
  document.getElementById('told')!.textContent = text
}
export const productPicture = (p: ShopProduct, finish: string, size: 'small' | 'card' | 'large'): string =>
  `assets/images/products/${size}/${p.picture}-${finish}.webp`

export interface Cards {
  /** the finish that is shown on each card, by product */
  pick: Record<string, string>
  /** shows the chosen finish on the card */
  show(p: ShopProduct): void
  element(p: ShopProduct | string): HTMLElement
  /** the card says whether the product is on the quotation list */
  mark(p: ShopProduct): void
}
export type { ShopCatalogue, ShopProduct }
