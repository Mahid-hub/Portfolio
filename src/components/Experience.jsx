import { experience } from '../data/career.js'

export default function Experience() {
  return <section id="experience" className="section section-alt"><div className="page-wrap">
    <div className="section-heading reveal"><h2>Experience</h2></div>
    <div className="career-list">{experience.map(role => <article className="timeline-entry reveal" key={role.role}>
      <div className="timeline-marker" aria-hidden="true" />
      <div className="timeline-date">{role.dates}</div>
      <div className="timeline-content">
        <h3>{role.role}</h3><p className="entry-company">{role.company}</p>
        <ul className="entry-list">{role.contributions.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </article>)}</div>
  </div></section>
}
