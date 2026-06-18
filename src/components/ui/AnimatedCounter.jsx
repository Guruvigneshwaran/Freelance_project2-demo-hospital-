import { useCounter } from '../../hooks/useCounter'

export default function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const { count, ref } = useCounter(value, duration)
  return (
    <span ref={ref}>
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  )
}
