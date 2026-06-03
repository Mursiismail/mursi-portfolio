import { ChevronUp, Github, Linkedin, Mail } from 'lucide-react'
import { socialLinks } from '../data/skills.js'

const DARK = '#0f0f0f'
const Y    = '#FCFC74'
const SOCIAL_ICONS = { Github, Linkedin, Mail }

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      className="relative py-10 px-6"
      style={{ background: DARK, color: Y }}
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-sm" style={{ fontFamily: 'var(--font-inter)', opacity: 0.55 }}>
          © 2026 Mursi — Cloud Engineer
        </span>

        <div className="flex gap-4">
          {socialLinks.map(({ href, label, icon }) => {
            const Ic = SOCIAL_ICONS[icon]
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: 'rgba(252,252,116,0.1)', color: Y }}
              >
                <Ic size={18} />
              </a>
            )
          })}
        </div>

        <button
          onClick={scrollTop}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105"
          style={{ background: 'rgba(252,252,116,0.1)', color: Y, fontFamily: 'var(--font-inter)', border: 'none', cursor: 'pointer' }}
          aria-label="Back to top"
        >
          <ChevronUp size={16} /> Top
        </button>
      </div>
    </footer>
  )
}
