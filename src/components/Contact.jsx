import { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
    const json = await res.json()
    setStatus(json.success ? 'Message sent successfully!' : 'Something went wrong. Try again.')
    if (json.success) e.target.reset()
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-text">Feel free to reach out for collaborations or just a friendly hello.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="hidden" name="access_key" value="827cb977-b577-4c84-b8e6-f0301189a992" />
          <input type="hidden" name="subject" value="New Contact Message from Portfolio" />
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your Name" required className="cursor-target" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Your Email" required className="cursor-target" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="4" placeholder="Your Message" required className="cursor-target" />
          </div>
          <button type="submit" className="btn primary-btn cursor-target">Send Message</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}
