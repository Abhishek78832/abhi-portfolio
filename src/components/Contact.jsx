import { useState } from 'react'
import { Github, Linkedin, Mail, Send, Twitter } from 'lucide-react'
import { contact, profile } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import '../styles/contact.css'

const ICONS = { github: Github, linkedin: Linkedin, twitter: Twitter }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Web3Forms access key comes from the .env file (VITE_WEB3FORMS_KEY).
// It is a public key: it only lets people send messages TO your inbox.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  // status: 'idle' | 'sending' | 'success' | 'error'
  const [status, setStatus] = useState('idle')
  // Hidden spam-trap field: real visitors never see or fill it
  const [botcheck, setBotcheck] = useState(false)

  const update = (field) => (event) => {
    setForm((f) => ({ ...f, [field]: event.target.value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  const validate = () => {
    const found = {}
    if (!form.name.trim()) found.name = 'Enter your name.'
    if (!EMAIL_PATTERN.test(form.email.trim())) found.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) found.message = 'Write at least 10 characters.'
    return found
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    // Bots tick the hidden checkbox: pretend it worked, send nothing
    if (botcheck) {
      setStatus('success')
      return
    }

    if (!ACCESS_KEY) {
      console.error('Missing VITE_WEB3FORMS_KEY. Add it to your .env file.')
      setStatus('error')
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${form.name.trim()}`,
          from_name: 'Portfolio Contact Form',
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          botcheck: '',
        }),
      })
      const data = await response.json()

      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const noteText = {
    idle: `Your message goes straight to ${profile.name}'s inbox.`,
    sending: 'Sending your message...',
    success: 'Message sent! Thank you, I will get back to you soon.',
    error: `Could not send your message. Please try again or email ${contact.email} directly.`,
  }[status]

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <SectionHeading title="Contact">
          Looking for a security intern or junior analyst? Send me a message.
        </SectionHeading>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <a className="contact-email" href={`mailto:${contact.email}`}>
              <Mail size={20} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>

            <ul className="social-list">
              {contact.links.map((link) => {
                const Icon = ICONS[link.key]
                return (
                  <li key={link.key}>
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      <Icon size={20} aria-hidden="true" />
                      <span>
                        <strong>{link.label}</strong>
                        <small>{link.handle}</small>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <label>
                Your name
                <input type="text" value={form.name} onChange={update('name')} autoComplete="name"
                  disabled={status === 'sending'}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
                {errors.name && <span id="err-name" className="field-error" role="alert">{errors.name}</span>}
              </label>

              <label>
                Email address
                <input type="email" value={form.email} onChange={update('email')} autoComplete="email"
                  disabled={status === 'sending'}
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} />
                {errors.email && <span id="err-email" className="field-error" role="alert">{errors.email}</span>}
              </label>

              <label>
                Message
                <textarea rows="5" value={form.message} onChange={update('message')}
                  disabled={status === 'sending'}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined} />
                {errors.message && <span id="err-message" className="field-error" role="alert">{errors.message}</span>}
              </label>

              {/* Hidden spam trap (honeypot) */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                <Send size={18} aria-hidden="true" />
                {status === 'sending' ? ' Sending...' : ' Send message'}
              </button>

              <p className="form-note" role="status">{noteText}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
