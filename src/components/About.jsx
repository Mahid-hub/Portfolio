import { personalInfo } from '../data/personal.js'

export default function About() {
  return <section id="about" className="section page-wrap">
    <div className="section-heading reveal"><h2>About me</h2></div>
    <div className="about-grid">
      <div className="about-copy reveal">
        <p className="large-copy">I’m a Computer Science student and AI Engineering Intern working on AI applications and full-stack web development.</p>
        <p>At Hubble42, I’ve worked on retrieval pipelines, multi-agent research workflows, and LLM evaluation. My earlier front-end internship focused on React interfaces and REST API integration.</p>
        <p>I’m currently studying Computer Science at the University of Central Punjab in Lahore.</p>
      </div>
      <dl className="about-details reveal">
        <div><dt>Based in</dt><dd>{personalInfo.location}</dd></div>
        <div><dt>Currently</dt><dd>AI Engineering Intern at Hubble42</dd></div>
        <div><dt>Studying</dt><dd>BS Computer Science, UCP</dd></div>
      </dl>
    </div>
  </section>
}
