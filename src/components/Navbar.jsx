import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../data/personal.js'

const links = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Education', 'education'], ['Contact', 'contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const header = useRef(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      header.current?.style.setProperty('--scroll-progress', progress)
      const position = window.scrollY + window.innerHeight * .32
      let current = 'home'
      for (const [, id] of links) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top + window.scrollY <= position) current = id
      }
      if (maxScroll > 0 && progress > .995) current = 'contact'
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
  return <header className="site-header" ref={header}>
    <nav className="nav-wrap page-wrap" aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Mahid Wasif, home">MW<span className="brand-dot">.</span></a>
      <div id="mobile-navigation" className={`nav-links ${open ? 'nav-links-open' : ''}`}>
        {links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
        <div className="mobile-social"><a href={personalInfo.github}>GitHub</a><a href={personalInfo.linkedin}>LinkedIn</a></div>
      </div>
      <div className="nav-actions">
        <a className="nav-social" href={personalInfo.github}>GitHub</a>
        <a className="nav-social" href={personalInfo.linkedin}>LinkedIn</a>
        <a className="resume-link" href={personalInfo.resume}>Resume</a>
      </div>
      <button className={`menu-toggle ${open ? 'is-open' : ''}`} type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </nav>
  </header>
}
