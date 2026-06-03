import { useState, useEffect, useRef } from 'react'

/**
 * Counts from 0 → target once the ref element enters the viewport.
 */
export function useCounter(target) {
  const [count, setCount] = useState(0)
  const ref     = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let cur = 0
        const step = Math.ceil(target / 60)
        const t = setInterval(() => {
          cur = Math.min(cur + step, target)
          setCount(cur)
          if (cur >= target) clearInterval(t)
        }, 20)
      }
    })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])

  return { count, ref }
}
