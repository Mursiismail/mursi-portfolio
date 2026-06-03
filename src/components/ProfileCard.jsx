// Right-side hero profile card — glassmorphism design merged from Design 2
const TECH = ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Docker', 'CI/CD', 'Python', 'Linux']
const Y    = '#FCFC74'
const DARK = '#0f0f0f'

export default function ProfileCard() {
  return (
    <div
      className="relative flex-shrink-0"
      style={{
        animation: 'fadeUp 0.9s 0.55s ease both',
        width:     'clamp(252px, 26vw, 292px)',
      }}
    >
      {/* Yellow radial glow */}
      <div
        className="absolute pointer-events-none anim-glowPulse"
        style={{
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 360, height: 360, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(252,252,116,0.42) 0%, transparent 62%)',
          zIndex: 0,
        }}
      />

      {/* Floating chip — deploys */}
      <div
        className="absolute z-10 px-3 py-2 rounded-2xl text-center anim-floatChipL"
        style={{
          left: -46, top: '26%',
          background:     'rgba(255,255,255,0.78)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border:    '1px solid rgba(0,0,0,0.09)',
          boxShadow: '0 8px 28px rgba(0,0,0,0.13)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-clash)', fontWeight: 700, fontSize: '1.3rem', color: DARK, lineHeight: 1 }}>50+</div>
        <div style={{ fontFamily: 'var(--font-inter)', fontSize: '0.6rem', color: 'rgba(0,0,0,0.48)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>Deploys</div>
      </div>

      {/* Floating chip — certs */}
      <div
        className="absolute z-10 px-3 py-2 rounded-2xl text-center anim-floatChipR"
        style={{
          right: -42, bottom: '20%',
          background:     'rgba(255,255,255,0.78)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border:    '1px solid rgba(0,0,0,0.09)',
          boxShadow: '0 8px 28px rgba(0,0,0,0.13)',
        }}
      >
        <div style={{ fontFamily: 'var(--font-clash)', fontWeight: 700, fontSize: '1.3rem', color: DARK, lineHeight: 1 }}>5+</div>
        <div style={{ fontFamily: 'var(--font-inter)', fontSize: '0.6rem', color: 'rgba(0,0,0,0.48)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 2 }}>Certs</div>
      </div>

      {/* Main glass card */}
      <div
        className="relative z-[2] flex flex-col items-center gap-5 rounded-3xl p-6"
        style={{
          background:    'rgba(255,255,255,0.44)',
          backdropFilter:'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          border:        '1.5px solid rgba(255,255,255,0.78)',
          boxShadow:     '0 24px 64px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.85)',
        }}
      >
        {/* Avatar */}
        <div style={{ position: 'relative', width: 104, height: 104 }}>
          {/* Spinning conic ring */}
          <div
            className="anim-spin"
            style={{
              position: 'absolute', inset: -3, borderRadius: '50%',
              background: `conic-gradient(${DARK} 0deg, rgba(0,0,0,0.08) 180deg, ${DARK} 360deg)`,
            }}
          />
          {/* Yellow backing */}
          <div style={{ position: 'absolute', inset: -1, borderRadius: '50%', background: Y }} />
          {/* Avatar circle */}
          <div
            style={{
              position: 'relative', zIndex: 2,
              width: 104, height: 104, borderRadius: '50%',
              background: 'linear-gradient(145deg, rgba(252,252,116,0.38) 0%, rgba(252,252,116,0.1) 100%)',
              overflow: 'hidden',
            }}
          >
            <svg viewBox="0 0 104 104" width="104" height="104" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
              <circle cx="52" cy="40" r="20" fill="rgba(0,0,0,0.6)" />
              <ellipse cx="52" cy="90" rx="30" ry="22" fill="rgba(0,0,0,0.6)" />
            </svg>
          </div>
        </div>

        {/* Name & role */}
        <div className="text-center" style={{ marginTop: -2 }}>
          <div style={{ fontFamily: 'var(--font-clash)', fontWeight: 700, fontSize: '1.22rem', color: DARK, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Mursi
          </div>
          <div style={{ fontFamily: 'var(--font-inter)', fontSize: '0.67rem', color: 'rgba(0,0,0,0.46)', fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase', marginTop: 5, lineHeight: 1.5 }}>
            Cloud · DevOps · Infrastructure
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: 1, background: 'rgba(0,0,0,0.09)', borderRadius: 1 }} />

        {/* Tech pills */}
        <div className="flex flex-wrap gap-1.5 justify-center">
          {TECH.map((t) => (
            <span
              key={t}
              style={{
                fontFamily:  'var(--font-inter)',
                fontSize:    '0.67rem',
                fontWeight:  600,
                padding:     '4px 10px',
                borderRadius: 7,
                background:  'rgba(0,0,0,0.07)',
                border:      '1px solid rgba(0,0,0,0.1)',
                color:       'rgba(0,0,0,0.6)',
                letterSpacing: '0.02em',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
