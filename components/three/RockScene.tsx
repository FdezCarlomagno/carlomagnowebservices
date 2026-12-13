"use client"

import { useEffect, useMemo, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { PerformanceMonitor } from "@react-three/drei"
import * as THREE from "three"
import { ImprovedNoise } from "three/examples/jsm/math/ImprovedNoise.js"
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import { gsap } from "@/lib/gsap"
import { rig } from "./rig"

/*
  La Piedra Movediza: a granite boulder that balanced on the edge of a hill in Tandil
  and rocked with the wind. Here it rocks with the visitor's cursor.
  Everything is procedural: no models or textures to download.
*/

export type Quality = "high" | "low"

const noise = new ImprovedNoise()
const n3 = (x: number, y: number, z: number) => noise.noise(x, y, z)

function sphereGeometry(detail: number) {
  let geo: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, detail)
  geo.deleteAttribute("normal")
  geo.deleteAttribute("uv")
  geo = mergeVertices(geo)
  return geo
}

function buildRock(detail: number) {
  const geo = sphereGeometry(detail)
  const pos = geo.getAttribute("position") as THREE.BufferAttribute
  const colors = new Float32Array(pos.count * 3)
  const v = new THREE.Vector3()
  const col = new THREE.Color()
  const base = new THREE.Color("#8f8782")
  const biotite = new THREE.Color("#2b2829")
  const feldspar = new THREE.Color("#c48d80")
  const quartz = new THREE.Color("#d8d2ca")
  const lichen = new THREE.Color("#8d8a5a")
  const low = new THREE.Vector3()

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize()
    const big = n3(v.x * 1.2 + 3.1, v.y * 1.2 + 0.7, v.z * 1.2 + 5.3)
    const mid = n3(v.x * 3.1 + 7.7, v.y * 3.1 + 1.9, v.z * 3.1 + 2.2)
    const fine = n3(v.x * 11 + 0.3, v.y * 11 + 9.1, v.z * 11 + 4.4)
    v.multiplyScalar(1 + big * 0.28 + mid * 0.09 + fine * 0.025)
    v.set(v.x * 1.3, v.y * 0.9, v.z * 1.05)
    pos.setXYZ(i, v.x, v.y, v.z)

    // Granite: mottled grey base, black biotite and pink feldspar specks, a few quartz grains, lichen on top.
    const speck = n3(v.x * 26 + 1.1, v.y * 26 + 2.3, v.z * 26 + 3.7)
    const mottle = n3(v.x * 3.3 + 9, v.y * 3.3, v.z * 3.3)
    col.copy(base).offsetHSL(0, 0, mottle * 0.06)
    if (speck > 0.3) col.lerp(biotite, 0.85)
    else if (speck < -0.33) col.lerp(feldspar, 0.8)
    else if (Math.abs(speck) < 0.025) col.lerp(quartz, 0.7)
    const top = THREE.MathUtils.smoothstep(v.y, 0.35, 0.85)
    const patch = THREE.MathUtils.smoothstep(n3(v.x * 5 + 20, v.y * 5, v.z * 5), 0.05, 0.3)
    col.lerp(lichen, patch * top * 0.55)
    colors.set([col.r, col.g, col.b], i * 3)
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3))

  // Balance point: the lowest vertex right under the centre of mass. That point sits on the pivot,
  // so rotating the pivot rocks the stone on its contact point, and its mass stays above it.
  const box = new THREE.Box3().setFromBufferAttribute(pos)
  const centre = box.getCenter(new THREE.Vector3())
  low.set(0, Infinity, 0)
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    if (Math.hypot(v.x - centre.x, v.z - centre.z) < 0.3 && v.y < low.y) low.copy(v)
  }
  geo.translate(-low.x, -low.y, -low.z)
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return geo
}

function buildRidge(detail: number) {
  const geo = sphereGeometry(detail)
  const pos = geo.getAttribute("position") as THREE.BufferAttribute
  const colors = new Float32Array(pos.count * 3)
  const v = new THREE.Vector3()
  const col = new THREE.Color()
  // Lighter than the sky so the hilltop reads as ground under the stone, not as more sky.
  const base = new THREE.Color("#3d3751")
  const light = new THREE.Color("#585068")
  const moss = new THREE.Color("#4f5442")

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize()
    const r = 1 + n3(v.x * 2.2 + 2, v.y * 2.2, v.z * 2.2) * 0.05 + n3(v.x * 9, v.y * 9 + 3, v.z * 9) * 0.012
    v.multiplyScalar(r)
    // A long, low hill whose summit sits just left of the stone, like a horizon line across the hero.
    // Wide enough that its ends never show on screen.
    pos.setXYZ(i, v.x * 10 - 1.4, v.y * 1.6 - 1.57, v.z * 3 - 0.9)
    col.copy(base).lerp(light, THREE.MathUtils.smoothstep(n3(v.x * 4, v.y * 4, v.z * 4 + 7), -0.1, 0.4) * 0.6)
    col.lerp(moss, THREE.MathUtils.smoothstep(n3(v.x * 3 + 5, v.y * 3, v.z * 3), 0.15, 0.45) * 0.5)
    colors.set([col.r, col.g, col.b], i * 3)
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3))
  geo.computeVertexNormals()
  geo.computeBoundingSphere()

  // Find where the ridge surface passes under the pivot, so the stone rests on it.
  const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial())
  const hit = new THREE.Raycaster(new THREE.Vector3(0, 5, 0), new THREE.Vector3(0, -1, 0)).intersectObject(probe)[0]
  probe.material.dispose()
  return { geo, contactY: (hit?.point.y ?? 0) - 0.03 }
}

