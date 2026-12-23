import { personalInfo } from '../data/personal.js'
import { experience, education } from '../data/career.js'
import projects from '../data/projects.js'
import skills from '../data/skills.js'

export default function Resume() {
  return <div className="resume-page">
    <div className="resume-actions"><a href="/">← Portfolio</a><button type="button" onClick={() => window.print()}>Print / Save PDF</button></div>
    <article className="resume-sheet">
      <header><h1>{personalInfo.name}</h1><p>{personalInfo.title}</p>
        <div className="resume-contacts"><a href={personalInfo.email}>{personalInfo.emailAddress}</a><a href={personalInfo.phoneLink}>{personalInfo.phone}</a><a href={personalInfo.linkedin}>LinkedIn</a><a href={personalInfo.github}>GitHub</a><span>{personalInfo.location}</span></div>
      </header>
      <section><h2>Summary</h2><p>Computer Science student and AI Engineering Intern building LLM-powered applications, RAG pipelines, intelligent agents, and full-stack web solutions.</p></section>
      <section><h2>Technical skills</h2>{skills.map(group => <p key={group.category}><strong>{group.category}:</strong> {group.items.join(', ')}</p>)}</section>
      <section><h2>Experience</h2>{experience.map(role => <div className="resume-entry" key={role.role}><h3>{role.role} · {role.company}</h3><p>{role.dates}</p><ul>{role.contributions.map(item => <li key={item}>{item}</li>)}</ul></div>)}</section>
      <section><h2>Education</h2>{education.map(item => <div className="resume-entry" key={item.degree}><h3>{item.degree}</h3><p>{item.school} · {item.location} · {item.dates}</p></div>)}</section>
      <section><h2>Projects</h2>{projects.map(project => <div className="resume-entry" key={project.title}><h3>{project.title} – {project.subtitle}</h3><p>{project.description}</p><p><strong>Technologies:</strong> {project.technologies.join(', ')}</p>{project.github && <a href={project.github}>{project.github}</a>}</div>)}</section>
    </article>
  </div>
}
