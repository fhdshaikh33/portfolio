// One animation loop for the whole page, plus smooth scrolling.
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
export const still = matchMedia('(prefers-reduced-motion:reduce)').matches
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v) }
export const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647
export const isNight = () => document.documentElement.dataset.theme === 'dark'

const subs = new Set()
export const lenis = still ? null : new Lenis({ lerp: .11 })
let last = 0
const loop = t => { const dt = Math.min(.04, (t - last) / 1000); last = t; lenis?.raf(t); subs.forEach(f => f(t, dt)); requestAnimationFrame(loop) }
requestAnimationFrame(loop)

export function useFrame(fn) {
  const ref = useRef(fn); ref.current = fn
  useEffect(() => { const f = (t, dt) => ref.current(t, dt); subs.add(f); return () => subs.delete(f) }, [])
}
// 0 when the section's top meets the top of the screen, 1 when its bottom meets the bottom.
export const pinned = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)) }
export const goTo = target => {
  if (lenis) lenis.scrollTo(target, { duration: 1.6, force: true })
  else (typeof target === 'number' ? scrollTo(0, target) : document.querySelector(target)?.scrollIntoView())
}
