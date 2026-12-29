// Wraps a three.js scene in a React component: sizing, visibility, cleanup.
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { clamp, useFrame, still } from '../lib/frame.js'
export function Stage({ setup, className }) {
  const box = useRef(), live = useRef(null)
  useEffect(() => {
    const el = box.current; let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch { return }
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 200), mouse = { x: 0, y: 0, on: false }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); el.append(renderer.domElement)
    const s = live.current = { el, renderer, scene, camera, mouse, w: 1, h: 1, seen: false, drawn: '', slow: 0, ratio: Math.min(devicePixelRatio, 1.75) }
    s.update = setup(s)
    const size = () => { s.w = el.clientWidth || 1; s.h = el.clientHeight || 1; renderer.setSize(s.w, s.h, false); camera.aspect = s.w / s.h; camera.updateProjectionMatrix(); s.drawn = '' }
    const ro = new ResizeObserver(size); ro.observe(el); size()
    const io = new IntersectionObserver(([e]) => { s.seen = e.isIntersecting }, { rootMargin: '100px' }); io.observe(el)
    const move = e => { const r = el.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width * 2 - 1; mouse.y = 1 - (e.clientY - r.top) / r.height * 2; mouse.on = Math.abs(mouse.y) <= 1 }
    addEventListener('pointermove', move); addEventListener('pointerdown', move)
    return () => {
      ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerdown', move); live.current = null
      scene.traverse(o => { o.geometry?.dispose(); [o.material].flat().forEach(m => m?.dispose()) })
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove()
    }
  }, [setup])
  useFrame((t, dt) => {
    const s = live.current; if (!s?.seen) return
    if (still) { const key = document.documentElement.dataset.theme + s.w; if (s.drawn === key) return; s.drawn = key }
    // Slow machine: trade a little sharpness for smooth motion
    if (!still) { s.slow = clamp(s.slow + (dt > .024 ? 1 : -1), 0, 30); if (s.slow === 30 && s.ratio > .7) { s.ratio = Math.max(.7, s.ratio * .8); s.renderer.setPixelRatio(s.ratio); s.slow = 0 } }
    s.update(still ? 0 : t / 1000, still ? 1 : dt); s.renderer.render(s.scene, s.camera)
  })
  return <div ref={box} className={'stage ' + (className || '')} aria-hidden="true" />
}
