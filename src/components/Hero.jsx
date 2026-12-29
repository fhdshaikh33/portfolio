import { lazy, useRef } from 'react'
import Loop from './Loop.jsx'
import Scene from './Scene.jsx'
import { clamp, still, useFrame } from '../lib/frame.js'
import { builds, intro } from '../data.js'
const HeroScene = lazy(() => import('../three/HeroScene.jsx'))

export function Hero() {
  const card = useRef(), last = useRef(0)
  useFrame(() => { if (still) return; const p = clamp(scrollY / (innerHeight * .8)); if (p === last.current) return; last.current = p; card.current.style.setProperty('--p', p.toFixed(4)); card.current.classList.toggle('moving', p > 0) })
  return <section id="top" className="hero"><div className="hero-card" ref={card} data-tone="hero">
    <Scene><HeroScene /></Scene>
    <h1>I build backends <span>and AI agents.</span></h1>
  </div></section>
}
const glyph = { 0: '0e11131519110e', 1: '040c040404040e', 2: '0e11010204081f', 3: '1f02040201110e', 4: '02060a121f0202', 5: '1f101e0101110e', 6: '0608101e11110e', 7: '1f010204080808', 8: '0e11110e11110e', 9: '0e11110f01020c' }
function Dots({ n }) { const d = []; [0, n].forEach((g, i) => { for (let y = 0; y < 7; y++) { const row = parseInt(glyph[g].substr(y * 2, 2), 16); for (let x = 0; x < 5; x++) if (row >> (4 - x) & 1) d.push(<rect key={i + '-' + x + '-' + y} x={x * 10 + i * 58} y={y * 10} width="8.500" height="8.500" style={{ '--y': y }} />) } }); return <svg className="dots" viewBox="0 0 110 70" aria-hidden="true">{d}</svg> }
export function Intro() {
  const p = useRef()
  useFrame(() => { if (still) return; const r = p.current.getBoundingClientRect(), k = (innerHeight * .92 - r.top) / (innerHeight * .4), w = p.current.children; for (let i = 0; i < w.length; i++) w[i].style.opacity = .22 + .78 * clamp(k * w.length - i) })
  return <section className="intro" data-tone="light">
    <div className="wrap split"><h2>I’m Shaikh Fahad Alam.</h2><p ref={p} className="reveal">{intro.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p></div>
    <Loop label="Things I have built">{builds.map(([tag, t, d], i) => <li className="build" key={t}><header><Dots n={i + 1} /><small>{tag}</small></header><h3>{t}</h3><p>{d}</p></li>)}</Loop>
  </section>
}
