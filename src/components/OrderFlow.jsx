// Follow one order through the RentGear backend, and choose what goes wrong on the way.
import { useEffect, useRef, useState } from 'react'
import { still } from '../lib/frame.js'
const steps = [
  ['Checkout', 'Prices come from the server, and the order keeps its own copy of them.'],
  ['Payment', 'Razorpay takes the money and returns a signed result.'],
  ['Signature', 'HMAC-SHA256 is checked before anything is marked as paid.'],
  ['Split', 'A background job splits the order by category.'],
  ['Invoice', 'A PDF is built, stored in S3 and emailed through SES.'],
  ['Vendor race', 'Priority vendors go first, then everyone. A row lock picks one winner.'],
  ['Delivery', 'The vendor uploads photo proof, then marks it delivered.'],
]
const cases = [
  ['Nothing goes wrong', {}],
  ['The webhook arrives twice', { 2: [['ok', 'The same webhook arrives again. The order is already paid, so it is skipped.']] }],
  ['The browser closes mid-payment', { 1: [['bad', 'The browser closes. Razorpay has the money, but the order still says pending.'], ['ok', 'An admin runs payment recovery. The server locks the order and asks Razorpay directly.']] }, { 2: 'There is no signature this time. Razorpay’s own record confirms the payment.' }],
  ['No vendor accepts', { 5: [['bad', '30 minutes pass and nobody accepts, so this part is marked rejected.'], ['ok', 'An admin retries the allocation and the race starts again.']] }],
]
export default function OrderFlow() {
  const [pick, setPick] = useState(0), [at, setAt] = useState(-1), [state, setState] = useState(''), [text, setText] = useState('Choose what goes wrong, then watch the order recover.'), job = useRef(0), box = useRef()
  const run = async n => { const id = ++job.current, wait = t => new Promise(r => setTimeout(r, t)), live = () => id === job.current; setPick(n)
    for (let i = 0; i < steps.length; i++) { if (!live()) return; setAt(i); setState(''); setText(cases[n][2]?.[i] || steps[i][1]); await wait(1500)
      for (const [kind, line] of cases[n][1][i] || []) { if (!live()) return; setState(kind); setText(line); await wait(2900) } }
    if (live()) { setAt(steps.length); setState(''); setText('Delivered. The order status is worked out from its parts, never typed in by hand.') } }
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(still ? 0 : 2) } }, { threshold: .5 }); io.observe(box.current); return () => { io.disconnect(); job.current++ } }, [])
  return <section id="system" className="flow" data-tone="light" ref={box}><div className="wrap">
    <div className="split"><h2>Follow an order.</h2><p>This is the path a paid order takes through ExhibitionGear. Break it and see what the backend does.</p></div>
    <div className="picks" role="group" aria-label="What goes wrong">{cases.map(([n], i) => <button key={n} aria-pressed={pick === i} onClick={() => run(i)}>{n}</button>)}</div>
    <ol className="path" style={{ '--at': Math.max(0, Math.min(at, steps.length - 1)) }}>{steps.map(([n], i) => <li key={n} className={i < at ? 'done' : i === at ? 'now ' + state : ''} aria-current={i === at ? 'step' : undefined}><i /><b>{n}</b></li>)}</ol>
    <p className={'told ' + state} role="status">{text}</p>
  </div></section>
}
