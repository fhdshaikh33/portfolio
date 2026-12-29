// Shipping containers tumble in and stack into one block as you scroll.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Stage } from './stage.jsx'
import { smooth, clamp, rng, still } from '../lib/frame.js'
function setup(s) {
  const { scene, camera, mouse, el } = s, r = rng(41), U = .74, box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z)
  const parts = [box(1.56, .66, .66, 0, 0, 0)]
  for (const z of [-.35, .35]) { parts.push(box(1.6, .06, .05, 0, .33, z), box(1.6, .06, .05, 0, -.33, z)); for (let i = 0; i < 9; i++) parts.push(box(.07, .62, .04, -.68 + i * .17, 0, z)) }
  for (const x of [-.79, .79]) parts.push(box(.04, .7, .7, x, 0, 0), box(.05, .6, .03, x * 1.02, 0, -.12), box(.05, .6, .03, x * 1.02, 0, .12))
  const geo = mergeGeometries(parts), n = 3 * 6 * 6, mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: .55, metalness: .25 }), n), items = [], pal = ['#ffd60a', '#ffd60a', '#2c2c33', '#45454f', '#e9e9ee'].map(c => new THREE.Color(c))
  for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) for (let k = 0; k < 6; k++) {
    const a = r() * Math.PI * 2, e = r() * 2 - 1, d = 5 + r() * 7
    items.push({ to: new THREE.Vector3((i - 1) * 1.66, (j - 2.5) * U, (k - 2.5) * U), from: new THREE.Vector3(Math.cos(a) * d, e * 6.5, Math.sin(a) * d * .7), ax: new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize(), sp: 2 + r() * 4, wait: r() * .4 })
    mesh.setColorAt(items.length - 1, pal[Math.floor(r() * 5)])
  }
  mesh.frustumCulled = false; const g = new THREE.Group(); g.add(mesh); scene.add(g, new THREE.HemisphereLight('#c9c9d6', '#2a2410', .9))
  const a = new THREE.DirectionalLight('#ffffff', 2.6), b = new THREE.DirectionalLight('#ffe9a0', 2); a.position.set(5, 5, 6); b.position.set(-6, 1, 3); scene.add(a, b)
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1)
  return t => {
    camera.position.set(0, 0, Math.max(17, 9 / (s.w / s.h) + 6)); camera.lookAt(0, 0, 0)
    const rect = el.parentElement.getBoundingClientRect(), pr = still ? 1 : clamp((innerHeight - rect.top) / rect.height)
    items.forEach((o, i) => { const e = smooth((pr * 1.3 - .24 - o.wait) / .62); p.lerpVectors(o.from, o.to, e); p.y += Math.sin(t + i) * .15 * (1 - e); q.setFromAxisAngle(o.ax, (1 - e) * (o.sp + t * .3)); mesh.setMatrixAt(i, m.compose(p, q, one)) })
    mesh.instanceMatrix.needsUpdate = true
    g.rotation.set(.42 - mouse.y * .12, -.7 + pr * .9 + mouse.x * .2, 0)
  }
}
export default function BlocksScene() { return <Stage setup={setup} /> }
