"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { PerformanceMonitor, SoftShadows } from "@react-three/drei"
import * as THREE from "three"
import { ImprovedNoise } from "three/examples/jsm/math/ImprovedNoise.js"
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js"
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js"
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

function fbm(x: number, y: number, z: number, octaves: number) {
  let value = 0
  let amp = 0.5
  let freq = 1
  for (let i = 0; i < octaves; i++) {
    value += amp * n3(x * freq, y * freq, z * freq)
    freq *= 2.07
    amp *= 0.48
  }
  return value
}

function ridged(x: number, y: number, z: number, octaves: number) {
  let value = 0
  let amp = 0.5
  let freq = 1
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(n3(x * freq, y * freq, z * freq))
    value += amp * n * n
    freq *= 2.15
    amp *= 0.48
  }
  return value
}

// Natural fracture planes of the granite: they flatten the dome into faces with soft edges.
const FACETS = [
  { n: new THREE.Vector3(-0.78, 0.55, 0.28).normalize(), d: 1.55 },
  { n: new THREE.Vector3(0.42, 0.85, 0.3).normalize(), d: 1.48 },
  { n: new THREE.Vector3(0.38, 0.82, -0.42).normalize(), d: 1.42 },
  { n: new THREE.Vector3(-0.15, 0.2, 0.96).normalize(), d: 1.38 },
  { n: new THREE.Vector3(-0.1, 0.15, -0.98).normalize(), d: 1.34 },
  { n: new THREE.Vector3(-0.92, -0.25, -0.2).normalize(), d: 1.68 },
]

/**
 * The Movediza's silhouette: a crest on one side, a long overhang ("the bow") on the other,
 * and a slanted underside that touches the hill at a single small point.
 * Sculpting approach adapted from a Gemini-generated model, rebuilt here so nothing is downloaded.
 */
function buildRock(detail: number) {
  const geo = sphereGeometry(detail)
  const pos = geo.getAttribute("position") as THREE.BufferAttribute
  const colors = new Float32Array(pos.count * 3)
  const dir = new THREE.Vector3()
  const p = new THREE.Vector3()
  const col = new THREE.Color()
  const base = new THREE.Color("#9a958f")
  const lichen = new THREE.Color("#8d8a5a")
  let minY = Infinity

  for (let i = 0; i < pos.count; i++) {
    dir.fromBufferAttribute(pos, i).normalize()

    // Longer towards +x (the overhang), shorter towards -x.
    let x = dir.x * (dir.x > 0 ? 2.55 : 1.78)
    let y = dir.y * 1.42
    let z = dir.z * 1.42

    // Crest on the upper left.
    const peakDist = Math.hypot((x + 0.72) * 0.85, z * 0.95)
    y += Math.exp(-peakDist * peakDist * 1.25) * Math.max(0, dir.y + 0.15) * 1.35
    if (y > 0.65) z *= 1 - Math.min(0.45, (y - 0.65) * 0.28)

    // The bow narrows and lifts as it reaches out over the edge.
    if (x > 0.15) {
      const t = Math.min(1, (x - 0.15) / 2.4)
      y = y * (1 - t * 0.62) + t * 0.42
      z *= 1 - t * 0.52
      if (y > 0.1) y -= t * 0.35
    }

    // Slanted, nearly flat underside, rising towards the bow.
    const floor = -0.82 + 0.34 * x + 0.08 * Math.abs(z)
    if (y < floor) y = floor + (y - floor) * 0.18

    // A small bulge right at the balance point.
    const pivot = Math.exp(-((x + 0.15) ** 2 * 2.2 + z * z * 2.2))
    if (dir.y < -0.2) y -= pivot * 0.16

    p.set(x, y, z)
    for (const f of FACETS) {
      const excess = p.dot(f.n) - f.d
      if (excess > 0) p.addScaledVector(f.n, -excess * 0.58)
    }

    const disp =
      fbm(p.x * 0.65 + 1.2, p.y * 0.65, p.z * 0.65, 4) * 0.14 +
      (ridged(p.x * 1.15, p.y * 1.15, p.z * 1.15, 3) - 0.35) * 0.09 +
      fbm(p.x * 3.4, p.y * 3.4, p.z * 3.4, 3) * 0.025
    p.addScaledVector(dir, disp)
    pos.setXYZ(i, p.x, p.y, p.z)

    if (Math.abs(p.x + 0.15) < 0.45 && Math.abs(p.z) < 0.45 && p.y < minY) minY = p.y

    // Large-scale colour only (mottling, lichen, baked occlusion). Mineral grains are drawn
    // per pixel in the fragment shader (see graniteMaterial), so they stay crisp.
    const mottle = n3(p.x * 2 + 9, p.y * 2, p.z * 2)
    col.copy(base).offsetHSL(0, 0, mottle * 0.06)
    const top = THREE.MathUtils.smoothstep(dir.y, 0.35, 0.85)
    const patch = THREE.MathUtils.smoothstep(n3(p.x * 3 + 20, p.y * 3, p.z * 3), 0.05, 0.3)
    col.lerp(lichen, patch * top * 0.5)
    col.multiplyScalar(0.5 + 0.5 * THREE.MathUtils.smoothstep(dir.y, -0.7, 0.2))
    colors.set([col.r, col.g, col.b], i * 3)
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3))
  // Balance point at the origin, so rotating the pivot rocks the stone on it.
  // Scaled to roughly the size the framing expects (about 1.9 units tall).
  geo.translate(0.15, -minY, 0)
  geo.scale(0.62, 0.62, 0.62)
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  return geo
}

