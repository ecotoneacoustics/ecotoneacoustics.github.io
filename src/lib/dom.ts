/* Short forms for the document. Use them only in client code. */

/** the first element that fits. The caller knows that it is there, or asks */
export const $ = <T = any>(s: string, box: ParentNode = document): T => box.querySelector(s) as T
export const $$ = <T = any>(s: string, box: ParentNode = document): T[] => [...box.querySelectorAll(s)] as T[]

/** the cubic curve of all scrolling that the page does by itself */
export const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
