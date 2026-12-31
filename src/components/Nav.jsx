import { useEffect, useRef, useState } from 'react'
import { goTo, useFrame, lenis } from '../lib/frame.js'
import Logo from './Logo.jsx'
import { email, links, resume } from '../data.js'
const items = [['Home', '#top'], ['Work', '#work'], ['System', '#system'], ['Journey', '#journey'], ['Contact', '#contact']]
export default function Nav() {
  const [open, setOpen] = useState(false), bar = useRef(), btn = useRef()
  useFrame(() => { // Match the bar to whatever section is behind it
    const s = document.elementsFromPoint(innerWidth / 2, 40).find(e => e.dataset?.tone); const tone = open ? 'dark' : s?.dataset.tone || 'light'
    if (bar.current.dataset.on !== tone) bar.current.dataset.on = tone
    const top = scrollY < 40 && !open ? 'yes' : 'no'; if (bar.current.dataset.top !== top) bar.current.dataset.top = top
  })
  useEffect(() => { if (!open) return; lenis?.stop(); const k = e => { if (e.key === 'Escape') { setOpen(false); btn.current.focus() } }; addEventListener('keydown', k); return () => { lenis?.start(); removeEventListener('keydown', k) } }, [open])
  const theme = () => { const r = document.documentElement, t = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = t; try { localStorage.setItem('theme', t) } catch { /* private mode */ } }
  const go = (e, to) => { e.preventDefault(); setOpen(false); setTimeout(() => goTo(to), 0) }
  return <header>
    <div className="nav" ref={bar}>
      <a className="logo" href="#top" onClick={e => go(e, '#top')} aria-label="SF, top of page"><Logo /></a>
      <button ref={btn} className="menu" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}><i /><span>{open ? 'Close' : 'Menu'}</span></button>
      <div className="right"><a className="plain" href="#simple" onClick={() => setOpen(false)}>Simple<span> view</span></a><button className="theme" aria-label="Switch between day and night" onClick={theme}><svg viewBox="0 0 24 24" aria-hidden="true"><path className="moon" d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" /><path className="sun" d="M12 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19" /></svg></button></div>
    </div>
    <nav id="sheet" className={open ? 'open' : ''} inert={!open} aria-label="Main"><ul>{items.map(([n, to]) => <li key={n}><a href={to} onClick={e => go(e, to)}>{n}</a></li>)}</ul>
      <p><a href={'mailto:' + email}>{email}</a>{links.map(([n, u]) => <a key={n} href={u}>{n}</a>)}<a href={resume} download>Resume</a></p></nav>
  </header>
}
