'use client'

import { useEffect, useLayoutEffect, type DependencyList } from 'react'
import { openScope, type Scope } from '@/lib/scope'

const useEarly = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Runs `start` when the component is on the page, and ends everything it began when the component leaves or `deps` change.
    It runs before the browser paints, so nothing is seen in a wrong state for a moment. */
export function useScope(start: (scope: Scope) => void, deps: DependencyList = []): void {
  useEarly(() => {
    const scope = openScope(start)
    return () => scope.dispose()
    // the caller decides with `deps` when to start anew
  }, deps)
}