function Movediza({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null)
  const pivot = useRef<THREE.Group>(null)
  const phys = useRef({ theta: 0, omega: 0, yaw: 0, tiltX: 0 })
  const { viewport, size } = useThree()

  const rockGeo = useMemo(() => buildRock(quality === "high" ? 56 : 24), [quality])
  const ridge = useMemo(() => buildRidge(quality === "high" ? 20 : 10), [quality])

  useEffect(() => () => rockGeo.dispose(), [rockGeo])
  useEffect(() => () => ridge.geo.dispose(), [ridge])

  // The stone drops onto the hill on first load, then rocks from the impact.
  useEffect(() => {
    if (rig.reducedMotion) return
    rig.drop = 2.4
    const tween = gsap.to(rig, {
      drop: 0,
      duration: 0.95,
      delay: 0.35,
      ease: "power3.in",
      onComplete: () => {
        rig.kick = -0.55
      },
    })
    return () => {
      tween.kill()
      rig.drop = 0
    }
  }, [])

  useFrame((state, delta) => {
    if (!group.current || !pivot.current) return
    const dt = Math.min(delta, 1 / 30)
    const p = phys.current
    const narrow = size.width < 768
    const vw = viewport.width
    const vh = viewport.height

    // Framing: hero (stone on the right third) and contact (stone returns, a bit more centered).
    const scale = narrow ? Math.min((vh * 0.28) / 1.9, (vw * 0.55) / 2.6) : (vh * 0.36) / 1.9
    const heroX = narrow ? vw * 0.16 : vw * 0.24
    const heroY = narrow ? -vh * 0.06 : -vh * 0.12
    const contactX = narrow ? vw * 0.14 : vw * 0.24
    const contactY = narrow ? -vh * 0.22 : -vh * 0.16
    const inContact = rig.inContact
    const offset = (inContact ? 1 - rig.contact : rig.lift) * vh * 0.6

    group.current.scale.setScalar(scale)
    group.current.position.x = inContact ? contactX : heroX
    group.current.position.y = (inContact ? contactY : heroY) + offset

    // Rocking: a damped spring around the contact point, pushed by cursor velocity and a little wind.
    if (!rig.reducedMotion) {
      const t = state.clock.elapsedTime
      const wind = Math.sin(t * 0.7) * 0.03 + Math.sin(t * 1.9) * 0.015
      const push = -THREE.MathUtils.clamp(rig.pointerVX, -6, 6) * 0.9
      p.omega += rig.kick
      rig.kick = 0
      p.omega += (-11 * p.theta - 0.9 * p.omega + push + wind) * dt
      p.theta += p.omega * dt
      if (Math.abs(p.theta) > 0.16) {
        p.theta = Math.sign(p.theta) * 0.16
        p.omega *= -0.35
      }
      rig.pointerVX *= 0.86
      p.yaw = THREE.MathUtils.lerp(p.yaw, rig.pointerX * 0.4, 0.04)
      p.tiltX = THREE.MathUtils.lerp(p.tiltX, rig.pointerY * 0.06, 0.04)
    }

    pivot.current.position.y = ridge.contactY + rig.drop
    pivot.current.rotation.z = p.theta
    pivot.current.rotation.y = p.yaw - 0.35
    group.current.rotation.x = p.tiltX + 0.08
  })

  const high = quality === "high"

  return (
    <group ref={group}>
      <hemisphereLight args={["#9aa3d9", "#2a2030", 1.7]} />
      <directionalLight
        position={[-4, 3.5, 3]}
        color="#ffd6b8"
        intensity={3.4}
        castShadow={high}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0008}
      />
      <directionalLight position={[3.5, 2, -4]} color="#e8a797" intensity={2.2} />

      <mesh geometry={ridge.geo} receiveShadow={high}>
        <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
      </mesh>

      <group ref={pivot}>
        <mesh geometry={rockGeo} castShadow={high} receiveShadow={high}>
          <meshStandardMaterial vertexColors roughness={0.88} metalness={0} />
        </mesh>
      </group>
    </group>
  )
}

export default function RockScene({
  active,
  quality,
  onDecline,
}: {
  active: boolean
  quality: Quality
  onDecline: () => void
}) {
  return (
    <Canvas
      camera={{ fov: 35, position: [0, 0, 9], near: 0.1, far: 50 }}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows={quality === "high"}
      frameloop={active ? "always" : "never"}
      aria-hidden
    >
      <PerformanceMonitor onDecline={onDecline} />
      <Movediza quality={quality} />
    </Canvas>
  )
}
