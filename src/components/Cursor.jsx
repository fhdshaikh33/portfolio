// A dot that follows the mouse and grows into a label over [data-cursor] elements.
import { useEffect, useRef } from 'react'
import { still, useFrame } from '../lib/frame.js'
export default function Cursor() {
  const el = useRef(), p = useRef({ x: -99, y: -99, tx: -99, ty: -99 })
  useEffect(() => { const f = e => { p.current.tx = e.clientX; p.current.ty = e.clientY; if (e.pointerType === 'touch') p.current.ty = -99 }; addEventListener('pointermove', f); return () => removeEventListener('pointermove', f) }, [])
  useFrame(() => { const q = p.current; if (!el.current) return; q.x += (q.tx - q.x) * .22; q.y += (q.ty - q.y) * .22; el.current.style.transform = `translate(${q.x}px,${q.y}px)`
    const label = document.elementFromPoint(q.tx, q.ty)?.closest('[data-cursor]')?.dataset.cursor || ''; if (el.current.dataset.label !== label) { el.current.dataset.label = label; if (label) el.current.firstChild.textContent = label } })
  return still || !matchMedia('(hover:hover) and (pointer:fine)').matches ? null : <div className="cursor" ref={el} data-label="" aria-hidden="true"><span /></div>
}
