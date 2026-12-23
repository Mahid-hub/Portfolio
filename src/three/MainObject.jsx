import { forwardRef, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const stageX = [1.72, -1.68, 1.72, -1.68, 1.72, -1.68, 1.72, 1.48]
const networkPoints = [[-1, .6], [-.48, .94], [.34, .88], [.94, .45], [.98, -.4], [.3, -.84], [-.58, -.82], [-1, -.18]]
const metallic = (color, metalness = .82, roughness = .24) => new THREE.MeshPhysicalMaterial({ color, metalness, roughness, clearcoat: .8, clearcoatRoughness: .18, transparent: true, opacity: 1, depthWrite: false })

function createStageMaterials() {
  return Array.from({ length: 8 }, () => ({
    chrome: metallic('#bdc8d4', .93, .18), cyan: metallic('#22d3ee', .6, .28), violet: metallic('#8b5cf6', .66, .24),
    dark: metallic('#142236', .72, .34), pale: metallic('#e1faff', .8, .2),
  }))
}

const Rod = forwardRef(function Rod({ a, b, material, thickness = .012 }, ref) {
  const dx = b[0] - a[0], dy = b[1] - a[1]
  return <mesh ref={ref} position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]} rotation={[0, 0, -Math.atan2(dx, dy)]} material={material}>
    <boxGeometry args={[thickness, Math.hypot(dx, dy), thickness]} />
  </mesh>
})

function CodeSlab({ position, scale, material, tone }) {
  return <group position={position}>
    <mesh material={material}><boxGeometry args={scale} /></mesh>
    {[.21, .035, -.14].map((y, i) => <mesh key={i} position={[-scale[0] * .15, y, scale[2] / 2 + .008]} material={i === 1 ? tone : material}>
      <boxGeometry args={[scale[0] * [.48, .7, .57][i], .016, .009]} />
    </mesh>)}
  </group>
}

