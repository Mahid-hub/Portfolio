import { personalInfo } from '../data/personal.js'

export default function Contact() {
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')}\nEmail: ${data.get('email')}`)
    window.location.href = `${personalInfo.email}?subject=${subject}&body=${body}`
  }
  return <section id="contact" className="section page-wrap contact-section"><div className="contact-grid">
    <div className="contact-copy reveal"><h2>Contact</h2>
      <p>For project enquiries or opportunities, you can reach me here.</p>
      <div className="contact-details">
        <a href={personalInfo.email}><span>Email</span>{personalInfo.emailAddress}</a>
        <a href={personalInfo.phoneLink}><span>Phone</span>{personalInfo.phone}</a>
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span>Mahid-hub</a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span>Mahid Wasif</a>
      </div>
    </div>
    <form className="contact-form reveal" onSubmit={handleSubmit}>
      <label htmlFor="name">Name<input id="name" name="name" autoComplete="name" placeholder="Your name" required /></label>
      <label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      <label htmlFor="message">Message<textarea id="message" name="message" rows="4" placeholder="What would you like to talk about?" required /></label>
      <button type="submit" className="button button-primary">Open email draft</button>
      <p className="form-note">Opens your email app with the message ready to send.</p>
    </form>
  </div></section>
}
