import { education } from '../data/career.js'

export default function Education() {
  return <section id="education" className="section page-wrap">
    <div className="section-heading reveal"><h2>Education</h2></div>
    <div className="career-list">{education.map(item => <article className="education-card reveal" key={item.degree}>
      <div className="education-main"><h3>{item.degree}</h3><p>{item.school} · {item.location}</p></div>
      <div className="education-date">{item.dates}</div>
    </article>)}</div>
  </section>
}
