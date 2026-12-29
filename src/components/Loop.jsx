// Endless row that drifts on its own and can be dragged or flung.
import { useRef } from 'react'
import { still, useFrame } from '../lib/frame.js'
export default function Loop({ children, speed = 40, drag = true, className = '', label }) {
  const row = useRef(), s = useRef({ x: 0, v: 0, held: null, hover: false })
  useFrame((t, dt) => { if (still) return; const q = s.current, w = row.current.firstChild.offsetWidth; if (!w) return
    if (q.held === null) { q.v *= .94; q.x += q.v * dt - (q.hover ? 0 : speed * dt) } q.x = ((q.x % w) - w) % w; row.current.style.transform = `translate3d(${q.x}px,0,0)` })
  const on = drag && !still ? { 'data-cursor': 'Drag', onPointerDown: e => { s.current.held = e.clientX; s.current.v = 0; e.currentTarget.setPointerCapture(e.pointerId) },
    onPointerMove: e => { const q = s.current; if (q.held === null) return; const d = e.clientX - q.held; q.held = e.clientX; q.x += d; q.v = q.v * .6 + d * 60 * .4 }, onPointerUp: () => s.current.held = null, onPointerCancel: () => s.current.held = null } : {}
  return <div className={`loop ${still ? 'static' : ''} ${className}`} {...on} onPointerEnter={() => s.current.hover = true} onPointerLeave={() => s.current.hover = false}>
    <div className="row-track" ref={row}><ul aria-label={label}>{children}</ul>{!still && [1, 2].map(i => <ul key={i} aria-hidden="true">{children}</ul>)}</div></div>
}
