// The SF monogram cut into slices. Each slice follows the pointer a little later than the one in front.
import * as THREE from 'three'
import { Stage } from './stage.jsx'
import { S, F, slant } from '../lib/logo.js'
import { clamp } from '../lib/frame.js'
const shape = pts => new THREE.Shape(pts.map(p => { const [x, y] = slant(p); return new THREE.Vector2((x - 64.5) / 40, (40 - y) / 40) }))
function setup(s) {
  const { scene, camera, mouse } = s, N = 18, g = new THREE.Group(), geo = new THREE.ExtrudeGeometry([shape(S), shape(F)], { depth: .075, bevelEnabled: false })
  const face = new THREE.MeshBasicMaterial({ color: '#0b0b0d' }), white = new THREE.MeshLambertMaterial({ color: '#fffbe6' }), black = new THREE.MeshLambertMaterial({ color: '#141417' }), slices = []
  for (let i = 0; i < N; i++) { const m = new THREE.Mesh(geo, i === 0 ? face : i % 2 ? white : black); g.add(m); slices.push({ m, x: 0, y: 0 }) }
  scene.add(g, new THREE.HemisphereLight('#ffffff', '#ffe680', 2.1)); const l = new THREE.DirectionalLight('#fff', 2); l.position.set(2, 3, 5); scene.add(l)
  return (t, dt) => {
    const a = s.w / s.h, tan = Math.tan(Math.PI / 12), d = Math.max(8.6, 4.7 / (2 * tan * a)), H = 2 * tan * d, out = clamp(scrollY / innerHeight)
    camera.position.set(0, 0, d); camera.lookAt(0, 0, 0); g.position.y = H * (a < .9 ? .08 : .095)
    const tx = mouse.on ? mouse.x * .75 : Math.sin(t * .7) * .45, ty = mouse.on ? mouse.y * .4 : Math.cos(t * .9) * .22
    g.rotation.y += (-.42 + tx * .35 - g.rotation.y) * .08; g.rotation.x += (.2 - ty * .4 - g.rotation.x) * .08
    slices.forEach((q, i) => { const k = dt >= 1 ? 1 : 1 - Math.exp(-dt * (13 - i * .62)); q.x += (tx - q.x) * k; q.y += (ty - q.y) * k
      const lag = i / N; q.m.position.set(q.x * .5 - lag * .15, q.y * .5 + Math.sin(t * 1.5 - i * .32) * .035 + lag * .1, -i * (.1 + out * .3)); q.m.rotation.z = out * i * .05 })
  }
}
export default function HeroScene() { return <Stage setup={setup} /> }
