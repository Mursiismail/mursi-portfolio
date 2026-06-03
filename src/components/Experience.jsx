import Section      from './ui/Section.jsx'
import SectionTitle from './ui/SectionTitle.jsx'
import Card         from './ui/Card.jsx'
import { timeline } from '../data/experience.js'

const DARK = '#0f0f0f'
const Y    = '#FCFC74'

export default function Experience() {
  return (
    <Section id="experience" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
      <SectionTitle eyebrow="My Journey" title="Experience" />

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
          style={{ background: 'rgba(0,0,0,0.1)' }}
        />

        <div className="flex flex-col gap-6">
          {timeline.map((item, i) => (
            <div key={item.id} className="md:pl-20 relative">
              {/* Timeline dot */}
              <div
                className="absolute left-4 top-6 w-4 h-4 rounded-full border-2 hidden md:block"
                style={{
                  background:   item.current ? DARK : Y,
                  borderColor:  DARK,
                  transform:    'translateX(-50%)',
                }}
              />

              <Card>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3
                      className="text-base font-bold"
                      style={{ fontFamily: 'var(--font-clash)', fontWeight: 700, color: DARK }}
                    >
                      {item.role}
                    </h3>
                    <span
                      className="text-sm"
                      style={{ color: 'rgba(0,0,0,0.5)', fontFamily: 'var(--font-inter)' }}
                    >
                      {item.company}
                    </span>
                  </div>
                  <span
                    className="px-3 py-1.5 rounded-xl text-xs font-bold"
                    style={{ background: 'rgba(0,0,0,0.07)', color: 'rgba(0,0,0,0.52)', fontFamily: 'var(--font-mono)' }}
                  >
                    {item.period}
                  </span>
                </div>

                <p
                  className="text-sm leading-relaxed mb-3"
                  style={{ fontFamily: 'var(--font-inter)', color: 'rgba(0,0,0,0.6)' }}
                >
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                      style={{ background: 'rgba(0,0,0,0.06)', color: 'rgba(0,0,0,0.52)', fontFamily: 'var(--font-inter)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
