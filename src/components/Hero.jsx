import { useRef } from 'react'
import Loop from './Loop.jsx'
import { clamp, goTo, still, useFrame } from '../lib/frame.js'
import { builds, email, intro, resume } from '../data.js'

const burst = Array.from({ length: 48 }, (_, i) => { const r = i % 2 ? 84 : 98, a = i * Math.PI / 24; return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}` }).join(' ')
const Sticker = ({ name, depth, box, children }) => <span className={'sticker ' + name} style={{ '--d': depth }}><svg viewBox={box}>{children}</svg></span>
function Stickers() {
  return <div className="stickers" aria-hidden="true">
    <span className="sticker hi" style={{ '--d': 14 }}><b>hi, I’m Fahad</b></span>
    <Sticker name="spark" depth={-20} box="0 0 80 80"><path d="M40 4 Q44 36 76 40 Q44 44 40 76 Q36 44 4 40 Q36 36 40 4Z" fill="#fff" /></Sticker>
    <Sticker name="bolt" depth={26} box="0 0 90 120"><path d="M54 5 L10 68 H40 L30 115 L80 46 H48Z" fill="#fff" /></Sticker>
    <Sticker name="robot" depth={-16} box="0 0 130 120"><path d="M65 26 V10" /><circle cx="65" cy="9" r="6" fill="#0b0b0d" /><path d="M14 58 H4 V84 H14 M116 58 H126 V84 H116" fill="#fff" /><rect x="14" y="26" width="102" height="86" rx="24" fill="#0b0b0d" /><rect x="26" y="42" width="78" height="46" rx="16" fill="#fff" /><path d="M46 58 V70 M84 58 V70" strokeWidth="9" /><path d="M56 100 H74" stroke="#fff" /></Sticker>
    <Sticker name="data" depth={18} box="0 0 110 120"><path d="M8 24 V96 C8 120 102 120 102 96 V24Z" fill="#fff" /><path d="M8 48 C8 72 102 72 102 48 M8 72 C8 96 102 96 102 72" /><ellipse cx="55" cy="24" rx="47" ry="18" fill="#0b0b0d" /></Sticker>
    <span className="sticker ok" style={{ '--d': -24 }}><b>200 OK</b></span>
    <Sticker name="code" depth={-12} box="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="22" fill="#fff" /><path d="M34 32 L18 50 L34 68 M66 32 L82 50 L66 68 M56 26 L44 74" strokeWidth="7" /></Sticker>
  </div>
}
export function Hero() {
  const card = useRef(), last = useRef(0), m = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  useFrame(() => {
    if (still || scrollY > innerHeight) return
    const el = card.current, q = m.current, p = clamp(scrollY / (innerHeight * .8))
    if (p !== last.current) { last.current = p; el.style.setProperty('--p', p.toFixed(4)); el.classList.toggle('moving', p > 0) }
    if (Math.abs(q.tx - q.x) + Math.abs(q.ty - q.y) < .002) return
    q.x += (q.tx - q.x) * .1; q.y += (q.ty - q.y) * .1
    el.style.setProperty('--mx', q.x.toFixed(3)); el.style.setProperty('--my', q.y.toFixed(3))
  })
  const move = e => { if (e.pointerType !== 'mouse') return; m.current.tx = e.clientX / innerWidth * 2 - 1; m.current.ty = clamp((e.clientY / innerHeight - .28) * 2, -1, 1) }
  return <section id="top" className="hero"><div className="hero-card" ref={card} data-tone="hero" onPointerMove={move} onPointerLeave={() => { m.current.tx = m.current.ty = 0 }}>
    <div className="poster">
      <svg className="burst" viewBox="0 0 200 200" aria-hidden="true"><polygon points={burst} /></svg>
      <b className="word one" aria-hidden="true">build</b>
      <span className="me"><img src="/fahad.webp" width="480" height="1276" fetchPriority="high" draggable="false" alt="Illustration of Shaikh Fahad Alam in a black sweater vest, with a backpack" /></span>
      <b className="word two" aria-hidden="true">scale</b>
      <Stickers />
    </div>
    <div className="pitch">
      <h1>I build backends, and the AI agents that work on top of them.</h1>
      <div className="acts"><a className="btn dark" href="#work" onClick={e => { e.preventDefault(); goTo('#work') }}>See my work</a><a className="btn light" href={resume} download>Resume</a><a className="btn light" href={'mailto:' + email}>Say hi</a></div>
    </div>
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
