import { useState, useEffect, useRef } from 'react'

export function useCounter(end, duration = 2000, start = 0) {
  const [count, setCount] = useState(start)
  const [isActive, setIsActive] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsActive(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isActive) return
    const range     = end - start
    const step      = Math.abs(Math.floor(duration / range))
    const increment = end > start ? 1 : -1
    let current     = start

    const timer = setInterval(() => {
      current += increment
      setCount(current)
      if (current === end) clearInterval(timer)
    }, Math.max(step, 10))

    return () => clearInterval(timer)
  }, [isActive, end, start, duration])

  return { count, ref }
}
