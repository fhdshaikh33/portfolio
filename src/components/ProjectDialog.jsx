import { useEffect, useRef } from 'react'
import { lenis } from '../lib/frame.js'
import { Cover } from './Gallery.jsx'
import VendorRace from './VendorRace.jsx'
import Budget from './Budget.jsx'
import CrmAgent from './CrmAgent.jsx'
export default function ProjectDialog({ project: p, onClose }) {
  const d = useRef()
  useEffect(() => { const el = d.current, back = document.activeElement; el.showModal(); lenis?.stop(); document.documentElement.classList.add('locked'); return () => { lenis?.start(); document.documentElement.classList.remove('locked'); back?.focus?.({ preventScroll: true }) } }, [])
  return <dialog ref={d} onClose={onClose} onClick={e => e.target === d.current && d.current.close()} aria-labelledby="pt" data-lenis-prevent><div className="sheet">
    <button className="close" onClick={() => d.current.close()}>Close</button><Cover p={p} />
    <div className="body"><header><h2 id="pt">{p.name}</h2><p>{p.kind}, {p.place}</p>{p.links.length > 0 && <p className="acts">{p.links.map(([n, u], i) => <a key={n} className={'btn' + (i ? '' : ' hot')} href={u} target="_blank" rel="noopener">{n}</a>)}</p>}</header>
      <div><p className="say">{p.lead}</p><ul>{p.points.map(t => <li key={t}>{t}</li>)}</ul><p><b>Built with</b> {p.stack}</p></div></div>
    {p.demo === 'race' && <VendorRace />}{p.demo === 'crm' && <><CrmAgent /><Budget /></>}
  </div></dialog>
}