const NOISE_GLSL = /* glsl */ `
float gHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float gNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(gHash(i), gHash(i + vec3(1, 0, 0)), f.x), mix(gHash(i + vec3(0, 1, 0)), gHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(gHash(i + vec3(0, 0, 1)), gHash(i + vec3(1, 0, 1)), f.x), mix(gHash(i + vec3(0, 1, 1)), gHash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}`

function graniteMaterial() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, dithering: true })
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vGrainPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGrainPos = position;")
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vGrainPos;
${NOISE_GLSL}
float gFbm(vec3 p) {
  return gNoise(p) * 0.5 + gNoise(p * 2.03 + 11.0) * 0.25 + gNoise(p * 4.1 + 23.0) * 0.125 + gNoise(p * 8.3 + 37.0) * 0.0625;
}
// Height of the weathered surface: broad dents, pitting and fine grain.
float gHeight(vec3 p) {
  return gFbm(p * 6.0) * 0.6 + gNoise(p * 38.0) * 0.25 + gNoise(p * 120.0) * 0.15;
}`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{
  vec3 p = vGrainPos;
  // Fine, low-contrast grains: black biotite, pale quartz, a hint of pink feldspar.
  float biotite = smoothstep(0.74, 0.82, gNoise(p * 140.0 + gNoise(p * 30.0)));
  float quartz = smoothstep(0.72, 0.8, gNoise(p * 110.0 + 57.1));
  float feldspar = smoothstep(0.66, 0.8, gNoise(p * 70.0 + 31.7));
  vec3 c = diffuseColor.rgb;
  c = mix(c, c * vec3(1.12, 0.96, 0.92), feldspar * 0.6);
  c = mix(c, vec3(0.82, 0.8, 0.77), quartz * 0.45);
  c = mix(c, vec3(0.08, 0.075, 0.08), biotite * 0.65);
  // Rain streaks running down the faces.
  float streak = gFbm(vec3(p.x * 9.0, p.y * 1.4, p.z * 9.0));
  c *= 1.0 - smoothstep(0.55, 0.75, streak) * 0.28;
  // Lichen: pale grey-green crusts, and the small orange ones that dot Tandil's granite.
  float lichen = smoothstep(0.58, 0.66, gFbm(p * 4.0 + 5.0));
  c = mix(c, vec3(0.66, 0.68, 0.6), lichen * 0.55);
  float orange = smoothstep(0.7, 0.76, gFbm(p * 9.0 + 71.0)) * smoothstep(-0.2, 0.6, p.y);
  c = mix(c, vec3(0.78, 0.45, 0.2), orange * 0.6);
  diffuseColor.rgb = c * (0.92 + gNoise(p * 220.0) * 0.16);
}`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
{
  // Per-pixel relief (bump) from the height field: no texture to download.
  float h = gHeight(vGrainPos) * 0.03;
  vec2 dHdxy = vec2(dFdx(h), dFdy(h));
  vec3 sp = -vViewPosition;
  vec3 sx = dFdx(sp);
  vec3 sy = dFdy(sp);
  vec3 r1 = cross(sy, normal);
  vec3 r2 = cross(normal, sx);
  float det = dot(sx, r1) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  normal = normalize(abs(det) * normal - grad);
}`,
      )
  }
  return material
}

/** Hilltop ground with per-pixel detail, a granite slab under the stone and contact occlusion. */
function groundMaterial() {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, dithering: true })
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vGroundPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvGroundPos = position;")
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vGroundPos;\n${NOISE_GLSL}`)
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
{
  vec2 e = vGroundPos.xz / vec2(0.95, 0.6);
  float d = length(e);
  float slabEdge = d + (gNoise(vGroundPos * 3.0) - 0.5) * 0.5;
  float slab = 1.0 - smoothstep(0.75, 1.05, slabEdge);
  vec3 rock = vec3(0.25, 0.24, 0.27) * (0.8 + 0.4 * gNoise(vGroundPos * 18.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, rock, slab * 0.75);
  diffuseColor.rgb *= 0.86 + 0.28 * gNoise(vGroundPos * vec3(40.0, 40.0, 40.0));
  diffuseColor.rgb *= 0.55 + 0.45 * smoothstep(0.15, 0.85, d);
}`,
      )
  }
  return material
}

const GRASS_COLORS = ["#4b4556", "#544d5a", "#4c4a4c", "#5a5560", "#46434f"]

/** Sample blade roots on the slope the camera sees, away from the granite slab under the stone. */
function buildGrass(ridgeGeo: THREE.BufferGeometry, count: number) {
  const blade = new THREE.PlaneGeometry(0.026, 0.1, 1, 4)
  blade.translate(0, 0.05, 0)
  const sampler = new MeshSurfaceSampler(new THREE.Mesh(ridgeGeo)).build()
  const mesh = new THREE.InstancedMesh(blade, grassMaterial(), count)
  const p = new THREE.Vector3()
  const n = new THREE.Vector3()
  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const s = new THREE.Vector3()
  const up = new THREE.Vector3(0, 1, 0)
  const col = new THREE.Color()
  let placed = 0
  for (let tries = 0; placed < count && tries < count * 40; tries++) {
    sampler.sample(p, n)
    if (n.y < 0.2 || n.z < -0.15 || p.x < -7.5 || p.x > 4.5) continue
    if (Math.hypot(p.x / 0.95, p.z / 0.6) < 0.9 + Math.random() * 0.3) continue
    q.setFromAxisAngle(up, Math.random() * Math.PI * 2)
    const h = 0.6 + Math.random() * 0.8
    s.set(0.8 + Math.random() * 0.5, h, 1)
    m.compose(p.clone().addScaledVector(n, -0.01), q, s)
    mesh.setMatrixAt(placed, m)
    mesh.setColorAt(placed, col.set(GRASS_COLORS[placed % GRASS_COLORS.length]).offsetHSL(0, 0, (Math.random() - 0.5) * 0.06))
    placed++
  }
  mesh.count = placed
  mesh.frustumCulled = false
  return mesh
}

/** Blades sway in the wind and bend away from the pointer (or a finger). */
function grassMaterial() {
  const uniforms = { uTime: { value: 0 }, uPointer: { value: new THREE.Vector3(99, 0, 99) }, uPush: { value: 0 } }
  const material = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: THREE.DoubleSide, dithering: true })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nuniform float uTime;\nuniform vec3 uPointer;\nuniform float uPush;\nvarying float vBladeH;",
      )
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3(0.0, 1.0, 0.0);")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvBladeH = uv.y;\ntransformed.x *= 1.0 - uv.y * 0.9;")
      .replace(
        "#include <project_vertex>",
        `vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0);
