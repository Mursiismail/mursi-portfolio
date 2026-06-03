import { Terminal, Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import HexGrid       from './ui/HexGrid.jsx'
import FloatingCloud from './ui/FloatingCloud.jsx'
import Counter       from './ui/Counter.jsx'
import ProfileCard   from './ProfileCard.jsx'
import { stats, socialLinks } from '../data/skills.js'

const DARK = '#0f0f0f'
const Y    = '#FCFC74'

const CLOUDS = [
  { size: 120, style: { top: '12%', left: '5%' },   opacity: 0.10, anim: 'anim-float1' },
  { size:  60, style: { top: '55%', left: '12%' },  opacity: 0.07, anim: 'anim-float2' },
  { size: 150, style: { bottom: '15%', right: '4%' },opacity: 0.08, anim: 'anim-float3' },
  { size:  75, style: { top: '70%', left: '55%' },  opacity: 0.06, anim: 'anim-float1' },
]

const SOCIAL_ICONS = { Github, Linkedin, Mail }

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden"
      style={{ background: Y, paddingTop: '6rem' }}
    >
      <HexGrid />

      {/* Ambient blobs */}
      <div className="absolute rounded-full pointer-events-none anim-float1" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,0,0,0.06) 0%, transparent 70%)', top: '20%', left: '20%' }} />
      <div className="absolute rounded-full pointer-events-none anim-float2" style={{ width: 350, height: 350, background: 'radial-gradient(circle, rgba(0,0,0,0.04) 0%, transparent 70%)', bottom: '10%', right: '15%' }} />

      {/* Floating clouds */}
      {CLOUDS.map((c, i) => (
        <div key={i} className={`absolute pointer-events-none ${c.anim}`} style={c.style}>
          <FloatingCloud size={c.size} opacity={c.opacity} />
        </div>
      ))}

      {/* Two-column layout */}
      <div
        className="relative z-10 flex items-center justify-center min-h-screen px-6"
        style={{ gap: 'clamp(2rem, 5vw, 5rem)', flexWrap: 'wrap', paddingBottom: '4rem' }}
      >
        {/* ── LEFT: text ── */}
        <div
          className="flex flex-col items-center md:items-start text-center md:text-left flex-1"
          style={{ minWidth: 280, maxWidth: 560 }}
        >
          {/* Terminal badge */}
          <div
            className="mb-7 px-5 py-2.5 rounded-full text-sm flex items-center gap-2 self-center md:self-start anim-fadeUp"
            style={{
              background:  'rgba(0,0,0,0.08)',
              border:      '1px solid rgba(0,0,0,0.12)',
              color:        DARK,
              fontFamily:  'var(--font-mono)',
            }}
          >
            <Terminal size={14} />
            <span>$ cloud engineer --specialist aws,azure,k8s</span>
            <span className="w-2 h-4 rounded-sm inline-block anim-blink" style={{ background: DARK }} />
          </div>

          {/* Heading */}
          <h1
            className="leading-none mb-4"
            style={{
              fontFamily:    'var(--font-clash)',
              fontSize:      'clamp(3.4rem, 10vw, 7.5rem)',
              fontWeight:    800,
              letterSpacing: '-0.04em',
              color:         'rgba(0,0,0,0.82)',
              animation:     'fadeUp 0.8s 0.1s ease both',
              lineHeight:    1.0,
            }}
          >
            <span style={{ display: 'block', fontSize: '0.52em', fontWeight: 700, letterSpacing: '-0.02em', color: 'rgba(0,0,0,0.55)', marginBottom: '0.1em', fontFamily: 'var(--font-inter)' }}>
              Hi, I'm
            </span>
            <span
              style={{
                color:         '#0d1117',
                textShadow:    '0 2px 0 rgba(0,0,0,0.12), 0 4px 24px rgba(0,0,0,0.1)',
                display:       'block',
                fontFamily:    'var(--font-clash)',
                fontWeight:    800,
                letterSpacing: '-0.05em',
                lineHeight:    0.92,
                borderBottom:  '5px solid #0d1117',
                paddingBottom: '0.08em',
                width:         'fit-content',
              }}
            >
              Mursi
            </span>
          </h1>

          {/* Subtitle */}
          <div
            className="flex items-center gap-3 mb-6 self-center md:self-start"
            style={{ animation: 'fadeUp 0.8s 0.2s ease both' }}
          >
            <div style={{ height: 2, width: 36, background: DARK, opacity: 0.35 }} />
            <span style={{ fontFamily: 'var(--font-inter)', fontSize: 'clamp(0.75rem, 2vw, 1rem)', fontWeight: 600, color: DARK, opacity: 0.55, letterSpacing: '0.22em', textTransform: 'uppercase' }}>
              Cloud Engineer
            </span>
            <div style={{ height: 2, width: 36, background: DARK, opacity: 0.35 }} />
          </div>

          {/* Description */}
          <p
            className="max-w-lg text-base md:text-lg mb-10"
            style={{ fontFamily: 'var(--font-inter)', color: 'rgba(0,0,0,0.58)', lineHeight: 1.75, animation: 'fadeUp 0.8s 0.3s ease both' }}
          >
            Architecting resilient cloud infrastructure, automating DevOps pipelines, and building scalable systems — one deployment at a time.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 justify-center md:justify-start mb-12"
            style={{ animation: 'fadeUp 0.8s 0.4s ease both' }}
          >
            <button
              onClick={scrollToProjects}
              className="px-8 py-4 rounded-2xl font-bold text-base flex items-center gap-2 transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{ background: DARK, color: Y, fontFamily: 'var(--font-inter)', boxShadow: '0 4px 20px rgba(0,0,0,0.22)', border: 'none', cursor: 'pointer' }}
            >
              View Projects <ArrowRight size={18} />
            </button>
            <a
              href="/cv.pdf"
              className="px-8 py-4 rounded-2xl font-bold text-base flex items-center gap-2 transition-all duration-200 hover:scale-105"
              style={{ background: 'transparent', color: DARK, border: '2px solid rgba(0,0,0,0.22)', fontFamily: 'var(--font-inter)' }}
            >
              <Download size={18} /> Download CV
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap justify-center md:justify-start gap-8 mb-10"
            style={{ animation: 'fadeUp 0.8s 0.5s ease both' }}
          >
            {stats.map(({ val, suf, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-black" style={{ fontFamily: 'var(--font-clash)', fontWeight: 900, color: DARK }}>
                  <Counter target={val} suffix={suf} />
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(0,0,0,0.42)', fontFamily: 'var(--font-inter)' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Social icons */}
          <div
            className="flex gap-4 justify-center md:justify-start"
            style={{ animation: 'fadeUp 0.8s 0.6s ease both' }}
          >
            {socialLinks.map(({ href, label, icon }) => {
              const Ic = SOCIAL_ICONS[icon]
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:-translate-y-1"
                  style={{ background: 'rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.12)', color: DARK }}
                >
                  <Ic size={20} />
                </a>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT: profile card ── */}
        <div className="hidden md:flex items-center justify-center" style={{ paddingTop: '2rem' }}>
          <ProfileCard />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" style={{ animation: 'fadeUp 1s 1s ease both' }}>
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(0,0,0,0.28)', fontFamily: 'var(--font-inter)' }}>Scroll</span>
        <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.28), transparent)' }} />
      </div>
    </section>
  )
}
