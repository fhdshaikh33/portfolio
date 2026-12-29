import { useEffect, useRef } from 'react'
import { goTo, pinned, still, useFrame } from '../lib/frame.js'
import { projects } from '../data.js'
export function Cover({ p }) {
  return <div className="cover" style={{ background: p.bg, color: p.fg }}><b aria-hidden="true" style={{ fontSize: Math.min(10.5, 112 / p.name.length) + 'cqw' }}>{p.name}</b><div className="laptop"><div className="screen">{p.img ? <img src={p.img} alt={`${p.name} home page`} width="1280" height="800" loading="lazy" draggable="false" /> :
    <div className="mock" aria-hidden="true"><aside><i /><i /><i className="on" /><i /><i /></aside><div><p className="you">Which deals have gone quiet?</p><p>Three deals, no contact in two weeks.</p><p className="you">Export them to Excel</p><p className="file">deals.xlsx</p></div><section><h6>Kill switches</h6>{['LLM', 'Voice', 'Email', 'MCP'].map((n, i) => <label key={n}>{n}<i className={i === 1 ? 'off' : ''} /></label>)}</section></div>}</div></div></div>
}
export default function Gallery({ onOpen }) {
  const sec = useRef(), pin = useRef(), track = useRef(), far = useRef(0)
  useEffect(() => { if (still) return; const f = () => { far.current = Math.max(0, track.current.scrollWidth - innerWidth); sec.current.style.height = far.current + innerHeight + 'px' }; const ro = new ResizeObserver(f); ro.observe(track.current); addEventListener('resize', f); f(); return () => { ro.disconnect(); removeEventListener('resize', f) } }, [])
  useFrame(() => { if (still) return; pin.current.scrollLeft = 0; track.current.style.transform = `translate3d(${-pinned(sec.current) * far.current}px,0,0)` })
  const focus = e => { if (still || !e.currentTarget.matches(':focus-visible')) return; const li = e.currentTarget.parentElement; goTo(sec.current.offsetTop + Math.min(far.current, Math.max(0, li.offsetLeft - innerWidth * .2))) }
  return <><section id="work" className="work-head wrap split" data-tone="light"><h2>Work I have shipped.</h2><p>Open a project to read what I did. Two of them have a small version you can play with.</p></section>
    <section className={'gallery' + (still ? ' static' : '')} ref={sec} data-tone="light"><div className="pin" ref={pin}><ul ref={track}>{projects.map(p => <li key={p.id}><button onClick={() => onOpen(p)} onFocus={focus} data-cursor={p.demo ? 'Play' : 'View'} aria-haspopup="dialog"><Cover p={p} /><h3>{p.name}</h3><p><span>{p.kind}</span><span>{p.place}</span></p></button></li>)}</ul></div></section></>
}
