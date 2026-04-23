'use client'
import { useEffect, useState } from 'react'
import styles from './CountdownTimer.module.css'

interface Props { targetDate: string; label?: string }

interface TimeLeft { days: number; hours: number; minutes: number; seconds: number }

function calc(targetDate: string): TimeLeft {
  const diff = Math.max(0, new Date(targetDate).getTime() - Date.now())
  return {
    days:    Math.floor(diff / 86400000),
    hours:   Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000)  / 60000),
    seconds: Math.floor((diff % 60000)    / 1000),
  }
}

function pad(n: number) { return String(n).padStart(2, '0') }

export default function CountdownTimer({ targetDate, label }: Props) {
  const [mounted, setMounted] = useState(false)
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Set initial value and mark as mounted — runs only on client
    setTime(calc(targetDate))
    setMounted(true)

    const id = setInterval(() => {
      const t = calc(targetDate)
      setTime(t)
      if (t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0) {
        setDone(true)
        clearInterval(id)
      }
    }, 1000)
    return () => clearInterval(id)
  }, [targetDate])

  // Server render: static placeholder — avoids hydration mismatch
  if (!mounted) {
    return (
      <div className={styles.wrap}>
        {label && <div className={styles.label}>{label}</div>}
        <div className={styles.units}>
          {['DAYS', 'HRS', 'MIN', 'SEC'].map((l, i) => (
            <>
              <div key={l} className={styles.unit}>
                <div className={styles.digit}>--</div>
                <div className={styles.unitLabel}>{l}</div>
              </div>
              {i < 3 && <span key={`sep-${i}`} className={styles.colon}>:</span>}
            </>
          ))}
        </div>
      </div>
    )
  }

  if (done) return <span className="live-badge"><span className="live-dot" />EVENT LIVE</span>

  return (
    <div className={styles.wrap}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.units}>
        {[
          { v: time.days,    l: 'DAYS' },
          { v: time.hours,   l: 'HRS' },
          { v: time.minutes, l: 'MIN' },
          { v: time.seconds, l: 'SEC' },
        ].map(({ v, l }, i) => (
          <>
            <div key={l} className={styles.unit}>
              <div className={styles.digit}>{pad(v)}</div>
              <div className={styles.unitLabel}>{l}</div>
            </div>
            {i < 3 && <span key={`sep-${i}`} className={styles.colon}>:</span>}
          </>
        ))}
      </div>
    </div>
  )
}

