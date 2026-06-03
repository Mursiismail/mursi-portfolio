import Section      from './ui/Section.jsx'
import SectionTitle from './ui/SectionTitle.jsx'
import Card         from './ui/Card.jsx'
import Icon         from './ui/IconResolver.jsx'
import { skills }   from '../data/skills.js'

const DARK = '#0f0f0f'

export default function About() {
  return (
    <Section id="about" style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
      <SectionTitle eyebrow="Who I Am" title="About Me" />

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Bio + terminal snippet */}
        <Card hover={false} className="!p-5">
          <p
            className="text-sm leading-relaxed mb-3"
            style={{ fontFamily: 'var(--font-inter)', color: 'rgba(0,0,0,0.68)' }}
          >
            I'm <strong>Mursi</strong>, a Cloud Engineer specialising in cloud-native infrastructure,
            DevOps automation, and scalable system architecture — spanning AWS, Azure, Kubernetes,
            and everything in between.
          </p>
          <div
            className="p-3 rounded-xl text-xs"
            style={{ background: 'rgba(0,0,0,0.06)', color: 'rgba(0,0,0,0.62)', lineHeight: 1.85, fontFamily: 'var(--font-mono)' }}
          >
            <span style={{ color: 'rgba(0,0,0,0.32)' }}>$ </span>mursi --skills<br />
            <span style={{ color: DARK }}>▸</span> Cloud Infrastructure · DevOps · IaC<br />
            <span style={{ color: DARK }}>▸</span> Container Orchestration · Automation<br />
            <span style={{ color: DARK }}>▸</span> Monitoring · Security · Scaling
          </div>
        </Card>

        {/* Skill bars — 2-col compact grid */}
        <div className="grid grid-cols-2 gap-2">
          {skills.map(({ icon, name, level }) => (
            <Card key={name} className="!p-2.5">
              <div className="flex items-center gap-2 mb-1.5">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(0,0,0,0.08)', color: DARK }}
                >
                  <Icon name={icon} size={14} />
                </div>
                <span className="font-semibold text-xs" style={{ fontFamily: 'var(--font-inter)', color: DARK }}>{name}</span>
                <span className="ml-auto text-[10px] font-semibold" style={{ color: 'rgba(0,0,0,0.38)' }}>{level}%</span>
              </div>
              <div className="h-1 rounded-full" style={{ background: 'rgba(0,0,0,0.08)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${level}%`, background: DARK, transition: 'width 1s ease' }}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}