export default function MainObject({ target }) {
  const root = useRef()
  const stages = useRef([])
  const progress = useRef(0)
  const orbitRefs = useRef([])
  const skillLinks = useRef([])
  const skillNodes = useRef([])
  const workspaceLeft = useRef()
  const workspaceRight = useRef()
  const projectLeft = useRef()
  const projectRight = useRef()
  const timelineLine = useRef()
  const timelineMilestone = useRef()
  const educationSteps = useRef([])
  const capabilityLinks = useRef([])
  const capabilityNodes = useRef([])
  const contactLeft = useRef()
  const contactRight = useRef()
  const reduced = useRef(false)
  const { size } = useThree()
  const materials = useMemo(createStageMaterials, [])
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { reduced.current = preference.matches }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useEffect(() => () => materials.flatMap(Object.values).forEach((material) => material.dispose()), [materials])

  useFrame((state, delta) => {
    if (!root.current) return
    const ease = reduced.current ? 1 : 1 - Math.exp(-delta * 3)
    progress.current += (target.current.progress - progress.current) * ease
    root.current.rotation.y = reduced.current ? 0 : state.pointer.x * .045
    root.current.rotation.x = reduced.current ? 0 : state.pointer.y * .035
    const compact = size.width < 850
    const mobileScale = size.width < 600 ? .52 : compact ? .7 : 1
    for (let i = 0; i < 8; i++) {
      const stage = stages.current[i]
      if (!stage) continue
      const amount = Math.max(0, 1 - Math.abs(progress.current - i))
      stage.visible = amount > .008
      const x = compact ? 1.55 : stageX[i]
      stage.position.set(x, (1 - amount) * -.09, 0)
      stage.scale.setScalar((.91 + amount * .09) * mobileScale)
      stage.rotation.y = reduced.current ? 0 : state.pointer.x * .035
      for (const material of Object.values(materials[i])) material.opacity = amount
    }
    if (skillLinks.current) skillLinks.current.forEach((link, i) => { if (link) link.scale.y = Math.max(.01, Math.min(1, (progress.current - 1.5) * 2 - i * .035)) })
    if (skillNodes.current) skillNodes.current.forEach((node, i) => {
      if (!node) return
      const appear = Math.max(.04, Math.min(1, (progress.current - 1.45) * 4 - i * .05))
      node.scale.setScalar(appear)
    })
    if (workspaceLeft.current) workspaceLeft.current.position.x = -1.45 + Math.max(0, Math.min(1, progress.current - .15)) * .57
    if (workspaceRight.current) workspaceRight.current.position.x = 1.45 - Math.max(0, Math.min(1, progress.current - .3)) * .62
    if (projectLeft.current) projectLeft.current.position.x = -1.36 + Math.max(0, Math.min(1, (progress.current - 2.4) * 1.7)) * .6
    if (projectRight.current) projectRight.current.position.x = 1.36 - Math.max(0, Math.min(1, (progress.current - 2.4) * 1.7)) * .62
    if (timelineLine.current) timelineLine.current.scale.y = Math.max(.03, Math.min(1, (progress.current - 3.7) * 3.2))
    if (timelineMilestone.current) timelineMilestone.current.scale.setScalar(.75 + Math.max(0, Math.min(1, (progress.current - 3.92) * 3)) * .25)
    educationSteps.current.forEach((step, i) => { if (step) step.position.y = [-.43, -.22, .02][i] - (1 - Math.max(0, Math.min(1, (progress.current - 4.55) * 3.3 - i * .12))) * .24 })
    capabilityLinks.current.forEach((link) => { if (link) link.scale.y = Math.max(.03, Math.min(1, (progress.current - 5.65) * 3)) })
    capabilityNodes.current.forEach((node, i) => { if (node) node.scale.setScalar(Math.max(.02, Math.min(1, (progress.current - 5.55) * 3 - i * .07))) })
    if (contactLeft.current) contactLeft.current.position.x = -.38 + Math.max(0, Math.min(1, (progress.current - 6.55) * 2.2)) * .14
    if (contactRight.current) contactRight.current.position.x = .38 - Math.max(0, Math.min(1, (progress.current - 6.55) * 2.2)) * .14
    if (!reduced.current) orbitRefs.current.forEach((orbit, i) => { if (orbit) orbit.rotation.y += delta * [.035, -.022, .014][i] })
  })

  return <group ref={root}>
    {/* Hero: the AI core, cradled by three orbital paths. */}
    <group ref={(node) => { stages.current[0] = node }}>
      <mesh material={materials[0].chrome}><sphereGeometry args={[.7, 48, 48]} /></mesh>
      <group ref={(node) => { orbitRefs.current[0] = node }}><mesh rotation={[1.03, .12, -.32]} material={materials[0].cyan}><torusGeometry args={[1.04, .012, 8, 120]} /></mesh></group>
      <group ref={(node) => { orbitRefs.current[1] = node }}><mesh rotation={[.35, .9, .2]} material={materials[0].violet}><torusGeometry args={[1.24, .009, 8, 120]} /></mesh></group>
      <group ref={(node) => { orbitRefs.current[2] = node }}><mesh rotation={[1.5, -.5, .8]} material={materials[0].chrome}><torusGeometry args={[1.42, .006, 8, 120]} /></mesh></group>
      <pointLight position={[-1.5, 1.3, 1.4]} color="#22d3ee" intensity={2.6} distance={5} />
      <pointLight position={[1.3, -.8, -1]} color="#8b5cf6" intensity={1.9} distance={4} />
    </group>

    {/* About: a compact monitor and layered, abstract code panels. */}
    <group ref={(node) => { stages.current[1] = node }}>
      <group position={[0, .12, 0]}>
        <mesh position={[0, .1, 0]} material={materials[1].chrome}><boxGeometry args={[1.5, .94, .07]} /></mesh>
        <mesh position={[0, .1, .044]} material={materials[1].dark}><boxGeometry args={[1.38, .81, .018]} /></mesh>
        <CodeSlab position={[-.08, .12, .06]} scale={[.65, .56, .025]} material={materials[1].dark} tone={materials[1].cyan} />
        <mesh position={[0, -.45, -.03]} material={materials[1].chrome}><boxGeometry args={[.12, .17, .1]} /></mesh>
        <mesh position={[0, -.55, .02]} material={materials[1].pale}><boxGeometry args={[.66, .04, .3]} /></mesh>
        <group ref={workspaceRight} position={[1.45, .3, -.1]}><CodeSlab position={[0, 0, 0]} scale={[.48, .63, .045]} material={materials[1].violet} tone={materials[1].pale} /></group>
        <group ref={workspaceLeft} position={[-1.45, -.05, -.18]}><CodeSlab position={[0, 0, 0]} scale={[.4, .48, .04]} material={materials[1].cyan} tone={materials[1].pale} /></group>
      </group>
    </group>

    {/* Skills: a connected graph around a central engineering hub. */}
    <group ref={(node) => { stages.current[2] = node }}>
      {networkPoints.map(([x, y], i) => <Rod key={`link-${i}`} ref={(node) => { skillLinks.current[i] = node }} a={[0, 0, 0]} b={[x, y, 0]} material={materials[2].cyan} thickness={.009} />)}
      {networkPoints.map(([x, y], i) => <mesh key={`node-${i}`} ref={(node) => { skillNodes.current[i] = node }} position={[x, y, .025]} material={i % 3 === 0 ? materials[2].violet : materials[2].chrome}><sphereGeometry args={[.075, 16, 16]} /></mesh>)}
      <mesh position={[0, 0, .06]} material={materials[2].pale}><icosahedronGeometry args={[.24, 2]} /></mesh>
      <mesh rotation={[0, 0, .24]} material={materials[2].violet}><torusGeometry args={[1.1, .009, 8, 100]} /></mesh>
    </group>

    {/* Projects: three assembled interface panels, angled like a product stack. */}
    <group ref={(node) => { stages.current[3] = node }}>
      <CodeSlab position={[0, 0, .06]} scale={[1.38, .92, .06]} material={materials[3].chrome} tone={materials[3].cyan} />
      <mesh position={[0, .13, .11]} material={materials[3].dark}><boxGeometry args={[1.25, .62, .018]} /></mesh>
      <CodeSlab position={[-.15, .16, .13]} scale={[.56, .51, .014]} material={materials[3].dark} tone={materials[3].violet} />
      <mesh position={[.46, .13, .16]} material={materials[3].cyan}><boxGeometry args={[.42, .5, .02]} /></mesh>
      <group ref={projectRight} position={[1.36, -.27, -.04]}><CodeSlab position={[0, 0, 0]} scale={[.62, .42, .05]} material={materials[3].violet} tone={materials[3].pale} /></group>
      <group ref={projectLeft} position={[-1.36, -.35, -.16]}><CodeSlab position={[0, 0, 0]} scale={[.46, .55, .045]} material={materials[3].dark} tone={materials[3].cyan} /></group>
    </group>

    {/* Experience: one editable career track, with a single active milestone. */}
    <group ref={(node) => { stages.current[4] = node }}>
      <mesh ref={timelineLine} position={[0, 0, 0]} material={materials[4].chrome}><cylinderGeometry args={[.012, .012, 2.15, 12]} /></mesh>
      <mesh ref={timelineMilestone} position={[0, .28, .04]} rotation={[Math.PI / 2, 0, 0]} material={materials[4].cyan}><torusGeometry args={[.19, .018, 10, 48]} /></mesh>
      <mesh position={[0, .28, .02]} material={materials[4].pale}><sphereGeometry args={[.065, 20, 20]} /></mesh>
    </group>

    {/* Education: simple ascending structures suggesting a learning path. */}
    <group ref={(node) => { stages.current[5] = node }}>
      {[[-.72, -.43, .35, .6], [0, -.22, .43, 1.03], [.72, .02, .5, 1.5]].map(([x, y, w, h], i) => <mesh key={i} ref={(node) => { educationSteps.current[i] = node }} position={[x, y, 0]} material={i === 2 ? materials[5].cyan : materials[5].chrome}><boxGeometry args={[w, h, .22]} /></mesh>)}
      <mesh position={[0, -.78, 0]} material={materials[5].dark}><boxGeometry args={[2.15, .08, .48]} /></mesh>
    </group>

    {/* Capabilities: four clear nodes joined through a central hub. */}
    <group ref={(node) => { stages.current[6] = node }}>
      {[[0, .9], [.9, 0], [0, -.9], [-.9, 0]].map(([x, y], i) => <Rod key={`cap-link-${i}`} ref={(node) => { capabilityLinks.current[i] = node }} a={[0, 0, 0]} b={[x, y, 0]} material={materials[6].cyan} thickness={.014} />)}
      {[[0, .9], [.9, 0], [0, -.9], [-.9, 0]].map(([x, y], i) => <mesh key={`cap-node-${i}`} ref={(node) => { capabilityNodes.current[i] = node }} position={[x, y, .05]} material={i === 1 || i === 3 ? materials[6].violet : materials[6].chrome}><octahedronGeometry args={[.2, 1]} /></mesh>)}
      <mesh position={[0, 0, .09]} material={materials[6].pale}><sphereGeometry args={[.24, 24, 24]} /></mesh>
    </group>

    {/* Contact: two clean rings ease toward a shared center. */}
    <group ref={(node) => { stages.current[7] = node }}>
      <mesh ref={contactLeft} position={[-.38, 0, 0]} rotation={[.18, .32, .4]} material={materials[7].chrome}><torusGeometry args={[.61, .035, 12, 80]} /></mesh>
      <mesh ref={contactRight} position={[.38, 0, .04]} rotation={[-.18, -.32, -.4]} material={materials[7].cyan}><torusGeometry args={[.61, .024, 12, 80]} /></mesh>
      <pointLight position={[0, 0, 1.5]} color="#22d3ee" intensity={1.4} distance={3} />
    </group>
  </group>
}
