// Shared glassmorphism card used across all sections
export default function Card({ children, className = '', style = {}, hover = true }) {
  return (
    <div
      className={[
        'rounded-2xl p-6 transition-all duration-300',
        hover ? 'hover:-translate-y-1 hover:shadow-xl' : '',
        className,
      ].join(' ')}
      style={{
        background:    'rgba(255,255,255,0.45)',
        backdropFilter:'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border:        '1px solid rgba(0,0,0,0.1)',
        boxShadow:     '0 4px 24px rgba(0,0,0,0.07)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
