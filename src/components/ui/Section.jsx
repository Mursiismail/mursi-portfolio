import HexGrid from './HexGrid.jsx'

// Shared section wrapper — yellow bg + hex grid + centred content
export default function Section({ id, children, className = '', style = {} }) {
  return (
    <section
      id={id}
      className={`relative px-6 ${className}`}
      style={{ background: '#FCFC74', ...style }}
    >
      <HexGrid />
      <div className="relative z-10 max-w-5xl mx-auto">
        {children}
      </div>
    </section>
  )
}
