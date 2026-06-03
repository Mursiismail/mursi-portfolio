import { useState, useEffect } from 'react'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      setPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 z-[999] h-[3px] w-full" style={{ background: 'rgba(0,0,0,0.1)' }}>
      <div
        style={{
          width:      `${pct}%`,
          height:     '100%',
          background: '#0f0f0f',
          transition: 'width 0.1s linear',
        }}
      />
    </div>
  )
}
