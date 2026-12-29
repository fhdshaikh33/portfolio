import { lazy, useRef, useState } from 'react'
import Scene from './Scene.jsx'
import { still } from '../lib/frame.js'
import { stops } from '../data.js'
const JourneyScene = lazy(() => import('../three/JourneyScene.jsx'))
export default function Journey() {
  const sec = useRef(), [at, setAt] = useState(0)
  return <section id="journey" className={'journey' + (still ? ' static' : '')} ref={sec} data-tone="scene"><div className={'pin c' + at}>
    {!still && <Scene><JourneyScene section={sec} onStop={setAt} /></Scene>}
    <div className="stops"><h2>The journey so far</h2><ol>{stops.map((s, i) => <li key={s.when} className={still || i === at ? 'on' : ''}><time>{s.when}</time><h3>{s.name}</h3><b>{s.role}</b><ul>{s.points.map(p => <li key={p}>{p}</li>)}</ul></li>)}</ol></div>
  </div></section>
}
