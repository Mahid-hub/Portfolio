import { Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MainObject from './MainObject.jsx'

gsap.registerPlugin(ScrollTrigger)

function SceneController({ target }) {
  const { current } = target
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
    const ids = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'services', 'contact']
    let anchors = []
    const measure = () => {
      anchors = ids.map((id) => document.getElementById(id)).filter(Boolean).map((section) => {
        const rect = section.getBoundingClientRect()
        return rect.top + window.scrollY + Math.min(rect.height * .45, window.innerHeight * .45)
      })
    }
    measure()
    const trigger = ScrollTrigger.create({
      trigger: 'main', start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
      onRefresh: measure,
      onUpdate: (self) => {
        const cursor = window.scrollY + window.innerHeight * .5
        let index = 0
        while (index < anchors.length - 2 && cursor > anchors[index + 1]) index++
        const distance = anchors[index + 1] - anchors[index] || 1
        current.progress = index + THREE.MathUtils.clamp((cursor - anchors[index]) / distance, 0, 1)
      },
    })
    const context = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((node) => gsap.fromTo(node, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: node, start: 'top 88%', once: true } }))
    })
    return () => { trigger.kill(); context.revert() }
  }, [current])
  return null
}

export default function Scene() {
  const target = useRef({ progress: 0 })
  return <div className="scene-layer" aria-hidden="true">
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.4], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }} fallback={<div className="scene-fallback" />}>
      <ambientLight intensity={.65} /><directionalLight position={[4, 5, 5]} intensity={2.3} color="#f8fdff" /><directionalLight position={[-4, 1, -3]} intensity={1.8} color="#8b5cf6" />
      <Suspense fallback={null}><Environment resolution={128}><Lightformer form="rect" intensity={3} color="#d9fbff" scale={[5, 2, 1]} position={[-2, 3, 3]} /><Lightformer form="ring" intensity={2} color="#7657cf" scale={3} position={[3, -1, -2]} /></Environment><MainObject target={target} /></Suspense>
      <SceneController target={target} />
    </Canvas>
  </div>
}
