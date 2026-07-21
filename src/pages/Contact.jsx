import { useState } from 'react'
import PageShell from '../components/PageShell'
import Button from '../components/Button'

function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    setFormState({ ...formState, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('Please complete all fields before sending.')
      return
    }

    setStatus(`Thanks ${formState.name}, your message is ready to go.`)
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <PageShell eyebrow="Contact" title="Say hello to the studio." description="For collaborations, events, or editorial enquiries.">
      <section className="contact-card">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" value={formState.name} onChange={handleChange} type="text" placeholder="Name" />
          <input name="email" value={formState.email} onChange={handleChange} type="email" placeholder="Email" />
          <textarea name="message" value={formState.message} onChange={handleChange} rows="5" placeholder="Message" />
          <Button type="submit">Send enquiry</Button>
        </form>
        <div className="contact-details">
          <p><strong>Email:</strong> hello@auramagazine.com</p>
          <p><strong>Instagram:</strong> @auramagazine</p>
          <p><strong>TikTok:</strong> @auramagazine</p>
          <p><strong>Location:</strong> Tokyo / London / Los Angeles</p>
          {status ? <p className="form-status">{status}</p> : null}
        </div>
      </section>
    </PageShell>
  )
}

export default Contact
