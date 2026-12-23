const services = [
  ['AI applications', 'Build applications that integrate language models and custom tools.'],
  ['Retrieval systems', 'Implement semantic and hybrid search for RAG applications.'],
  ['Full-stack development', 'Build responsive React interfaces and connect them to backend APIs.'],
  ['Agent workflows', 'Develop agents for research, information retrieval, and automation.'],
]

export default function Services() {
  return <section id="services" className="section section-alt"><div className="page-wrap">
    <div className="section-heading reveal"><h2>What I do</h2></div>
    <div className="service-list">{services.map(([title, description]) => <article className="reveal" key={title}>
      <h3>{title}</h3><p>{description}</p>
    </article>)}</div>
  </div></section>
}