vec3 root = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
float k = uv.y * uv.y;
float gust = sin(uTime * 1.3 + root.x * 0.9 + root.z * 0.5) * 0.6 + sin(uTime * 3.7 + root.x * 4.0) * 0.2;
vec2 away = root.xz - uPointer.xz;
float dist = length(away);
float push = (1.0 - smoothstep(0.05, 0.55, dist)) * uPush;
mvPosition.x += (gust * 0.035 + away.x / max(dist, 1e-3) * push * 0.12) * k;
mvPosition.z += (gust * 0.012 + away.y / max(dist, 1e-3) * push * 0.12) * k;
mvPosition.y -= push * 0.06 * k;
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
      )
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vBladeH;")
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= mix(0.75, 1.3, vBladeH);")
      // Both faces lit like the ground: without this the back faces get a flipped (downward) normal and go black.
      .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal = normalize(vNormal);")
  }
  return Object.assign(material, { userData: { uniforms } })
}

/** Where the pointer ray meets the hill, in the hill's own space (an ellipsoid stands in for it). */
const RIDGE_CENTER = new THREE.Vector3(-1.4, -1.57, -0.9)
const RIDGE_RADII = new THREE.Vector3(10, 1.6, 3)
function pointerOnRidge(ray: THREE.Ray, out: THREE.Vector3) {
  const o = ray.origin.clone().sub(RIDGE_CENTER).divide(RIDGE_RADII)
  const d = ray.direction.clone().divide(RIDGE_RADII)
  const a = d.dot(d)
  const b = 2 * o.dot(d)
  const c = o.dot(o) - 1
  const disc = b * b - 4 * a * c
  if (disc < 0) return false
  const t = (-b - Math.sqrt(disc)) / (2 * a)
  if (t < 0) return false
  out.copy(ray.origin).addScaledVector(ray.direction, t)
  return true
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
    col.copy(base).lerp(light, THREE.MathUtils.smoothstep(n3(v.x * 2, v.y * 2, v.z * 2 + 7), -0.3, 0.5) * 0.35)
    col.lerp(moss, THREE.MathUtils.smoothstep(n3(v.x * 2 + 5, v.y * 2, v.z * 2), 0.0, 0.5) * 0.3)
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

function Grass({
  ridgeGeo,
  count,
  shadows,
  parent,
}: {
  ridgeGeo: THREE.BufferGeometry
  count: number
  shadows: boolean
  parent: React.RefObject<THREE.Group | null>
}) {
  const { camera } = useThree()
  const ray = useMemo(() => new THREE.Raycaster(), [])
  const hit = useMemo(() => new THREE.Vector3(), [])
  const inv = useMemo(() => new THREE.Matrix4(), [])
  const ndc = useMemo(() => new THREE.Vector2(), [])
  const grass = useMemo(() => buildGrass(ridgeGeo, count), [ridgeGeo, count])
  useEffect(
    () => () => {
      grass.geometry.dispose()
      ;(grass.material as THREE.Material).dispose()
      grass.dispose()
    },
    [grass],
  )

  // Wind, and blades part around the pointer for a couple of seconds after it moves.
  useFrame((state) => {
    if (rig.loaded < 1) rig.loaded = 1
    const u = (grass.material as THREE.Material).userData.uniforms
    u.uTime.value = state.clock.elapsedTime
    const recent = !rig.reducedMotion && performance.now() - rig.pointerAt < 2500
    u.uPush.value = THREE.MathUtils.lerp(u.uPush.value, recent ? 1 : 0, 0.08)
    if (recent && parent.current) {
      parent.current.updateMatrixWorld()
      ray.setFromCamera(ndc.set(rig.pointerX, rig.pointerY), camera)
      ray.ray.applyMatrix4(inv.copy(parent.current.matrixWorld).invert())
      ray.ray.direction.normalize()
      if (pointerOnRidge(ray.ray, hit)) u.uPointer.value.lerp(hit, 0.35)
    }
  })

  return <primitive object={grass} receiveShadow={shadows} />
}

function Movediza({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null)
  const pivot = useRef<THREE.Group>(null)
  const phys = useRef({ theta: 0, omega: 0, yaw: 0, tiltX: 0 })
  const lastBump = useRef(0)
  const { viewport, size } = useThree()

  const rockGeo = useMemo(() => buildRock(quality === "high" ? 72 : 36), [quality])
  const granite = useMemo(() => graniteMaterial(), [])
  const ridge = useMemo(() => buildRidge(quality === "high" ? 48 : 24), [quality])

  useEffect(() => () => rockGeo.dispose(), [rockGeo])
  useEffect(() => () => ridge.geo.dispose(), [ridge])
  useEffect(() => () => granite.dispose(), [granite])
  const ground = useMemo(() => groundMaterial(), [])
  useEffect(() => () => ground.dispose(), [ground])

  // Grass grows in after the stone: building and compiling it is the heaviest step, and
  // splitting it off keeps that work out of the first frame's long task.
  const [grassReady, setGrassReady] = useState(false)
  useEffect(() => {
    const go = () => setGrassReady(true)
    if (typeof window.requestIdleCallback !== "function") {
      const t = window.setTimeout(go, 300)
      return () => window.clearTimeout(t)
    }
    const id = window.requestIdleCallback(go, { timeout: 1200 })
    return () => window.cancelIdleCallback(id)
  }, [])

  // The stone drops onto the hill on first load, then rocks from the impact.
  // It waits above the frame until the preloader lifts, so the drop is the first thing you see.
  useEffect(() => {
    if (rig.reducedMotion || rig.landed) return
    rig.drop = 2.4
    let tween: gsap.core.Tween | undefined
    const drop = () => {
      tween = gsap.to(rig, {
        drop: 0,
        duration: 0.95,
        delay: 0.25,
        ease: "power3.in",
        onComplete: () => {
          rig.kick = -0.55
          rig.landed = true
        },
      })
    }
    if (rig.revealed) drop()
    else window.addEventListener("vfc:revealed", drop, { once: true })
    return () => {
      window.removeEventListener("vfc:revealed", drop)
      tween?.kill()
      rig.drop = 0
    }
  }, [])

  useFrame((state, delta) => {
    if (!group.current || !pivot.current) return
    if (rig.loaded < 0.8) rig.loaded = 0.8
    const dt = Math.min(delta, 1 / 30)
    const p = phys.current
    const narrow = size.width < 768
    const vw = viewport.width
    const vh = viewport.height

    // Framing: hero (stone on the right third) and contact (stone returns, a bit more centered).
    const scale = narrow ? Math.min((vh * 0.28) / 1.9, (vw * 0.55) / 2.6) : (vh * 0.36) / 1.9
    // The stone reaches further right (the overhang), so it sits a little left of where it looks centred.
    const heroX = narrow ? vw * 0.0 : vw * 0.2
    const heroY = narrow ? -vh * 0.06 : -vh * 0.12
    const contactX = narrow ? vw * 0.0 : vw * 0.2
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
      // Cursor or finger velocity, plus the phone's tilt where there is a gyroscope.
      const push = -THREE.MathUtils.clamp(rig.pointerVX, -6, 6) * 0.9 - rig.tilt * 1.6
      p.omega += rig.kick
      rig.kick = 0
      p.omega += (-11 * p.theta - 0.9 * p.omega + push + wind) * dt
      p.theta += p.omega * dt
      if (Math.abs(p.theta) > 0.16) {
        // A hard knock against the rock bed: on a phone you feel it.
        const now = performance.now()
        if (Math.abs(p.omega) > 0.6 && now - rig.touchAt < 4000 && now - lastBump.current > 250) {
          lastBump.current = now
          navigator.vibrate?.(Math.min(30, 8 + Math.abs(p.omega) * 6))
        }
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
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0008}
      />
      <directionalLight position={[3.5, 2, -4]} color="#e8a797" intensity={2.2} />

      <mesh geometry={ridge.geo} material={ground} receiveShadow={high} />
      {grassReady && <Grass ridgeGeo={ridge.geo} count={high ? 14000 : 5000} shadows={high} parent={group} />}

      <group ref={pivot}>
        <mesh geometry={rockGeo} material={granite} castShadow={high} receiveShadow={high} />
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
      onCreated={() => {
        if (rig.loaded < 0.5) rig.loaded = 0.5
      }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={onDecline} />
      {quality === "high" && <SoftShadows size={14} samples={10} focus={0.6} />}
      <Movediza quality={quality} />
    </Canvas>
  )
}
