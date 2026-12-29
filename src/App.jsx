import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import { Hero, Intro } from './components/Hero.jsx'
import Gallery from './components/Gallery.jsx'
import OrderFlow from './components/OrderFlow.jsx'
import System from './components/System.jsx'
import Journey from './components/Journey.jsx'
import { Wins, Outro } from './components/Outro.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import { projects } from './data.js'
const fromHash = () => projects.find(p => location.hash === '#work-' + p.id) || null
export default function App() {
  const [open, setOpen] = useState(fromHash)
  useEffect(() => { const f = () => setOpen(fromHash()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const show = p => { history.replaceState(null, '', p ? '#work-' + p.id : location.pathname); setOpen(p) }
  return <>
    <a className="skip" href="#work">Skip to work</a>
    <Nav />
    <main><Hero /><Intro /><Gallery onOpen={show} /><OrderFlow /><System /><Journey /><Wins /></main>
    <Outro />
    {open && <ProjectDialog key={open.id} project={open} onClose={() => show(null)} />}
    <Cursor />
  </>
}
