import Link from 'next/link'
import Image from 'next/image'
import CountdownTimer from '@/components/ui/CountdownTimer'
import styles from './page.module.css'

const stages = [
  { name: 'PRELIMINARY',    teams: '1,024', groups: '64 Groups', advance: 'Top 4 advance', format: 'ONLINE' },
  { name: 'QUALIFIERS',     teams: '256',   groups: '16 Groups', advance: 'Top 2 advance', format: 'ONLINE' },
  { name: 'PRE-QUARTERS',   teams: '64',    groups: '4 Groups',  advance: 'Top 8 advance', format: 'ONLINE' },
  { name: 'QUARTER FINALS', teams: '32',    groups: '2 Groups',  advance: 'Top 4 advance', format: 'ONLINE' },
  { name: 'SEMI FINALS',    teams: '24',    groups: '—',         advance: 'Top 8 advance', format: 'ONLINE' },
  { name: 'GRAND FINALS',   teams: '16',    groups: '1 Group',   advance: 'CHAMPION',      format: 'LAN — MUMBAI' },
]

const futureTournaments = [
  { game: 'VALORANT',   icon: '🎯', status: 'COMING SOON' },
  { game: 'CALL OF DUTY MOBILE', icon: '🔫', status: 'COMING SOON' },
  { game: 'FREE FIRE',  icon: '🔥', status: 'COMING SOON' },
]

export default function ArenaPage() {
  const regClose = '2026-07-01T00:00:00+05:30'
  const slotsRegistered = 312

  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className="section-label">THE BATTLEGROUND</div>
          <h1 className={styles.title}>ARENA</h1>
          <p className={styles.subtitle}>Where legends are made. Register. Compete. Conquer.</p>
        </div>
      </section>

      {/* ── ACTIVE TOURNAMENT ── */}
      <section className={`section ${styles.active}`}>
        <div className="container">
          <div className="section-label"><span className="live-dot" style={{display:'inline-block',marginRight:8}} />ACTIVE EVENT</div>

          <div className={styles.mainCard}>
            <div className={styles.cardTop}>
              <Image src="/logos/nmn-logo.jpg" alt="NMN" width={120} height={120} />
              <div className={styles.cardInfo}>
                <span className="badge badge-lime"><span className="live-dot" />REGISTRATION OPEN</span>
                <h2 className={styles.cardTitle}>NEMESIS MUMBAI NATIONAL SERIES</h2>
                <div className={styles.cardGame}>BATTLEGROUNDS MOBILE INDIA — SEASON 1</div>
                <div className={styles.cardStats}>
                  <div className={styles.cs}><span className={styles.csNum}>₹5,00,000</span><span className={styles.csLab}>PRIZE POOL</span></div>
                  <div className={styles.csDivider} />
                  <div className={styles.cs}><span className={styles.csNum}>1,024</span><span className={styles.csLab}>TEAMS</span></div>
                  <div className={styles.csDivider} />
                  <div className={styles.cs}><span className={styles.csNum}>MUMBAI</span><span className={styles.csLab}>GRAND FINALE</span></div>
                  <div className={styles.csDivider} />
                  <div className={styles.cs}><span className={styles.csNum}>PAN-INDIA</span><span className={styles.csLab}>FORMAT</span></div>
                </div>
              </div>
            </div>

            <div className={styles.cardBottom}>
              <div className={styles.slotSection}>
                <div className={styles.slotHeader}>
                  <span className={styles.slotLabel}>REGISTRATION PROGRESS</span>
                  <span className={styles.slotNum}>{slotsRegistered} <span style={{color:'var(--nemesis-grey-dim)'}}>/ 1,024 SLOTS</span></span>
                </div>
                <div className="progress-bar-track" style={{height:8}}>
                  <div className="progress-bar-fill" style={{width:`${(slotsRegistered/1024)*100}%`}} />
                </div>
                <div className={styles.slotFooter}>
                  <span style={{color:'var(--nemesis-lime)',fontFamily:'JetBrains Mono,monospace',fontSize:'0.65rem'}}>
                    {1024 - slotsRegistered} slots remaining
                  </span>
                  <CountdownTimer targetDate={regClose} label="CLOSES IN" />
                </div>
              </div>

              <div className={styles.cardActions}>
                <Link href="/arena/register" className="btn-primary" style={{fontSize:'0.85rem',padding:'16px 36px'}}>
                  ⚔ REGISTER YOUR TEAM
                </Link>
                <a href="mailto:nemesis.esports24@gmail.com" className="btn-ghost">
                  CONTACT ORGANISERS
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRACKET ── */}
      <section className={`section ${styles.bracket}`}>
        <div className="container">
          <div className="section-label">TOURNAMENT STRUCTURE</div>
          <h2 className={styles.sectionTitle}>THE PATH TO <span className="text-gradient">GLORY</span></h2>
          <p className={styles.sectionSub}>Six stages stand between you and ₹5,00,000. Every match counts.</p>

          <div className={styles.stages}>
            {stages.map((s, i) => (
              <div key={s.name} className={`${styles.stage} ${s.name === 'GRAND FINALS' ? styles.stageFinale : ''}`}>
                <div className={styles.stageNum}>{String(i + 1).padStart(2,'0')}</div>
                <div className={styles.stageContent}>
                  <div className={styles.stageName}>{s.name}</div>
                  <div className={styles.stageMeta}>
                    <span className={styles.stageTeams}>{s.teams} Teams</span>
                    <span className={styles.stageDot}>·</span>
                    <span className={styles.stageGroups}>{s.groups}</span>
                    <span className={styles.stageDot}>·</span>
                    <span className={styles.stageAdvance}>{s.advance}</span>
                  </div>
                </div>
                <span className={`badge ${s.format === 'LAN — MUMBAI' ? 'badge-orange' : 'badge-grey'}`}>
                  {s.format}
                </span>
                {i < stages.length - 1 && <div className={styles.stageArrow}>▼</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMING SOON ── */}
      <section className={`section ${styles.coming}`}>
        <div className="container">
          <div className="section-label">FUTURE SEASONS</div>
          <h2 className={styles.sectionTitle}>THE ROADMAP</h2>
          <p className={styles.sectionSub}>NMN is just the beginning. More genres. More stages. More glory.</p>

          <div className={styles.lockedGrid}>
            {futureTournaments.map(t => (
              <div key={t.game} className={`glass-card ${styles.lockedCard}`}>
                <div className={styles.lockIcon}>🔒</div>
                <div className={styles.lockGame}>{t.icon} {t.game}</div>
                <span className="badge badge-grey">{t.status}</span>
                <div className={styles.lockBlur} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
