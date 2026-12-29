import { useEffect, useRef, useState } from 'react'
import Loop from './Loop.jsx'
import { clamp, goTo, smooth, still, useFrame } from '../lib/frame.js'
import { email, links, resume, wins } from '../data.js'
export function Wins() { return <section className="wins" data-tone="light"><div className="wrap split"><h2>Exams and practice.</h2><p>Results from competitive programming and the entrance exams that led to Delhi University.</p></div><Loop speed={-36} label="Achievements">{wins.map(([n, t]) => <li className="win" key={n}><strong>{n}</strong><p>{t}</p></li>)}</Loop></section> }
const lines = ['LET’S', 'SHIP', 'SOMETHING']
export function Outro() {
  const box = useRef(), mouse = useRef({ x: -999, y: -999 }), [copied, setCopied] = useState('Copy email')
  useEffect(() => { // Fit every line to the same width
    const fit = () => { const w = box.current.clientWidth; for (const l of box.current.children) { l.style.fontSize = '100px'; l.style.fontSize = 100 * w / l.firstChild.offsetWidth + 'px' } }
    const ro = new ResizeObserver(fit); ro.observe(box.current); document.fonts?.ready.then(() => box.current && fit()); document.fonts?.load('900 100px Anybody').then(() => box.current && fit()); const m = e => mouse.current = { x: e.clientX, y: e.clientY }; addEventListener('pointermove', m); return () => { ro.disconnect(); removeEventListener('pointermove', m) } }, [])
  useFrame(() => { if (still) return; const r = box.current.getBoundingClientRect(); if (r.top > innerHeight * 1.2) return; const k = (innerHeight - r.top) / Math.min(r.height * 1.15, innerHeight * .95), q = mouse.current
    ;[...box.current.children].forEach((l, i) => { const cs = l.firstChild.children, lr = l.getBoundingClientRect(); for (let j = 0; j < cs.length; j++) { const up = smooth((k * 1.9 - (2 - i) * .3 - j / cs.length * .3) / .7), cx = lr.left + (j + .5) / cs.length * lr.width, d = Math.hypot(q.x - cx, q.y - (lr.top + lr.height / 2)), push = clamp(1 - d / 190); cs[j].style.transform = `scaleY(${(up * (1 - push * .28)).toFixed(3)})` } }) })
  const copy = async () => { try { await navigator.clipboard.writeText(email); setCopied('Copied') } catch { setCopied('Press Ctrl+C on the address') } setTimeout(() => setCopied('Copy email'), 2000) }
  return <footer id="contact" data-tone="light"><h2 className="sr">Let’s ship something</h2><div className="letters" ref={box} aria-hidden="true">{lines.map(l => <div key={l}><span>{[...l].map((c, i) => <i key={i}>{c}</i>)}</span></div>)}</div>
    <p className="mail"><a href={'mailto:' + email}>{email}</a></p><p className="acts"><a className="btn hot" href={'mailto:' + email}>Write to me</a><button className="btn" onClick={copy} aria-live="polite">{copied}</button></p>
    <div className="foot"><nav aria-label="Profiles">{links.map(([n, u]) => <a key={n} href={u}>{n}</a>)}<a href={resume} download>Resume</a></nav><button onClick={() => goTo(0)}>Back to top</button></div></footer>
}
