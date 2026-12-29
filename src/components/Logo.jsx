import { S, F, path } from '../lib/logo.js'
const d = path(S) + path(F)
export default function Logo() { return <svg className="mark" viewBox="0 0 131 80" aria-hidden="true"><path fill="currentColor" d={d} /></svg> }
