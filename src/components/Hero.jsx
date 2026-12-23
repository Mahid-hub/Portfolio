import { useRef } from 'react'
import { personalInfo } from '../data/personal.js'

export default function Hero() {
  const portrait = useRef(null)
  function movePortrait(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    portrait.current?.style.setProperty('--move-x', `${x * 14}px`)
    portrait.current?.style.setProperty('--move-y', `${y * 14}px`)
  }
  function resetPortrait() {
    portrait.current?.style.setProperty('--move-x', '0px')
    portrait.current?.style.setProperty('--move-y', '0px')
  }
  return <section id="home" className="hero hero-editorial">
      <div className="hero-inner page-wrap">
        <div className="hero-copy">
          <h1 aria-label="Mahid Wasif"><span className="hero-line"><span>Mahid</span></span><span className="hero-line"><span>Wasif</span></span></h1>
          <p className="hero-lede">{personalInfo.title}</p>
          <p className="hero-description">Computer Science student building LLM-powered systems, intelligent agents, and full-stack web applications.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View projects</a>
            <a className="button button-secondary" href="#contact">Contact me</a>
          </div>
        </div>
        <div className="hero-art" onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
          <div className="portrait-window" ref={portrait}>
            <img src={personalInfo.profile} alt="Portrait of Mahid Wasif" fetchPriority="high" />
            <div className="portrait-shade" />
          </div>
        </div>
      </div>
    </section>
}
