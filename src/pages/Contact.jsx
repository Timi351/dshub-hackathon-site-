import { useState } from 'react'

const FIELDS = [
  { name: 'name', label: 'Your name', type: 'input' },
  { name: 'email', label: 'Email', type: 'input' },
  { name: 'message', label: 'Message', type: 'textarea' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Wire this up to your backend or a service like Formspree
    console.log('Contact form submitted:', form)
    setSent(true)
  }

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Get in touch</span>
          <h2>Say hello, or ask how to help</h2>
          <p>Fill this out and we\u2019ll get back to you within a couple of days.</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {FIELDS.map(({ name, label, type }) => (
            <div className="field" key={name}>
              <label htmlFor={name}>{label}</label>
              {type === 'textarea' ? (
                <textarea
                  id={name}
                  name={name}
                  rows={5}
                  value={form[name]}
                  onChange={handleChange}
                  required
                />
              ) : (
                <input
                  id={name}
                  name={name}
                  type={name === 'email' ? 'email' : 'text'}
                  value={form[name]}
                  onChange={handleChange}
                  required
                />
              )}
            </div>
          ))}

          <button type="submit" className="btn btn-primary">
            Send message
          </button>

          {sent && <p style={{ color: 'var(--moss)' }}>Thanks — message sent.</p>}
        </form>
      </div>
    </section>
  )
}
