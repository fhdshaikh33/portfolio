// Plain black-on-white version of the whole site, opened at #simple.
import { useEffect, useRef } from 'react'
import { education, email, intro, links, projects, resume, skills, stops, wins } from '../data.js'
const Links = ({ list }) => list.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener">{n}</a>)
function Project({ p, title = true }) {
  return <article><div className="name">{title && <h4>{p.name} <span>{p.kind}</span></h4>}<p className="to"><Links list={p.links} /></p></div>
    <p>{p.lead}</p><ul>{p.points.map(t => <li key={t}>{t}</li>)}</ul><p className="with"><b>Built with:</b> {p.stack}</p></article>
}
export default function Simple() {
  const top = useRef(), by = id => projects.find(p => p.id === id), job = stops.at(-1), first = stops[0]
  useEffect(() => top.current.focus({ preventScroll: true }), [])
  return <div className="simple">
    <div className="simple-bar"><a href="#top">← Full website</a><a href={resume} download>Download resume</a></div>
    <main>
      <header><h1 ref={top} tabIndex={-1}>Shaikh Fahad Alam</h1><p className="role">Software Engineer, Noida</p><p>{intro.slice(intro.indexOf('. ') + 2)}</p>
        <p className="to"><a href={'mailto:' + email}>{email}</a><Links list={links} /></p></header>
      <section><h2>Work experience</h2>
        <div className="job"><h3>{job.name}</h3><time>{job.when}</time><p>{job.role}. {job.points.at(-1)}.</p></div>
        <Project p={by('agentiq')} /><Project p={by('exhibitiongear')} />
        <div className="job"><h3>{first.name}</h3><time>{first.when}</time><p>{first.role}</p></div>
        <Project p={by('itjobxs')} title={false} />
      </section>
      <section><h2>Personal project</h2><Project p={by('shopper')} /></section>
      <section><h2>Skills</h2><dl>{skills.map(([n, s]) => <div key={n}><dt>{n}</dt><dd>{s}</dd></div>)}</dl></section>
      <section><h2>Education</h2><div className="job"><h3>{education.name}</h3><time>{education.when}</time><p>{education.role}. {education.points[0]}.</p></div></section>
      <section><h2>Achievements</h2><ul>{wins.map(([a, b]) => <li key={a}><b>{a}</b> {b}</li>)}</ul></section>
    </main>
  </div>
}
