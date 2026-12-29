// A scripted stand-in for the CRM agent: sample deals, intent-gated actions and working kill switches.
import { useEffect, useRef, useState } from 'react'
import { still } from '../lib/frame.js'
const deals = [['Meridian Expo', 'Negotiation', 840000, 3], ['Kaveri Textiles', 'Proposal', 525000, 19], ['Northline Foods', 'Qualified', 310000, 8], ['Sunrise Clinics', 'Proposal', 460000, 27], ['Atlas Motors', 'Negotiation', 1250000, 1], ['Bluepeak Travel', 'Qualified', 180000, 34]]
const inr = n => '₹' + n.toLocaleString('en-IN'), list = r => r.map(d => `${d[0]}: ${inr(d[2])}, ${d[1].toLowerCase()}, last contact ${d[3]} day${d[3] === 1 ? '' : 's'} ago`).join('\n')
function query(q) {
  const named = deals.filter(d => q.includes(d[0].split(' ')[0].toLowerCase())); if (named.length) return [named, list(named)]
  if (/stale|quiet|cold|follow|contact|overdue/.test(q)) { const r = deals.filter(d => d[3] > 14).sort((a, b) => b[3] - a[3]); return [r, `${r.length} deals have gone quiet for more than two weeks:\n${list(r)}`] }
  const stage = ['Negotiation', 'Proposal', 'Qualified'].find(s => q.includes(s.toLowerCase().slice(0, 7))); if (stage) { const r = deals.filter(d => d[1] === stage); return [r, `${r.length} deals in ${stage.toLowerCase()}:\n${list(r)}`] }
  if (/total|pipeline|worth|value|how many|sum/.test(q)) return [deals, `The pipeline holds ${deals.length} open deals worth ${inr(deals.reduce((a, d) => a + d[2], 0))}.`]
  if (/top|big|large|best|deal|lead|export|excel|download|sheet|csv|e-?mail/.test(q)) { const r = [...deals].sort((a, b) => b[2] - a[2]).slice(0, 3); return [r, `The three largest open deals:\n${list(r)}`] }
  return null
}
const samples = ['Which deals have gone quiet?', 'What is the pipeline worth?', 'Export the biggest deals to Excel', 'Email me the deals in negotiation'], names = ['LLM', 'Streaming', 'MCP tools', 'Email']
export default function CrmAgent() {
  const [msgs, setMsgs] = useState([{ you: 1, t: 'What are the top deals?' }, { t: query('top')[1] }]), [on, setOn] = useState({ LLM: true, Streaming: true, 'MCP tools': true, Email: true }), [q, setQ] = useState(''), busy = useRef(false), alive = useRef(true), box = useRef()
  useEffect(() => { alive.current = true; return () => { alive.current = false } }, []); useEffect(() => { box.current.scrollTop = 1e6 }, [msgs])
  const last = f => alive.current && setMsgs(m => [...m.slice(0, -1), f(m.at(-1))]), wait = t => new Promise(r => setTimeout(r, t))
  const ask = async text => { if (busy.current || !text.trim()) return; busy.current = true; setQ(''); setMsgs(m => [...m, { you: 1, t: text }, { t: '…' }]); const low = text.toLowerCase(), hit = query(low); await wait(250)
    const ok = on.LLM && on['MCP tools'] && hit, out = !on.LLM ? 'The assistant is switched off by an administrator.' : !on['MCP tools'] ? 'I can’t reach the CRM right now because its tools are switched off.' : hit ? hit[1] : 'This demo only knows six sample deals. Try the biggest ones, the quiet ones, or the total pipeline.'
    if (on.LLM && on.Streaming && !still) { let s = ''; for (const w of out.split(/(?<=\s)/)) { s += w; const now = s; last(m => ({ ...m, t: now })); await wait(26) } }
    const acts = []; let more = ''
    if (ok && /export|excel|download|sheet|csv|file/.test(low)) acts.push(['Download deals.csv', 'data:text/csv;charset=utf-8,' + encodeURIComponent('Company,Stage,Value (INR),Days since contact\n' + hit[0].map(d => d.join(',')).join('\n')), 'deals.csv'])
    if (ok && /e-?mail/.test(low)) on.Email ? acts.push(['Open as an email draft', `mailto:?subject=${encodeURIComponent('Sample deals')}&body=${encodeURIComponent(hit[1])}`]) : more = '\nEmail is switched off, so I can’t draft it.'
    last(() => ({ t: out + more, acts })); busy.current = false }
  return <section className="demo crm"><div><h3>Try the agent</h3><p>Scripted answers on made-up deals, following the real product’s rules: file and email actions appear only when the message asks for them, and an admin can switch parts off.</p><fieldset><legend>Kill switches (4 of the 15)</legend>{names.map(n => <label key={n}>{n}<input type="checkbox" role="switch" checked={on[n]} onChange={e => setOn({ ...on, [n]: e.target.checked })} /></label>)}</fieldset></div>
    <div><div className="msgs" ref={box} tabIndex="0" aria-label="Conversation" data-lenis-prevent>{msgs.map((m, i) => <div key={i} className={m.you ? 'you' : ''}>{m.t}{m.acts?.map(([n, u, f]) => <a key={n} href={u} download={f}>{n}</a>)}</div>)}</div><div className="asks">{samples.map(s => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div><form onSubmit={e => { e.preventDefault(); ask(q) }}><input id="crm-q" value={q} onChange={e => setQ(e.target.value)} aria-label="Ask about the sample deals" placeholder="Ask about the sample deals" autoComplete="off" /><button className="btn hot">Ask</button></form></div></section>
}
