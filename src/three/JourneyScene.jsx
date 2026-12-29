// A ball bounces from letter to letter. Scroll sets how far it has gone.
import { useMemo } from 'react'
import * as THREE from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import fontData from './font.json'
import { Stage } from './stage.jsx'
import { track } from '../data.js'
import { clamp, pinned, smooth } from '../lib/frame.js'
const make = (section, onStop) => s => {
  const { scene, camera } = s, font = new FontLoader().parse(fontData), side = new THREE.MeshLambertMaterial({ color: '#4a4a55' }), dark = new THREE.Color('#141417'), hot = new THREE.Color('#ffffff'), letters = [], cache = {}
  const glyph = c => { if (!cache[c]) { const g = new TextGeometry(c, { font, size: 1, depth: .34, curveSegments: 8, bevelEnabled: true, bevelSize: .015, bevelThickness: .02, bevelSegments: 2 }); g.computeBoundingBox(); const b = g.boundingBox, x0 = b.min.x, w = b.max.x - b.min.x; g.translate(-x0 - w / 2, 0, -.17); cache[c] = { g, w } } return cache[c] }
  const cap = (() => { const g = glyph('H').g; g.computeBoundingBox(); return g.boundingBox.max.y })()
  let x = 0
  for (const [text, big, stop] of track) { const h = big ? 2.7 : 1.4, k = h / cap; for (const c of text) { if (c === ' ') { x += h * .4; continue } const { g, w } = glyph(c), mat = new THREE.MeshLambertMaterial({ color: dark }), m = new THREE.Mesh(g, [mat, side]); m.scale.set(k, k, big ? k : k * 1.4); m.position.x = x + w * k / 2; scene.add(m); letters.push({ m, mat, x: m.position.x, h, stop }); x += w * k + h * .1 } x += 1.5 }
  const R = .46, ball = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 24), new THREE.MeshLambertMaterial({ color: '#1a1a1e' })); scene.add(ball, new THREE.HemisphereLight('#ffffff', '#d8c668', 2)); const l = new THREE.DirectionalLight('#fff', 2.2); l.position.set(-3, 6, 7); scene.add(l)
  const first = letters[0].x, last = letters.at(-1).x, prism = letters.filter(q => q.stop === 2 && q.h > 2), mid = (prism[0].x + prism.at(-1).x) / 2
  let pos = null, was = -1
  return (t, dt) => {
    if (!section.current) return
    const goal = first + pinned(section.current) * (last - first); pos = pos === null ? goal : pos + (goal - pos) * Math.min(1, dt * 8)
    let i = 0; while (i < letters.length - 2 && pos > letters[i + 1].x) i++
    const A = letters[i], B = letters[i + 1], u = clamp((pos - A.x) / (B.x - A.x)), dx = B.x - A.x, press = q => .3 * Math.exp(-(((pos - q.x) / .42) ** 2))
    const top = q => q.h - press(q), lift = 4 * u * (1 - u) * Math.min(2.4, .55 + dx * .38), squash = 1 - .22 * Math.exp(-((Math.min(u, 1 - u) * dx / .16) ** 2))
    ball.scale.set(2 - squash, squash, 2 - squash); ball.position.set(pos, top(A) * (1 - u) + top(B) * u + lift + R * squash, 0)
    for (const q of letters) { q.m.position.y = -press(q); q.mat.color.copy(dark).lerp(hot, smooth((pos - q.x + .25) / .3)) }
    const a = s.w / s.h, tall = a < .9, H = tall ? 12.5 : 9.6, d = H / (2 * Math.tan(Math.PI / 12)), cx = pos - (tall ? 0 : H * a * .08); camera.position.set(cx + 1.6, tall ? 6 : 4.8, d); camera.lookAt(cx, tall ? 4.4 : 2.75, 0)
    const now = pos > mid ? 3 : letters.reduce((c, q) => q.x < pos + .6 && q.stop < 3 ? q.stop : c, 0); if (now !== was) onStop(was = now)
  }
}
export default function JourneyScene({ section, onStop }) { const setup = useMemo(() => make(section, onStop), [section, onStop]); return <Stage setup={setup} /> }
