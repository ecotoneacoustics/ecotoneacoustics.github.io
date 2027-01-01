/* A look as a web address, for the button Share: the room, its materials and its size. */

import type { Choice, RoomGoods } from '@/features/vr/goods'

export function lookAddress(room, pick: Record<string, Choice>): string {
  const q = Object.entries(pick)
    .map(([k, c]) => [k, c.p, c.f, ...(c.size && c.size !== 1 ? [c.size] : [])].join('.'))
    .join('~')
  const size = room.spec.size ? '&size=' + room.spec.size.map((v) => +v.toFixed(2)).join('x') : ''
  return `${location.origin}${location.pathname}?room=${room.name}&look=${q}${size}`
}

/** reads it again. What is not offered any more is left out */
export function lookFrom(C: RoomGoods, spec, s: string | null): Record<string, Choice> {
  const out: Record<string, Choice> = {}
  for (const part of (s || '').split('~')) {
    const [id, p, f, a, b] = part.split('.'),
      g = spec.groups.find((q) => q.id === id)
    if (
      !g ||
      !C.goods[p] ||
      !C.kindsOf(g).some((k) => k.products.includes(p)) ||
      !C.goods[p].finishes.some((q) => q.id === f)
    )
      continue
    out[id] = { p, f, size: Math.min(3, Math.max(0.6, +(b ? `${a}.${b}` : a) || 1)) }
  }
  return out
}
