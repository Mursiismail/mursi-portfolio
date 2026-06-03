import { useCounter } from '../../hooks/useCounter.js'

// Animated number counter — counts up when element enters viewport
export default function Counter({ target, suffix = '' }) {
  const { count, ref } = useCounter(target)
  return <span ref={ref}>{count}{suffix}</span>
}
