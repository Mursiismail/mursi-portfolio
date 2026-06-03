import { useState } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import Section      from './ui/Section.jsx'
import SectionTitle from './ui/SectionTitle.jsx'
import Card         from './ui/Card.jsx'
import { socialLinks } from '../data/skills.js'

const DARK = '#0f0f0f'
const Y    = '#FCFC74'
const SOCIAL_ICONS = { Github, Linkedin, Mail }

const inputStyle = {
  width:        '100%',
  padding:      '0.875rem 1rem',
  borderRadius: '0.75rem',
  border:       '1.5px solid rgba(0,0,0,0.12)',
  background:   'rgba(255,255,255,0.5)',
  fontFamily:   'var(--font-inter)',
  fontSize:     '0.9rem',
  color:         DARK,
  outline:      'none',
  transition:   'border-color 0.2s',
}

const INITIAL_FORM = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [sent, setSent] = useState(false)

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSent(true)
    setForm(INITIAL_FORM)
    setTimeout(() => setSent(false), 4000)
  }

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  return (
    <Section id="contact" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
      <SectionTitle eyebrow="Get In Touch" title="Contact" />

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left: description + social links */}
        <div>
          <p
            className="text-base mb-7 leading-relaxed"
            style={{ fontFamily: 'var(--font-inter)', color: 'rgba(0,0,0,0.62)' }}
          >
            Have a cloud challenge? Let's talk infrastructure, automation, or just cloud nerd stuff.
            I'm always open to new opportunities and collaborations.
          </p>

          <div className="flex flex-col gap-4">
            {socialLinks.map(({ label, href, icon }) => {
              const Ic = SOCIAL_ICONS[icon]
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                    style={{ background: DARK, color: Y }}
                  >
                    <Ic size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(0,0,0,0.38)', fontFamily: 'var(--font-inter)' }}>{label}</div>
                    <div className="text-sm font-semibold" style={{ color: DARK, fontFamily: 'var(--font-inter)' }}>{href.replace('mailto:', '')}</div>
                  </div>
                </a>
              )
            })}
          </div>
        </div>

        {/* Right: form */}
        <Card hover={false}>
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'var(--font-inter)' }}>Name</label>
              <input style={inputStyle} placeholder="Your name" value={form.name} onChange={update('name')} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'var(--font-inter)' }}>Email</label>
              <input type="email" style={inputStyle} placeholder="your@email.com" value={form.email} onChange={update('email')} />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'var(--font-inter)' }}>Message</label>
              <textarea rows={4} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Tell me about your project..." value={form.message} onChange={update('message')} />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
              style={{ background: DARK, color: Y, fontFamily: 'var(--font-inter)', border: 'none', cursor: 'pointer' }}
            >
              {sent ? '✓ Message Sent!' : 'Send Message'}
            </button>
          </div>
        </Card>
      </div>
    </Section>
  )
}
