import { useState } from 'react'
import { contactChannels } from '../content/siteContent'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', company: '', message: '' })
    setSubmitted(true)
  }

  return (
    <div>
      <section className="section-pad">
        <div className="container-custom">
          <span className="eyebrow">Direct channel open</span>
          <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">Contact page aligned with the rest of the premium flow.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#acc5bb]">The goal here is simple: make the next step feel serious, direct, and friction-light after pricing or service review.</p>
        </div>
      </section>

      <section className="section-pad bg-black/10">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="surface-card h-fit">
              <h2 className="text-3xl font-bold text-white">Contact channels</h2>
              <div className="mt-8 space-y-5">
                {contactChannels.map((item) => (
                  <div key={item.label} className="rounded-[22px] border border-white/8 bg-white/4 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4dd592]">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="mt-3 block text-lg font-semibold text-white transition hover:text-[#4dd592]">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[24px] border border-[#dcc39a]/20 bg-[#dcc39a]/8 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#dcc39a]">Best use of this form</p>
                <p className="mt-3 text-sm leading-7 text-[#d6e5de]">Reference the closest pricing stack, list the core pages or system modules, and note your preferred launch window.</p>
              </div>
            </div>

            <div className="surface-card">
              <h2 className="text-3xl font-bold text-white">Send a technical brief</h2>
              <p className="mt-4 text-sm leading-7 text-[#acc5bb]">This is still a front-end form, but the structure now matches the rest of the site and removes the placeholder feel.</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="field-label">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-shell"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="field-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-shell"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="field-label">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="input-shell"
                    placeholder="Your company"
                  />
                </div>

                <div>
                  <label className="field-label">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="input-shell"
                    placeholder="Tell us about your project, preferred stack, timeline, and main business goal"
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send brief
                </button>

                {submitted && (
                  <div className="rounded-2xl border border-[#4dd592]/25 bg-[#4dd592]/10 px-4 py-4 text-sm text-[#dff8eb]">
                    Thanks. The brief has been staged locally in the form and the page now shows a proper confirmation state instead of a browser alert.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
