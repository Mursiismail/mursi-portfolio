import { CheckCircle } from 'lucide-react'
import Section             from './ui/Section.jsx'
import SectionTitle        from './ui/SectionTitle.jsx'
import Card                from './ui/Card.jsx'
import Icon                from './ui/IconResolver.jsx'
import { certifications }  from '../data/certifications.js'

const DARK = '#0f0f0f'
const Y    = '#FCFC74'

export default function Certifications() {
  return (
    <Section id="certifications" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
      <SectionTitle eyebrow="Credentials" title="Certifications" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((c) => (
          <Card key={c.id} className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: DARK, color: Y }}
            >
              <Icon name={c.icon} size={20} />
            </div>

            <div>
              <h3
                className="text-sm font-bold mb-1 leading-snug"
                style={{ fontFamily: 'var(--font-clash)', fontWeight: 700, color: DARK }}
              >
                {c.name}
              </h3>
              <p
                className="text-xs mb-1.5"
                style={{ fontFamily: 'var(--font-inter)', color: 'rgba(0,0,0,0.48)' }}
              >
                {c.body}
              </p>
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold"
                style={{ background: 'rgba(0,0,0,0.07)', color: 'rgba(0,0,0,0.52)', fontFamily: 'var(--font-inter)' }}
              >
                <CheckCircle size={10} /> {c.level}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
