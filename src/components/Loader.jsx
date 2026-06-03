// Splash-screen loader shown on first paint
export default function Loader({ done }) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background:  '#FCFC74',
        opacity:     done ? 0 : 1,
        pointerEvents: done ? 'none' : 'all',
        transition:  'opacity 0.6s ease',
      }}
    >
      <div
        style={{
          fontFamily:    'var(--font-clash)',
          fontWeight:    900,
          fontSize:      '3.5rem',
          color:         '#0f0f0f',
          letterSpacing: '-0.02em',
          animation:     'fadeUp 0.5s ease both',
        }}
      >
        MURSI
      </div>

      <div className="flex gap-1.5 mt-4" aria-label="Loading">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background: '#0f0f0f',
              animation:  `bounce 0.8s ${i * 0.15}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes bounce {
          from { transform: translateY(0); }
          to   { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  )
}
