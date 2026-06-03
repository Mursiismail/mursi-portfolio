import { Github, ExternalLink } from 'lucide-react'
import Section      from './ui/Section.jsx'
import SectionTitle from './ui/SectionTitle.jsx'
import Card         from './ui/Card.jsx'
import Icon         from './ui/IconResolver.jsx'
import { projects } from '../data/projects.js'

const DARK = '#0f0f0f'
const Y    = '#FCFC74'

export default function Projects() {
  return (
    <Section id="projects" style={{ paddingTop: '2.5rem', paddingBottom: '5rem' }}>
      <SectionTitle eyebrow="What I Build" title="Projects" />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <Card key={p.id} className="flex flex-col group">
            {/* Icon */}
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
              style={{ background: DARK, color: Y }}
            >
              <Icon name={p.icon} size={22} />
            </div>

            <h3
              className="text-base font-bold mb-2"
              style={{ fontFamily: 'var(--font-clash)', fontWeight: 700, color: DARK }}
            >
              {p.title}
            </h3>

            <p
              className="text-sm leading-relaxed mb-4 flex-1"
              style={{ fontFamily: 'var(--font-inter)', color: 'rgba(0,0,0,0.6)' }}
            >
              {p.desc}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                  style={{ background: 'rgba(0,0,0,0.07)', color: 'rgba(0,0,0,0.55)', fontFamily: 'var(--font-inter)' }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-2.5 mt-auto">
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                style={{ background: DARK, color: Y, fontFamily: 'var(--font-inter)' }}
              >
                <Github size={13} /> Code
              </a>
              {p.demo ? (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105"
                  style={{ background: 'transparent', color: DARK, border: '1.5px solid rgba(0,0,0,0.2)', fontFamily: 'var(--font-inter)' }}
                >
                  <ExternalLink size={13} /> Demo
                </a>
              ) : (
                <span
                  className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl"
                  style={{ background: 'transparent', color: 'rgba(0,0,0,0.28)', border: '1.5px solid rgba(0,0,0,0.1)', fontFamily: 'var(--font-inter)', cursor: 'default' }}
                >
                  <ExternalLink size={13} /> Demo
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
