import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection.js'

const NAV_LINKS = ['About', 'Projects', 'Experience', 'Certifications', 'Contact']
const SECTION_IDS = NAV_LINKS.map((l) => l.toLowerCase())

export default function Navbar() {
  const [open,    setOpen]    = useState(false)
  const [scrolled,setScrolled]= useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav
      className="fixed top-3 left-1/2 z-50 -translate-x-1/2 flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-300"
      style={{
        width:          'min(92vw, 900px)',
        background:     scrolled ? 'rgba(252,252,116,0.92)' : 'rgba(252,252,116,0.55)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border:         '1px solid rgba(0,0,0,0.12)',
        boxShadow:      scrolled ? '0 8px 32px rgba(0,0,0,0.15)' : '0 2px 12px rgba(0,0,0,0.07)',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => scrollTo('hero')}
        style={{
          fontFamily:    'var(--font-clash)',
          fontSize:      '1.25rem',
          fontWeight:    900,
          letterSpacing: '0.05em',
          color:         '#0f0f0f',
          background:    'none',
          border:        'none',
          cursor:        'pointer',
        }}
        aria-label="Back to top"
      >
        MURSI<span style={{ opacity: 0.35 }}>.dev</span>
      </button>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((label) => {
          const id = label.toLowerCase()
          return (
            <button
              key={label}
              onClick={() => scrollTo(id)}
              className="text-sm font-semibold transition-all duration-200 relative"
              style={{
                color:      active === id ? '#0f0f0f' : 'rgba(0,0,0,0.5)',
                fontFamily: 'var(--font-inter)',
                background: 'none',
                border:     'none',
                cursor:     'pointer',
              }}
            >
              {label}
              {active === id && (
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                  style={{ background: '#0f0f0f' }}
                />
              )}
            </button>
          )
        })}
        <a
          href="/cv.pdf"
          className="px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105"
          style={{
            background: '#0f0f0f',
            color:      '#FCFC74',
            fontFamily: 'var(--font-inter)',
          }}
        >
          CV
        </a>
      </div>

      {/* Mobile burger */}
      <button
        className="md:hidden"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="absolute top-full mt-3 left-0 w-full rounded-2xl p-4 flex flex-col gap-3"
          style={{
            background:     'rgba(252,252,116,0.97)',
            backdropFilter: 'blur(20px)',
            border:         '1px solid rgba(0,0,0,0.1)',
          }}
        >
          {NAV_LINKS.map((label) => (
            <button
              key={label}
              onClick={() => scrollTo(label.toLowerCase())}
              className="text-left text-sm font-semibold py-2 px-3 rounded-xl hover:bg-black/10 transition-all"
              style={{ fontFamily: 'var(--font-inter)', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
