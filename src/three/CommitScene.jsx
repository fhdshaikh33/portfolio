// One tower per day, as tall as the number of commits that day.
import * as THREE from 'three'
import { Stage } from './stage.jsx'
import { smooth, clamp, still } from '../lib/frame.js'
import days from '../commits.json'
function setup(s) {
  const { scene, camera, mouse, el } = s, D = 864e5, start = Date.UTC(2026, 3, 13), W = 38, g = new THREE.Group(), n = W * 7, mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(.8, 1, .8).translate(0, .5, 0), new THREE.MeshLambertMaterial(), n), cells = []
  const none = new THREE.Color('#2b2b33'), gear = new THREE.Color('#ffd60a'), agent = new THREE.Color('#ffffff')
  for (let i = 0; i < n; i++) { const [a = 0, r = 0] = days[new Date(start + i * D).toISOString().slice(0, 10)] || []; cells.push({ x: Math.floor(i / 7) - W / 2, z: i % 7 - 3, h: a + r }); mesh.setColorAt(i, a + r === 0 ? none : a >= r ? agent : gear) }
  mesh.frustumCulled = false; g.add(mesh); scene.add(g, new THREE.HemisphereLight('#ffffff', '#3a3a55', 1.7)); const l = new THREE.DirectionalLight('#fff', 2.4); l.position.set(-6, 9, 8); scene.add(l); const m = new THREE.Matrix4()
  return () => {
    const a = s.w / s.h, r = el.getBoundingClientRect(), p = still ? 1 : clamp((innerHeight - r.top) / (innerHeight * .95))
    const d = Math.max(48, 60 / a); camera.position.set(0, d * .62, d * .8); camera.lookAt(0, 3, 0)
    g.rotation.y += (-.62 + mouse.x * .3 - g.rotation.y) * .07
    cells.forEach((c, i) => { const e = smooth((p * 1.7 - (c.x + W / 2) / W * .7 - .15) / .5); m.makeScale(1, .12 + c.h * .85 * e, 1).setPosition(c.x, 0, c.z); mesh.setMatrixAt(i, m) }); mesh.instanceMatrix.needsUpdate = true
  }
}
export default function CommitScene() { return <Stage setup={setup} /> }
