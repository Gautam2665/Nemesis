'use client'
import { useEffect, useRef, useState } from 'react'
import CountUp from 'react-countup'

interface Props {
  target: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
}

export default function AnimatedCounter({ target, prefix = '', suffix = '', decimals = 0, duration = 2.5 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect() } },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref}>
      {started
        ? <CountUp start={0} end={target} prefix={prefix} suffix={suffix} decimals={decimals} duration={duration} separator="," />
        : <span>{prefix}0{suffix}</span>
      }
    </span>
  )
}
