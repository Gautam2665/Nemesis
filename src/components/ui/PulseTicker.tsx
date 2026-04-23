'use client'
import styles from './PulseTicker.module.css'

const items = [
  { label: 'ACTIVE PLAYERS', value: '5,000+' },
  { label: 'PRIZE POOL', value: '₹5,00,000' },
  { label: 'TOURNAMENT', value: 'NMN SEASON 1 — BGMI' },
  { label: 'TEAMS REGISTERED', value: '1,024 SLOTS' },
  { label: 'GRAND FINALE', value: 'MUMBAI LAN' },
  { label: 'STATUS', value: 'REGISTRATION OPEN', live: true },
  { label: 'INSTAGRAM', value: '@NEMESIS_OG' },
  { label: 'ACTIVE PLAYERS', value: '5,000+' },
  { label: 'PRIZE POOL', value: '₹5,00,000' },
  { label: 'TOURNAMENT', value: 'NMN SEASON 1 — BGMI' },
  { label: 'TEAMS REGISTERED', value: '1,024 SLOTS' },
  { label: 'GRAND FINALE', value: 'MUMBAI LAN' },
  { label: 'STATUS', value: 'REGISTRATION OPEN', live: true },
  { label: 'INSTAGRAM', value: '@NEMESIS_ESPORTS' },
]

export default function PulseTicker() {
  return (
    <div className={styles.ticker}>
      <div className={styles.track}>
        {items.map((item, i) => (
          <span key={i} className={styles.item}>
            {item.live && <span className={styles.liveDot} />}
            <span className={styles.label}>{item.label}</span>
            <span className={styles.sep}>://</span>
            <span className={`${styles.value} ${item.live ? styles.liveVal : ''}`}>{item.value}</span>
            <span className={styles.divider}>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
