/* One lifetime. Everything a page or a component starts (listeners, observers, timers, GSAP, smooth scrolling, 3D) is handed to its scope,
   and ends together with it. So nothing keeps running after a page is left, and nothing is started twice. */

import { gsap } from '@/lib/gsap'
import { watchSize } from '@/engine/core/device'

type Target = Pick<EventTarget, 'addEventListener' | 'removeEventListener'>
type Listener = (e: any) => unknown

export class Scope {
  alive = true
  private ends: (() => void)[] = []
  private stop = new AbortController()
  /** what GSAP makes inside run() belongs to this lifetime: tweens, scroll triggers and split texts are taken back at its end */
  private made = gsap.context(() => {})

  get signal(): AbortSignal {
    return this.stop.signal
  }
  run<T>(f: () => T): T {
    let r: T
    this.made.add(() => {
      r = f()
    })
    return r!
  }
  /** f runs when this lifetime is over, the latest first */
  end(f: () => void): void {
    if (this.alive) this.ends.push(f)
    else f()
  }
  on(target: Target, type: string, f: Listener, options: AddEventListenerOptions = {}): void {
    target.addEventListener(type, f, { ...options, signal: this.stop.signal })
  }
  /** f runs before every picture: seconds since the start, milliseconds since the last one */
  tick(f: (time: number, ms: number) => void): void {
    gsap.ticker.add(f)
    this.end(() => gsap.ticker.remove(f))
  }
  delay(f: () => void, ms = 0): number {
    return window.setTimeout(() => this.alive && f(), ms)
  }
  /** each of these starts in a task of its own, one after the other, so that the browser can answer the visitor in between */
  soon(...parts: ((scope: Scope) => void)[]): void {
    for (const part of parts) this.delay(() => this.run(() => part(this)))
  }
  frame(f: (time: number) => void): number {
    return requestAnimationFrame((t) => this.alive && f(t))
  }
  /** when the browser has nothing else to do, at the latest after so many milliseconds */
  idle(f: () => void, timeout = 2000, otherwise = 50): void {
    if ('requestIdleCallback' in window) requestIdleCallback(() => this.alive && f(), { timeout })
    else this.delay(f, otherwise)
  }
  /** for `await`. What waits here simply stops when the lifetime is over: it is never answered */
  wait = (ms: number): Promise<void> => new Promise((ok) => this.delay(ok, ms))
  /** the same for any other promise, and for a tween */
  hold = <T>(p: PromiseLike<T> | T): Promise<T> =>
    new Promise((ok, no) =>
      Promise.resolve(p).then(
        (v) => this.alive && ok(v),
        (e) => this.alive && no(e),
      ),
    )
  after<T>(p: PromiseLike<T>, f: (v: T) => void): void {
    void this.hold(p).then((v) => this.run(() => f(v)))
  }
  /** an observer, or anything else that has to be disconnected */
  watch<T extends { disconnect(): void }>(o: T): T {
    this.end(() => o.disconnect())
    return o
  }
  /** f runs when the size of a box changes */
  size(el: HTMLElement, f: () => void): void {
    this.end(watchSize(el, f))
  }
  /** calls f once for each element, when it reaches the screen */
  once(els: Element[], f: (el: any) => void, edge = '-12%'): void {
    const o: IntersectionObserver = this.watch(
      new IntersectionObserver(
        (list) => {
          for (const e of list)
            if (e.isIntersecting) {
              o.unobserve(e.target)
              f(e.target)
            }
        },
        { rootMargin: `0px 0px ${edge} 0px` },
      ),
    )
    els.forEach((e) => o.observe(e))
  }
  /** an element that only exists while this lifetime lasts */
  put<T extends Element>(el: T, into: Element = document.body): T {
    into.append(el)
    this.end(() => el.remove())
    return el
  }
  dispose(): void {
    if (!this.alive) return
    this.alive = false
    this.stop.abort()
    for (const f of [...this.ends.reverse(), () => this.made.revert()]) {
      try {
        f()
      } catch (e) {
        console.error(e)
      }
    }
    this.ends = []
  }
}

/** starts a lifetime */
export function openScope(start: (scope: Scope) => void): Scope {
  const scope = new Scope()
  // a mistake in one script must never take the page away
  try {
    scope.run(() => start(scope))
  } catch (e) {
    console.error(e)
  }
  return scope
}
