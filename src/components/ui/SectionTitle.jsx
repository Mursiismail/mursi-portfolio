// Shared section eyebrow + heading block
export default function SectionTitle({ eyebrow, title }) {
  return (
    <div className="mb-10">
      <div
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
        style={{
          background:  'rgba(0,0,0,0.08)',
          color:       'rgba(0,0,0,0.5)',
          fontFamily:  'var(--font-inter)',
        }}
      >
        {eyebrow}
      </div>
      <h2
        className="text-5xl md:text-6xl leading-none"
        style={{
          fontFamily:    'var(--font-clash)',
          fontWeight:    900,
          color:         '#0f0f0f',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </h2>
    </div>
  )
}
