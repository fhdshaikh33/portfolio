import { lazy } from 'react'
import Scene from './Scene.jsx'
import Loop from './Loop.jsx'
import { resume, stats, tools } from '../data.js'
const Blocks = lazy(() => import('../three/BlocksScene.jsx')), Commits = lazy(() => import('../three/CommitScene.jsx'))
export default function System() {
  return <section className="system" data-tone="dark">
    <div className="blocks"><Scene><Blocks /></Scene><h2>Many parts. One system.</h2></div>
    <div className="wrap about"><div><p className="say">An order is paid, split, raced over, invoiced and emailed. Whoever placed it should only notice that it worked.</p><p>I work across the whole path: the API, the database locks, the queues and schedulers behind them, and the React screens on top. I write the tests and the runbook too.</p><a className="btn hot" href={resume} download>Download resume</a></div><figure><div className="skyline"><Scene><Commits /></Scene></div><figcaption><b>292 commits on 112 days, April to December 2026.</b> Each tower is a day. <span className="gear">ExhibitionGear</span> and <span className="agent">AgentIQ</span>.</figcaption></figure></div>
    <dl className="wrap stats">{stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
    <Loop className="tools" speed={50} drag={false} label="Tools I use">{tools.map(t => <li key={t}>{t}</li>)}</Loop>
  </section>
}
