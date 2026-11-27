import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { reducedMotion, view } from '../scroll'

// A helix of film frames. One bright run sweeps up it, the way the encode
// worker walks through segments in Lockframe.
const W = 1.6
const H = 0.9
const RADIUS = 4.3
const STEP = Math.PI / 6 // 12 frames per turn
const PITCH = 0.17
const TRAIL = 9

const PANEL = new THREE.Color('#171716')
const EDGE = new THREE.Color('#5a5a56')
const RED = new THREE.Color('#e5140d')

function Frames({ count }: { count: number }) {
  const group = useRef<THREE.Group>(null!)
  const fills = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  const edges = useRef<(THREE.LineBasicMaterial | null)[]>([])
  const counter = useRef<HTMLElement | null>(null)
  const lastHead = useRef(-1)
  const still = useMemo(reducedMotion, [])

  const plane = useMemo(() => new THREE.PlaneGeometry(W, H), [])
  // frame border plus sprocket holes along the top and bottom edge
  const outline = useMemo(() => {
    const g = new THREE.EdgesGeometry(plane)
    const pos = Array.from(g.getAttribute('position').array)
    const hw = 0.035, hh = 0.025
    for (let k = 0; k < 9; k++) {
      const x = -W / 2 + 0.14 + k * ((W - 0.28) / 8)
      for (const y of [H / 2 - 0.07, -H / 2 + 0.07]) {
        pos.push(x - hw, y - hh, 0, x + hw, y - hh, 0, x + hw, y - hh, 0, x + hw, y + hh, 0)
        pos.push(x + hw, y + hh, 0, x - hw, y + hh, 0, x - hw, y + hh, 0, x - hw, y - hh, 0)
      }
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    return g
  }, [plane])

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const g = group.current
    const ease = Math.min(1, dt * 3)

    g.rotation.y = (still ? 0.6 : t * 0.14) + view.progress * Math.PI * 3
    g.rotation.x += (view.py * 0.14 + 0.12 - g.rotation.x) * ease
    g.rotation.z += (-view.px * 0.1 - 0.2 - g.rotation.z) * ease
    g.position.y += (view.progress * 3.2 - g.position.y) * ease

    const head = still ? count * 0.6 : (t * 5) % count
    for (let i = 0; i < count; i++) {
      const behind = (head - i + count) % count
      const k = behind < TRAIL ? (1 - behind / TRAIL) ** 2 : 0
      fills.current[i]?.color.copy(PANEL).lerp(RED, k)
      edges.current[i]?.color.copy(EDGE).lerp(RED, Math.min(1, k * 1.4))
    }

    const n = Math.floor(head)
    if (n !== lastHead.current) {
      lastHead.current = n
      counter.current ??= document.getElementById('frame-count')
      if (counter.current) {
        counter.current.textContent = `${String(n + 1).padStart(3, '0')} / ${String(count).padStart(3, '0')}`
      }
    }
  })

  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => {
        const a = i * STEP
        return (
          <group
            key={i}
            position={[Math.sin(a) * RADIUS, (i - count / 2) * PITCH, Math.cos(a) * RADIUS]}
            rotation={[0, a, 0]}
          >
            <mesh geometry={plane}>
              <meshBasicMaterial ref={(m) => (fills.current[i] = m)} color={PANEL} side={THREE.DoubleSide} />
            </mesh>
            <lineSegments geometry={outline}>
              <lineBasicMaterial ref={(m) => (edges.current[i] = m)} color={EDGE} />
            </lineSegments>
          </group>
        )
      })}
    </group>
  )
}

export default function Reel() {
  const small = window.innerWidth < 760
  return (
    <div className="scene" aria-hidden="true">
      <Canvas
        dpr={[1, small ? 1.5 : 2]}
        camera={{ position: [0, 0, small ? 16 : 11.5], fov: 35 }}
        gl={{ alpha: true, antialias: true }}
        flat
      >
        <Frames count={small ? 24 : 36} />
      </Canvas>
    </div>
  )
}
