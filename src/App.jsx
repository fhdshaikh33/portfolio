import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import { Hero, Intro } from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import OrderFlow from './components/OrderFlow.jsx'
import System from './components/System.jsx'
import Journey from './components/Journey.jsx'
import { Wins, Outro } from './components/Outro.jsx'
import Simple from './components/Simple.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import { projects } from './data.js'
import { lenis } from './lib/frame.js'
const isSimple = () => location.hash === '#simple'
const fromHash = () => projects.find(p => location.hash === '#work-' + p.id) || null
export default function App() {
  const [open, setOpen] = useState(fromHash), [simple, setSimple] = useState(isSimple), shown = useRef(simple)
  useEffect(() => { const f = () => { setOpen(fromHash()); setSimple(isSimple()) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  // Start each view at its top; a normal page load keeps the browser's own position.
  useLayoutEffect(() => { if (shown.current === simple) return; shown.current = simple; lenis?.resize(); lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0) }, [simple])
  const show = p => { history.replaceState(null, '', p ? '#work-' + p.id : location.pathname); setOpen(p) }
  if (simple) return <Simple />
  return <>
    <a className="skip" href="#work">Skip to work</a>
    <Nav />
    <main><Hero /><Intro /><Gallery onOpen={show} /><OrderFlow /><System /><Journey /><Wins /></main>
    <Outro />
    {open && <ProjectDialog key={open.id} project={open} onClose={() => show(null)} />}
    <Cursor />
  </>
}
