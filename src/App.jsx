import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (preference.matches || !('IntersectionObserver' in window)) return
    const sections = [...document.querySelectorAll('main .reveal')]
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08 })
    sections.forEach((section) => {
      const siblings = [...section.parentElement.children].filter(node => node.classList.contains('reveal'))
      section.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(section), 3) * 60}ms`)
      section.classList.add('scroll-reveal')
      observer.observe(section)
    })
    return () => {
      observer.disconnect()
      sections.forEach((section) => {
        section.classList.remove('scroll-reveal', 'is-visible')
        section.style.removeProperty('--reveal-delay')
      })
    }
  }, [])
  return <><Navbar /><main><Hero /><About /><Skills /><Projects /><Experience /><Education /><Services /><Contact /></main><Footer /></>
}
