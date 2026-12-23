import skills from '../data/skills.js'

export default function Skills() {
  return <section id="skills" className="section section-alt"><div className="page-wrap">
    <div className="section-heading reveal"><h2>Skills</h2></div>
    <dl className="skills-listing">{skills.map(({ category, items }) => <div className="reveal" key={category}>
      <dt>{category}</dt><dd>{items.join(', ')}</dd>
    </div>)}</dl>
  </div></section>
}
