import projects from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return <section id="projects" className="section page-wrap">
    <div className="section-heading reveal"><h2>Projects</h2></div>
    <div className="project-list">{projects.map(project => <ProjectCard project={project} key={project.title} />)}</div>
  </section>
}
