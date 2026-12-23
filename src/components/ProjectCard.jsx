export default function ProjectCard({ project }) {
  return <article className="project-entry reveal">
    <div><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p></div>
    <div><p className="project-description">{project.description}</p>
      <p className="project-tools">{project.technologies.join(' · ')}</p>
      {project.github && <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer">GitHub repository</a>}
    </div>
  </article>
}
