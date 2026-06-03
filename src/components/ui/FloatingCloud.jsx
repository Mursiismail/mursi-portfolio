// Decorative cloud SVG used in the Hero
export default function FloatingCloud({ size = 80, style = {}, opacity = 0.18 }) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 120 78"
      fill="none"
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      <ellipse cx="60" cy="55" rx="55" ry="23" fill="#0f0f0f" />
      <ellipse cx="42" cy="45" rx="30" ry="22" fill="#0f0f0f" />
      <ellipse cx="75" cy="40" rx="32" ry="26" fill="#0f0f0f" />
      <ellipse cx="55" cy="35" rx="28" ry="24" fill="#0f0f0f" />
    </svg>
  )
}
